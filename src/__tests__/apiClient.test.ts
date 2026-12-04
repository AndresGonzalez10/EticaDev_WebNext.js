import { describe, it, expect, vi, afterEach } from 'vitest';
import { apiClient, ApiClientError } from '@/lib/api/apiClient';

describe('apiClient', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('adjunta Idempotency-Key automáticamente cuando idempotencyKey es true', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    );

    await apiClient('/evaluations/submit', {
      method: 'POST',
      body: { assessmentToken: 'tok', answers: [] },
      idempotencyKey: true,
    });

    const [, init] = fetchMock.mock.calls[0];
    const headers = init?.headers as Headers;
    expect(headers.get('Idempotency-Key')).toBeTruthy();
  });

  it('lanza ApiClientError con código y flags al recibir error del backend', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          code: 'ENERGY_EXHAUSTED',
          message: 'No tienes energía disponible.',
          requestId: 'req-99',
        }),
        { status: 403, headers: { 'content-type': 'application/json' } }
      )
    );

    await expect(apiClient('/lessons/1/assessment-session', { method: 'POST' })).rejects.toMatchObject({
      name: 'ApiClientError',
      status: 403,
      code: 'ENERGY_EXHAUSTED',
      isEnergyExhausted: true,
    });
  });
});
