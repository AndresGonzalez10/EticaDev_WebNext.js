import { cookies } from 'next/headers';
import type { AuthResponse } from '@/types/api';
import { getBackendBaseUrl } from '@/lib/api/apiClient';

export const ACCESS_TOKEN_COOKIE = 'eticadev_access_token';
export const REFRESH_TOKEN_COOKIE = 'eticadev_refresh_token';

const IS_PRODUCTION = process.env.NODE_ENV === 'production';

/**
 * Guarda accessToken y refreshToken en cookies HttpOnly seguras.
 */
export function setAuthCookies(auth: AuthResponse): void {
  const cookieStore = cookies();

  cookieStore.set(ACCESS_TOKEN_COOKIE, auth.accessToken, {
    httpOnly: true,
    secure: IS_PRODUCTION,
    sameSite: 'lax',
    path: '/',
    maxAge: auth.expiresInSeconds > 0 ? auth.expiresInSeconds : 900,
  });

  if (auth.refreshToken) {
    cookieStore.set(REFRESH_TOKEN_COOKIE, auth.refreshToken, {
      httpOnly: true,
      secure: IS_PRODUCTION,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 días
    });
  }
}

/**
 * Elimina las cookies de sesión del navegador.
 */
export function clearAuthCookies(): void {
  const cookieStore = cookies();
  cookieStore.delete(ACCESS_TOKEN_COOKIE);
  cookieStore.delete(REFRESH_TOKEN_COOKIE);
}

export function getAccessToken(): string | undefined {
  return cookies().get(ACCESS_TOKEN_COOKIE)?.value;
}

export function getRefreshToken(): string | undefined {
  return cookies().get(REFRESH_TOKEN_COOKIE)?.value;
}

/**
 * Solicita un nuevo par de tokens al backend usando el refreshToken.
 */
export async function refreshSessionTokens(
  refreshToken: string
): Promise<AuthResponse | null> {
  try {
    const res = await fetch(`${getBackendBaseUrl()}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
      cache: 'no-store',
    });

    if (!res.ok) {
      return null;
    }

    return (await res.json()) as AuthResponse;
  } catch {
    return null;
  }
}
