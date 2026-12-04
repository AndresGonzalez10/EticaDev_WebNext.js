'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { AssessmentResultView } from '@/features/assessments/AssessmentResultView';
import { SystemStateView } from '@/components/education/SystemStateView';
import { ApiClientError, assessmentService } from '@/lib/api';
import type {
  AssessmentResult,
  AssessmentSession,
  QuizActivity,
} from '@/types/api';

export interface AssessmentRunnerProps {
  mode: 'lesson' | 'challenge';
  resourceId: string;
}

export function AssessmentRunner({ mode, resourceId }: AssessmentRunnerProps) {
  const router = useRouter();
  const isChallenge = mode === 'challenge';

  const [phase, setPhase] = React.useState<
    'intro' | 'loading' | 'active' | 'submitting' | 'result' | 'error'
  >(isChallenge ? 'loading' : 'intro');

  const [errorKind, setErrorKind] = React.useState<
    'out_of_energy' | 'locked' | 'connection_error'
  >('connection_error');
  const [submitError, setSubmitError] = React.useState('');

  const [session, setSession] = React.useState<AssessmentSession | null>(null);
  const [result, setResult] = React.useState<AssessmentResult | null>(null);
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});

  const startSession = React.useCallback(async () => {
    if (!resourceId) return;
    setPhase('loading');
    setSubmitError('');
    setCurrentIdx(0);
    setAnswers({});
    setResult(null);

    try {
      const data = isChallenge
        ? await assessmentService.startLevelChallenge(resourceId)
        : await assessmentService.startLessonAssessment(resourceId);

      setSession(data);
      setPhase('active');
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.isUnauthorized) {
          router.push('/login');
          return;
        }
        if (err.isEnergyExhausted) {
          setErrorKind('out_of_energy');
          setPhase('error');
          return;
        }
        if (err.isContentLocked) {
          setErrorKind('locked');
          setPhase('error');
          return;
        }
      }
      setErrorKind('connection_error');
      setPhase('error');
    }
  }, [isChallenge, resourceId, router]);

  React.useEffect(() => {
    if (isChallenge) {
      startSession();
    }
  }, [isChallenge, startSession]);

  if (phase === 'loading' || phase === 'submitting') {
    return (
      <div className="w-full py-10">
        <SystemStateView state="preparing_activity" />
      </div>
    );
  }

  if (phase === 'error') {
    return (
      <div className="w-full py-10">
        <SystemStateView
          state={errorKind}
          onRetry={errorKind === 'connection_error' ? startSession : undefined}
        />
      </div>
    );
  }

  if (phase === 'result' && result) {
    return (
      <AssessmentResultView
        isPassed={result.passed}
        score={result.correctCount}
        totalQuestions={result.totalItems}
        earnedXp={result.xpAwarded}
        consumedEnergy={result.energySpent}
        onRetry={startSession}
      />
    );
  }

  // Pantalla introductoria de actividad de lección
  if (phase === 'intro') {
    return (
      <div className="w-full flex flex-col gap-6 pb-12">
        <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
          <Link href={`/lecciones/${resourceId}`} className="hover:text-text-primary transition-colors">
            Lecciones
          </Link>
          <span>&gt;</span>
          <span className="text-text-primary font-semibold">Actividad</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
            ACTIVIDAD DE LECCIÓN
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
            Pon a prueba lo aprendido
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary font-medium">
            Responde las preguntas generadas para esta lección.
          </p>
        </div>

        <div className="w-full rounded-3xl bg-surface border border-border shadow-card p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 mt-2">
          <div className="flex flex-col items-start gap-5 max-w-lg">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
                Reglas de la evaluación
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-text-primary mt-1.5">
                Quiz de 5 preguntas
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
                Necesitas al menos 4 respuestas correctas para aprobar. Si apruebas, ganas +100 XP en tu primera vez sin gastar energía.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={startSession}
                className="h-12 px-8 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2 shadow-sm"
              >
                <span>Comenzar evaluación</span>
                <span>&rarr;</span>
              </button>

              <Link
                href={`/lecciones/${resourceId}/contenido/1`}
                className="h-12 px-6 rounded-full border border-border text-text-secondary font-semibold text-sm hover:text-text-primary flex items-center"
              >
                Repasar contenido
              </Link>
            </div>
          </div>

          <div className="shrink-0">
            <TapiMascotWeb mood="pensando" size={200} animate />
          </div>
        </div>
      </div>
    );
  }

  // Pantalla activa de preguntas
  const quizActivity = session?.activity as QuizActivity | undefined;
  const questions = quizActivity?.questions || [];
  const currentQuestion = questions[currentIdx];

  if (!session || !currentQuestion) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={startSession} />
      </div>
    );
  }

  const selectedOptionId = answers[currentQuestion.id];
  const progressPercent = Math.round(((currentIdx + 1) / questions.length) * 100);

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleContinue = async () => {
    if (!selectedOptionId) return;

    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      return;
    }

    // Última pregunta -> Enviar al backend para calificación determinista
    setPhase('submitting');
    setSubmitError('');
    try {
      const submissionAnswers = questions.map((q) => ({
        type: 'QUIZ' as const,
        itemId: q.id,
        optionId: answers[q.id] || selectedOptionId,
      }));

      const evalResult = await assessmentService.submitEvaluation({
        assessmentToken: session.assessmentToken,
        answers: submissionAnswers,
      });

      setResult(evalResult);
      setPhase('result');
    } catch (err) {
      if (err instanceof ApiClientError && err.isUnauthorized) {
        router.push('/login');
        return;
      }
      setSubmitError(
        err instanceof ApiClientError
          ? err.message
          : 'No pudimos calificar tu evaluación. Intenta de nuevo.'
      );
      setPhase('active');
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      {/* 1. BREADCRUMB */}
      <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
        <Link
          href={isChallenge ? `/niveles/${resourceId}` : `/lecciones/${resourceId}`}
          className="hover:text-text-primary transition-colors"
        >
          {isChallenge ? 'Nivel' : 'Lecciones'}
        </Link>
        <span>&gt;</span>
        <span className="text-text-primary font-semibold">
          {isChallenge ? 'Desafío del nivel' : 'Quiz de lección'}
        </span>
      </div>

      {/* 2. ENCABEZADO */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          {isChallenge ? 'DESAFÍO INTEGRADOR' : 'ACTIVIDAD DE LECCIÓN'} • {currentIdx + 1}/{questions.length}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
          {isChallenge ? 'Desafío final del nivel' : 'Evaluación de comprensión'}
        </h1>
      </div>

      {/* 3. BARRA DE PROGRESO */}
      <div className="w-full h-2.5 bg-border rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 4. PREGUNTA Y OPCIONES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-surface rounded-3xl border border-border shadow-card p-6 sm:p-9 flex flex-col gap-6">
          <h2 className="text-lg sm:text-xl font-bold text-text-primary leading-snug">
            {currentQuestion.prompt}
          </h2>

          <div className="flex flex-col gap-3">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-soft-green border-primary text-text-primary shadow-xs'
                      : 'bg-surface border-border text-text-secondary hover:border-primary/40 hover:text-text-primary'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shrink-0 uppercase ${
                      isSelected
                        ? 'bg-primary text-white'
                        : 'bg-neutral-disabled/60 text-text-secondary'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="text-sm font-medium leading-snug">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {submitError && (
            <p className="text-xs text-danger-account font-medium">{submitError}</p>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              className="text-xs sm:text-sm font-semibold text-text-secondary hover:text-text-primary disabled:opacity-40"
            >
              &larr; Anterior
            </button>

            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleContinue}
              className="h-11 px-7 rounded-full bg-text-primary text-white text-xs sm:text-sm font-semibold hover:bg-black disabled:opacity-40 transition-all flex items-center gap-2"
            >
              <span>{currentIdx === questions.length - 1 ? 'Finalizar y calificar' : 'Continuar'}</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 bg-soft-green/60 border border-primary/20 rounded-3xl p-6 flex flex-col items-center text-center gap-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark">
            +{session.firstPassXp} XP primera aprobación
          </span>
          <TapiMascotWeb mood="pensando" size={150} animate />
          <p className="text-xs text-text-secondary font-medium">
            Mínimo para aprobar: {session.minCorrect} de {session.totalItems} aciertos.
          </p>
        </div>
      </div>
    </div>
  );
}
