import { NextResponse } from 'next/server';
import type { RegisterRequest } from '@/types/api';
import { getBackendBaseUrl } from '@/lib/api/apiClient';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RegisterRequest;

    // Enviar únicamente los campos exactos de RegisterRequest
    const payload: RegisterRequest = {
      name: body.name,
      email: body.email,
      age: body.age,
      password: body.password,
      legal: {
        termsVersionId: body.legal?.termsVersionId,
        termsAccepted: Boolean(body.legal?.termsAccepted),
        privacyNoticeVersionId: body.legal?.privacyNoticeVersionId,
        privacyNoticeAcknowledged: Boolean(body.legal?.privacyNoticeAcknowledged),
        optionalConsents: Array.isArray(body.legal?.optionalConsents)
          ? body.legal.optionalConsents.map((c) => ({
              purposeKey: c.purposeKey,
              granted: Boolean(c.granted),
            }))
          : [],
      },
    };

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const demoAccessCode =
      process.env.ETICADEV_DEMO_ACCESS_CODE || process.env.DEMO_ACCESS_CODE;
    if (demoAccessCode) {
      headers['X-Demo-Access-Code'] = demoAccessCode;
    }

    const backendRes = await fetch(`${getBackendBaseUrl()}/auth/register`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const data = await backendRes.json().catch(() => ({}));
    return NextResponse.json(data, { status: backendRes.status });
  } catch {
    return NextResponse.json(
      {
        code: 'SERVICE_UNAVAILABLE',
        message: 'No se pudo conectar con el servidor para completar el registro.',
      },
      { status: 503 }
    );
  }
}
