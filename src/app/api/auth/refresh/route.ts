import { NextResponse } from 'next/server';
import {
  clearAuthCookies,
  getRefreshToken,
  refreshSessionTokens,
  setAuthCookies,
} from '@/lib/auth/sessionCookies';

export async function POST() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    clearAuthCookies();
    return NextResponse.json(
      { code: 'UNAUTHORIZED', message: 'Sesión no encontrada.' },
      { status: 401 }
    );
  }

  const refreshed = await refreshSessionTokens(refreshToken);
  if (!refreshed) {
    clearAuthCookies();
    return NextResponse.json(
      { code: 'UNAUTHORIZED', message: 'La sesión ha expirado.' },
      { status: 401 }
    );
  }

  setAuthCookies(refreshed);
  return NextResponse.json({
    user: refreshed.user,
    expiresInSeconds: refreshed.expiresInSeconds,
  });
}
