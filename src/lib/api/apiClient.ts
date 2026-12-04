import type { ApiErrorDetail, ApiErrorPayload } from '@/types/api';

/**
 * Error normalizado para respuestas HTTP 4xx/5xx del backend (formato ApiError)
 * y errores de red/timeout en el cliente.
 */
export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly requestId?: string;
  public readonly details?: ApiErrorDetail[];

  constructor(
    status: number,
    payload: Partial<ApiErrorPayload> & { message?: string }
  ) {
    super(payload.message || 'Ocurrió un error al comunicarse con el servidor.');
    this.name = 'ApiClientError';
    this.status = status;
    this.code = payload.code || (status === 0 ? 'NETWORK_ERROR' : 'INTERNAL_ERROR');
    this.requestId = payload.requestId;
    this.details = payload.details;
  }

  /** Indica si la sesión expiró o no está autenticada */
  get isUnauthorized(): boolean {
    return this.status === 401 || this.code === 'UNAUTHORIZED';
  }

  /** Indica si el usuario agotó su energía para iniciar evaluación */
  get isEnergyExhausted(): boolean {
    return this.status === 403 || this.code === 'ENERGY_EXHAUSTED';
  }

  /** Indica si la lección/nivel está bloqueado por orden pedagógico */
  get isContentLocked(): boolean {
    return this.status === 409 && this.code === 'CONTENT_LOCKED';
  }

  /** Indica si el servicio de IA / backend no está disponible temporalmente */
  get isServiceUnavailable(): boolean {
    return (
      this.status === 502 ||
      this.status === 503 ||
      this.status === 504 ||
      this.status === 0 ||
      this.code === 'GENERATION_UNAVAILABLE'
    );
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  /** Cuerpo serializable a JSON (o BodyInit directo si es FormData/string) */
  body?: unknown;
  /**
   * Genera o adjunta automáticamente la cabecera `Idempotency-Key`
   * requerida por los endpoints POST de sesiones, evaluaciones, juegos y ARCO.
   */
  idempotencyKey?: string | boolean;
  /**
   * Si true, en navegador apunta directo a NEXT_PUBLIC_API_URL (solo endpoints públicos).
   * Por defecto en navegador usa `/api/bff` para mantener cookies HttpOnly.
   */
  publicDirect?: boolean;
  /** Tiempo máximo de espera en milisegundos (por defecto 20 000 ms) */
  timeoutMs?: number;
}

/**
 * Obtiene la URL base de Spring Boot en entorno servidor (Node.js / Route Handlers).
 */
export function getBackendBaseUrl(): string {
  return (
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:8080/api/v1'
  ).replace(/\/+$/, '');
}

/**
 * Genera una clave UUID v4 para operaciones idempotentes.
 */
export function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `idem-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Cliente HTTP centralizado para ÉticaDev-Web.
 * - En el navegador enruta por `/api/bff` (cookies HttpOnly) salvo `publicDirect: true`.
 * - En el servidor apunta directamente a Spring Boot (`getBackendBaseUrl()`).
 */
export async function apiClient<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const {
    body,
    idempotencyKey,
    publicDirect = false,
    timeoutMs = 20000,
    headers: customHeaders,
    ...fetchOptions
  } = options;

  const isServer = typeof window === 'undefined';
  const normalizedPath = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  const baseUrl = isServer
    ? getBackendBaseUrl()
    : publicDirect
      ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1').replace(/\/+$/, '')
      : '/api/bff';

  const headers = new Headers(customHeaders || {});

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  if (!headers.has('Content-Type') && body !== undefined && !isFormData) {
    headers.set('Content-Type', 'application/json');
  }

  if (idempotencyKey === true) {
    headers.set('Idempotency-Key', generateIdempotencyKey());
  } else if (typeof idempotencyKey === 'string' && idempotencyKey.length > 0) {
    headers.set('Idempotency-Key', idempotencyKey);
  }

  const serializedBody: BodyInit | undefined =
    body === undefined
      ? undefined
      : isFormData || typeof body === 'string'
        ? (body as BodyInit)
        : JSON.stringify(body);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${baseUrl}${normalizedPath}`, {
      ...fetchOptions,
      headers,
      body: serializedBody,
      credentials: isServer ? 'omit' : 'same-origin',
      signal: options.signal ?? controller.signal,
    });

    if (!response.ok) {
      let errorPayload: Partial<ApiErrorPayload> = {};
      try {
        errorPayload = (await response.json()) as Partial<ApiErrorPayload>;
      } catch {
        errorPayload = {
          code: response.status === 502 ? 'BACKEND_COLD_START' : 'HTTP_ERROR',
          message: response.statusText || 'Error en la respuesta del servidor',
        };
      }
      throw new ApiClientError(response.status, errorPayload);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (err) {
    if (err instanceof ApiClientError) {
      throw err;
    }
    const isAbort = err instanceof Error && err.name === 'AbortError';
    throw new ApiClientError(0, {
      code: isAbort ? 'REQUEST_TIMEOUT' : 'NETWORK_ERROR',
      message: isAbort
        ? 'La solicitud tardó demasiado en responder.'
        : 'No se pudo conectar con el servidor de ÉticaDev.',
    });
  } finally {
    clearTimeout(timer);
  }
}
