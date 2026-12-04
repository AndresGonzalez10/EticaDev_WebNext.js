import { apiClient } from '@/lib/api/apiClient';
import type {
  GameActionRequest,
  GameOptions,
  GameSession,
  GameSessionList,
  GameStartRequest,
} from '@/types/api';

export const gamesService = {
  /** Opciones disponibles de juegos de repaso (0 costo de energía) */
  getOptions(): Promise<GameOptions> {
    return apiClient<GameOptions>('/games/options');
  },

  /** Crea una nueva partida de repaso (QUIZ, SOPA o AHORCADO) */
  startSession(
    payload: GameStartRequest,
    idempotencyKey?: string
  ): Promise<GameSession> {
    return apiClient<GameSession>('/games/sessions', {
      method: 'POST',
      body: {
        gameType: payload.gameType,
        mode: payload.mode,
        levelId: payload.levelId,
      },
      idempotencyKey: idempotencyKey ?? true,
    });
  },

  /** Consulta el estado actual de una sesión de juego */
  getSession(sessionId: string): Promise<GameSession> {
    return apiClient<GameSession>(
      `/games/sessions/${encodeURIComponent(sessionId)}`
    );
  },

  /** Envía una jugada interactiva (QUIZ_CHOICE, WORD_FOUND, LETTER_GUESS) */
  sendAction(
    sessionId: string,
    payload: GameActionRequest,
    idempotencyKey?: string
  ): Promise<GameSession> {
    return apiClient<GameSession>(
      `/games/sessions/${encodeURIComponent(sessionId)}/actions`,
      {
        method: 'POST',
        body: { action: payload.action },
        idempotencyKey: idempotencyKey ?? true,
      }
    );
  },

  /** Abandona la sesión actual de juego */
  abandonSession(sessionId: string): Promise<void> {
    return apiClient<void>(
      `/games/sessions/${encodeURIComponent(sessionId)}/abandon`,
      { method: 'POST' }
    );
  },

  /** Historial reciente de sesiones de juego del estudiante */
  getMySessions(limit = 20): Promise<GameSessionList> {
    return apiClient<GameSessionList>(`/users/me/games/sessions?limit=${limit}`);
  },
};
