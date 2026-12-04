import { apiClient } from '@/lib/api/apiClient';
import type {
  AssessmentResult,
  AssessmentSession,
  AssessmentSubmission,
  AttemptList,
  AttemptSummary,
  HangmanReveal,
  HangmanRevealRequest,
} from '@/types/api';

export const assessmentService = {
  /** Inicia una evaluación de lección (5 reactivos, Groq server-side) */
  startLessonAssessment(
    lessonId: string,
    idempotencyKey?: string
  ): Promise<AssessmentSession> {
    return apiClient<AssessmentSession>(
      `/lessons/${encodeURIComponent(lessonId)}/assessment-session`,
      {
        method: 'POST',
        idempotencyKey: idempotencyKey ?? true,
      }
    );
  },

  /** Inicia el desafío integrador de un nivel (8 reactivos, Groq server-side) */
  startLevelChallenge(
    levelId: string,
    idempotencyKey?: string
  ): Promise<AssessmentSession> {
    return apiClient<AssessmentSession>(
      `/levels/${encodeURIComponent(levelId)}/challenge-session`,
      {
        method: 'POST',
        idempotencyKey: idempotencyKey ?? true,
      }
    );
  },

  /** Envía las respuestas al backend para calificación determinista */
  submitEvaluation(
    payload: AssessmentSubmission,
    idempotencyKey?: string
  ): Promise<AssessmentResult> {
    return apiClient<AssessmentResult>('/evaluations/submit', {
      method: 'POST',
      body: {
        assessmentToken: payload.assessmentToken,
        answers: payload.answers,
      },
      idempotencyKey: idempotencyKey ?? true,
    });
  },

  /** Consulta de solo lectura del estado en vivo del ahorcado (no consume el intento) */
  revealHangman(payload: HangmanRevealRequest): Promise<HangmanReveal> {
    return apiClient<HangmanReveal>('/evaluations/reveal', {
      method: 'POST',
      body: {
        assessmentToken: payload.assessmentToken,
        itemId: payload.itemId,
        guessedLetters: payload.guessedLetters,
      },
    });
  },

  /** Historial de intentos de evaluación */
  getAttempts(limit = 20): Promise<AttemptList> {
    return apiClient<AttemptList>(`/evaluations/attempts?limit=${limit}`);
  },

  /** Resumen de un intento específico */
  getAttemptDetail(attemptId: string): Promise<AttemptSummary> {
    return apiClient<AttemptSummary>(
      `/evaluations/attempts/${encodeURIComponent(attemptId)}`
    );
  },
};
