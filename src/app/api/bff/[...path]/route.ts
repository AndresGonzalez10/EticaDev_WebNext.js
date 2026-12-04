import { NextRequest, NextResponse } from 'next/server';
import { getBackendBaseUrl } from '@/lib/api/apiClient';
import {
  clearAuthCookies,
  getAccessToken,
  getRefreshToken,
  refreshSessionTokens,
  setAuthCookies,
} from '@/lib/auth/sessionCookies';

type RouteContext = {
  params: { path: string[] };
};

async function forwardToBackend(
  request: NextRequest,
  targetUrl: string,
  accessToken: string | undefined,
  bodyText: string | undefined
): Promise<Response> {
  const headers = new Headers();

  const contentType = request.headers.get('content-type');
  if (contentType) {
    headers.set('Content-Type', contentType);
  }

  const idempotencyKey = request.headers.get('idempotency-key');
  if (idempotencyKey) {
    headers.set('Idempotency-Key', idempotencyKey);
  }

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  const hasBody = request.method !== 'GET' && request.method !== 'HEAD';

  return fetch(targetUrl, {
    method: request.method,
    headers,
    body: hasBody ? bodyText : undefined,
    cache: 'no-store',
  });
}

async function handleProxy(request: NextRequest, context: RouteContext) {
  const pathSegments = context.params.path || [];
  const relativePath = pathSegments.join('/');
  const search = request.nextUrl.search || '';
  const targetUrl = `${getBackendBaseUrl()}/${relativePath}${search}`;

  const hasBody = request.method !== 'GET' && request.method !== 'HEAD';
  const bodyText = hasBody ? await request.text() : undefined;

  let accessToken = getAccessToken();

  try {
    let backendRes = await forwardToBackend(request, targetUrl, accessToken, bodyText);

    // Si expiró el accessToken (401), intentar renovar una sola vez con el refreshToken
    if (backendRes.status === 401) {
      const refreshToken = getRefreshToken();
      if (refreshToken) {
        const refreshed = await refreshSessionTokens(refreshToken);
        if (refreshed) {
          setAuthCookies(refreshed);
          accessToken = refreshed.accessToken;
          backendRes = await forwardToBackend(request, targetUrl, accessToken, bodyText);
        } else {
          clearAuthCookies();
        }
      }
    }

    if (backendRes.status === 204) {
      return new NextResponse(null, { status: 204 });
    }

    const resContentType = backendRes.headers.get('content-type') || '';
    if (resContentType.includes('application/json')) {
      const json = await backendRes.json().catch(() => ({}));
      return NextResponse.json(json, { status: backendRes.status });
    }

    const text = await backendRes.text();
    return new NextResponse(text, {
      status: backendRes.status,
      headers: { 'Content-Type': resContentType || 'text/plain' },
    });
  } catch {
    return NextResponse.json(
      {
        code: 'GENERATION_UNAVAILABLE',
        message: 'No se pudo comunicar con el servidor de ÉticaDev.',
      },
      { status: 503 }
    );
  }
}

export const GET = handleProxy;
export const POST = handleProxy;
export const PUT = handleProxy;
export const PATCH = handleProxy;
export const DELETE = handleProxy;
