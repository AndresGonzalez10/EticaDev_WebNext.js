import { apiClient, ApiClientError } from '@/lib/api/apiClient';
import type {
  ApiErrorPayload,
  LoginRequest,
  RegisterRequest,
  UserResponse,
} from '@/types/api';

export interface AuthSessionSummary {
  user: UserResponse;
  expiresInSeconds: number;
}

async function callAuthRoute<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(path, {
    method: 'POST',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    credentials: 'same-origin',
  });

  if (!response.ok) {
    let payload: Partial<ApiErrorPayload> = {};
    try {
      payload = (await response.json()) as Partial<ApiErrorPayload>;
    } catch {
      payload = { message: response.statusText || 'Error de autenticación' };
    }
    throw new ApiClientError(response.status, payload);
  }

  return (await response.json()) as T;
}

export const authService = {
  /** Inicia sesión a través del BFF guardando JWT en cookies HttpOnly */
  login(payload: LoginRequest): Promise<AuthSessionSummary> {
    return callAuthRoute<AuthSessionSummary>('/api/auth/login', {
      email: payload.email,
      password: payload.password,
    });
  },

  /** Registra un nuevo estudiante con sus consentimientos legales vigentes */
  register(payload: RegisterRequest): Promise<UserResponse> {
    return callAuthRoute<UserResponse>('/api/auth/register', payload);
  },

  /** Renueva el accessToken usando la cookie HttpOnly de refresh */
  refresh(): Promise<AuthSessionSummary> {
    return callAuthRoute<AuthSessionSummary>('/api/auth/refresh');
  },

  /** Cierra sesión en el backend y limpia las cookies HttpOnly */
  logout(): Promise<{ success: boolean }> {
    return callAuthRoute<{ success: boolean }>('/api/auth/logout');
  },

  /** Obtiene el perfil del usuario autenticado */
  getMe(): Promise<UserResponse> {
    return apiClient<UserResponse>('/users/me');
  },
};
