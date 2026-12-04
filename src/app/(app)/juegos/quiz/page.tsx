'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ScopeSelectionView } from '@/features/games/ScopeSelectionView';
import { SystemStateView } from '@/components/education/SystemStateView';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { ApiClientError, gamesService } from '@/lib/api';
import type { GameMode, GameSession, QuizActivity } from '@/types/api';

function QuizGameContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modo = searchParams.get('modo');
  const nivel = searchParams.get('nivel');

  const hasScope = Boolean(modo || nivel);

  const [session, setSession] = React.useState<GameSession | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [errorState, setErrorState] = React.useState(false);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [selectedOption, setSelectedOption] = React.useState<string | null>(null);

  const startSession = React.useCallback(async () => {
    if (!hasScope) return;
    setLoading(true);
    setErrorState(false);
    setCurrentIndex(0);
    setSelectedOption(null);

    const mode: GameMode = modo?.toUpperCase() === 'LEVEL' || nivel ? 'LEVEL' : 'GENERAL';
    try {
      const created = await gamesService.startSession({
        gameType: 'QUIZ',
        mode,
        levelId: mode === 'LEVEL' ? nivel : null,
      });
      setSession(created);
    } catch (err) {
      if (err instanceof ApiClientError && err.isUnauthorized) {
        router.push('/login');
        return;
      }
      setErrorState(true);
    } finally {
      setLoading(false);
    }
  }, [hasScope, modo, nivel, router]);

  React.useEffect(() => {
    if (hasScope) {
      startSession();
    }
  }, [hasScope, startSession]);

  if (!hasScope) {
    return <ScopeSelectionView gameType="quiz" />;
  }

  if (loading) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="preparing_activity" />
      </div>
    );
  }

  if (errorState || !session) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={startSession} />
      </div>
    );
  }

  if (session.result) {
    const passed = session.result.success;
    return (
      <div className="w-full flex flex-col gap-6 pb-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
          <Link href="/juegos" className="hover:text-[#17191B] transition-colors">Juegos</Link>
          <span>&gt;</span>
          <span className="text-[#17191B] font-semibold">Resultado de Quiz</span>
        </nav>

        <div className="w-full rounded-3xl bg-white border border-[#F0F1F2] p-7 sm:p-10 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-5 max-w-lg">
            <span
              className={`w-fit px-3.5 py-1 rounded-full text-xs font-bold ${
                passed
                  ? 'bg-[#ECF8F1] text-[#258B52]'
                  : 'bg-red-50 text-[#A84E4E]'
              }`}
            >
              {passed ? '¡Repaso completado!' : 'Sigue practicando'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#17191B]">
              {passed ? '¡Excelente repaso!' : '¡Buen intento!'}
            </h1>
            <p className="text-sm text-[#6B7280]">
              Acertaste {session.result.correctCount} de {session.result.totalItems} preguntas.
              {session.result.xpAwarded > 0 && ` Ganaste +${session.result.xpAwarded} XP.`}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={startSession}
                className="h-11 px-6 rounded-full bg-[#17191B] text-white text-xs sm:text-sm font-semibold hover:bg-black transition-all"
              >
                Jugar otra vez
              </button>
              <Link
                href="/juegos"
                className="h-11 px-6 rounded-full border border-[#E5E7EB] text-[#17191B] text-xs sm:text-sm font-semibold hover:bg-[#F5F6F7] flex items-center"
              >
                Volver al menú de juegos
              </Link>
            </div>
          </div>

          <TapiMascotWeb mood={passed ? 'logro' : 'animo'} size={200} animate />
        </div>
      </div>
    );
  }

  const activity = session.activity as QuizActivity;
  const questions = activity?.questions || [];
  const currentQ = questions[currentIndex];

  if (!currentQ) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={startSession} />
      </div>
    );
  }

  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  const handleConfirmChoice = async () => {
    if (!selectedOption || submitting) return;
    setSubmitting(true);
    try {
      const updated = await gamesService.sendAction(session.id, {
        action: {
          type: 'QUIZ_CHOICE',
          itemId: currentQ.id,
          optionId: selectedOption,
        },
      });
      setSession(updated);
      setSelectedOption(null);
      if (!updated.result && currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
    } catch {
      setErrorState(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/juegos" className="hover:text-[#17191B] transition-colors">Juegos</Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Quiz de repaso</span>
      </nav>

      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
            Pregunta {currentIndex + 1} de {questions.length} · Sin costo de energía
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17191B] mt-1">
            Quiz de Repaso
          </h1>
        </div>
      </div>

      <div className="w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#35C575] rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-9 shadow-sm flex flex-col gap-6">
        <h2 className="text-lg sm:text-xl font-bold text-[#17191B] leading-snug">
          {currentQ.prompt}
        </h2>

        <div className="flex flex-col gap-3">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={submitting}
                onClick={() => setSelectedOption(opt.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-[#ECF8F1] border-[#35C575] text-[#17191B]'
                    : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:border-[#35C575]/40'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shrink-0 uppercase ${
                    isSelected ? 'bg-[#35C575] text-white' : 'bg-[#F5F6F7] text-[#6B7280]'
                  }`}
                >
                  {opt.id}
                </span>
                <span className="text-sm font-medium">{opt.text}</span>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end pt-4 border-t border-[#F0F1F2]">
          <button
            type="button"
            disabled={!selectedOption || submitting}
            onClick={handleConfirmChoice}
            className="h-11 px-7 rounded-full bg-[#17191B] text-white text-xs sm:text-sm font-semibold hover:bg-black disabled:opacity-40 transition-all"
          >
            {submitting
              ? 'Enviando...'
              : currentIndex === questions.length - 1
                ? 'Finalizar repaso'
                : 'Siguiente pregunta →'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function QuizGamePage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-[#6B7280]">Cargando Quiz...</div>}>
      <QuizGameContent />
    </React.Suspense>
  );
}
