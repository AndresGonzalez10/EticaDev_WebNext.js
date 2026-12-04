import { NextResponse } from 'next/server';
import { getBackendBaseUrl } from '@/lib/api/apiClient';
import { clearAuthCookies, getAccessToken } from '@/lib/auth/sessionCookies';

export async function POST() {
  const accessToken = getAccessToken();

  if (accessToken) {
    try {
      await fetch(`${getBackendBaseUrl()}/auth/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: 'no-store',
      });
    } catch {
      // Continuar con limpieza local aunque el backend no responda
    }
  }

  clearAuthCookies();
  return NextResponse.json({ success: true });
}
