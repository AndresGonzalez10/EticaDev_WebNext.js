import { NextResponse } from 'next/server';
import type { AuthResponse, LoginRequest } from '@/types/api';
import { getBackendBaseUrl } from '@/lib/api/apiClient';
import { setAuthCookies } from '@/lib/auth/sessionCookies';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginRequest;

    // Enviar únicamente los campos exactos permitidos por LoginRequest
    const payload: LoginRequest = {
      email: body.email,
      password: body.password,
    };

    const backendRes = await fetch(`${getBackendBaseUrl()}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Client-Platform': 'WEB',
        'User-Agent': request.headers.get('user-agent') || 'EticaDev-Web',
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const data = await backendRes.json().catch(() => ({}));

    if (!backendRes.ok) {
      return NextResponse.json(data, { status: backendRes.status });
    }

    const auth = data as AuthResponse;
    setAuthCookies(auth);

    // Nunca exponer accessToken ni refreshToken al JavaScript del navegador
    return NextResponse.json({
      user: auth.user,
      expiresInSeconds: auth.expiresInSeconds,
    });
  } catch {
    return NextResponse.json(
      {
        code: 'SERVICE_UNAVAILABLE',
        message: 'No se pudo conectar con el servidor de autenticación.',
      },
      { status: 503 }
    );
  }
}
