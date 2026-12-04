'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ScopeSelectionView } from '@/features/games/ScopeSelectionView';
import { SystemStateView } from '@/components/education/SystemStateView';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { ApiClientError, gamesService } from '@/lib/api';
import type { GameMode, GameSession, HangmanActivity } from '@/types/api';

const KEYBOARD_ROWS = [
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
  ['J', 'K', 'L', 'M', 'N', 'Ñ', 'O', 'P', 'Q'],
  ['R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
];

function AhorcadoGameContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modo = searchParams.get('modo');
  const nivel = searchParams.get('nivel');

  const hasScope = Boolean(modo || nivel);

  const [session, setSession] = React.useState<GameSession | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [errorState, setErrorState] = React.useState(false);

  const startSession = React.useCallback(async () => {
    if (!hasScope) return;
    setLoading(true);
    setErrorState(false);

    const mode: GameMode = modo?.toUpperCase() === 'LEVEL' || nivel ? 'LEVEL' : 'GENERAL';
    try {
      const created = await gamesService.startSession({
        gameType: 'HANGMAN',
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
    return <ScopeSelectionView gameType="ahorcado" />;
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
          <span className="text-[#17191B] font-semibold">Resultado de Ahorcado</span>
        </nav>

        <div className="w-full rounded-3xl bg-white border border-[#F0F1F2] p-7 sm:p-10 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-5 max-w-lg">
            <span
              className={`w-fit px-3.5 py-1 rounded-full text-xs font-bold ${
                passed ? 'bg-[#ECF8F1] text-[#258B52]' : 'bg-red-50 text-[#A84E4E]'
              }`}
            >
              {passed ? '¡Ahorcado superado!' : 'Intentos agotados'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#17191B]">
              Resolviste {session.result.correctCount} de {session.result.totalItems} términos
            </h1>
            <p className="text-sm text-[#6B7280]">
              {session.result.xpAwarded > 0
                ? `Ganaste +${session.result.xpAwarded} XP.`
                : 'Sigue practicando para dominar todos los conceptos.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={startSession}
                className="h-11 px-6 rounded-full bg-[#17191B] text-white text-xs sm:text-sm font-semibold hover:bg-black"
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

  const activity = session.activity as HangmanActivity;
  const puzzles = activity?.puzzles || [];
  const progress = session.progress;
  const currentPuzzle =
    puzzles.find((p) => p.id === progress?.currentItemId) || puzzles[0];

  if (!currentPuzzle) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={startSession} />
      </div>
    );
  }

  const guessedSet = new Set((progress?.guessedLetters || []).map((l) => l.toUpperCase()));
  const maskChars = (progress?.revealedMask || '_'.repeat(currentPuzzle.wordLength))
    .replace(/\s+/g, '')
    .split('');

  const wordFinished =
    Boolean(progress?.revealedMask && !progress.revealedMask.includes('_')) ||
    progress?.mistakesRemaining === 0;
  const lastWord =
    (progress?.completedItems ?? 0) + 1 >= (progress?.totalItems ?? puzzles.length);

  const handleGuess = async (letter: string) => {
    if (guessedSet.has(letter) || submitting || wordFinished) return;
    setSubmitting(true);
    try {
      const updated = await gamesService.sendAction(session.id, {
        action: { type: 'LETTER_GUESS', puzzleId: currentPuzzle.id, letter },
      });
      setSession(updated);
    } catch {
      setErrorState(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextWord = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const updated = await gamesService.sendAction(session.id, {
        action: { type: 'NEXT_WORD', puzzleId: currentPuzzle.id },
      });
      setSession(updated);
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
        <span className="text-[#17191B] font-semibold">Ahorcado</span>
      </nav>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
            Término {(progress?.completedItems ?? 0) + 1} de {progress?.totalItems ?? puzzles.length}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17191B] mt-1">
            Ahorcado Ético
          </h1>
        </div>

        <div className="px-4 py-2 rounded-full bg-[#ECF8F1] border border-[#35C575]/20 text-xs font-bold text-[#258B52]">
          Intentos restantes: {progress?.mistakesRemaining ?? currentPuzzle.maxMistakes}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm flex flex-col items-center gap-8">
        <p className="text-sm sm:text-base font-semibold text-[#4B5563] text-center bg-[#F5F6F7] px-5 py-3 rounded-2xl">
          Pista: {currentPuzzle.hint}
        </p>

        {/* Máscara de letras */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {maskChars.map((ch, idx) => (
            <div
              key={idx}
              className="w-9 h-11 sm:w-11 sm:h-14 border-b-2 border-[#17191B] flex items-center justify-center text-xl sm:text-2xl font-black text-[#17191B]"
            >
              {ch === '_' ? '' : ch}
            </div>
          ))}
        </div>

        {/* Teclado */}
        <div className="flex flex-col items-center gap-2 w-full max-w-xl">
          {KEYBOARD_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex flex-wrap justify-center gap-1.5">
              {row.map((letter) => {
                const used = guessedSet.has(letter);
                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={used || submitting || wordFinished}
                    onClick={() => handleGuess(letter)}
                    className={`w-8 h-10 sm:w-10 sm:h-11 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      used
                        ? 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                        : 'bg-[#F5F6F7] text-[#17191B] hover:bg-[#35C575] hover:text-white'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Resultado de la palabra actual */}
        {wordFinished && (
          <div className="w-full max-w-xl flex flex-col items-center gap-4 pt-6 border-t border-[#F0F1F2]">
            <p className="text-base sm:text-lg font-bold text-[#17191B] text-center">
              {progress?.mistakesRemaining === 0 ? 'Se agotaron los intentos' : '¡Palabra encontrada!'}
            </p>
            <p className="text-sm text-[#6B7280] text-center">
              {progress?.mistakesRemaining === 0
                ? 'La palabra quedó sin resolver. Puedes continuar con el siguiente término.'
                : 'Buen trabajo. Continúa con el siguiente término.'}
            </p>
            <button
              type="button"
              onClick={handleNextWord}
              disabled={submitting}
              className="h-11 px-7 rounded-full bg-[#17191B] text-white text-xs sm:text-sm font-semibold hover:bg-black disabled:opacity-40 transition-all"
            >
              {submitting ? 'Enviando…' : lastWord ? 'Ver resultado' : 'Siguiente palabra →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AhorcadoGamePage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-[#6B7280]">Cargando Ahorcado...</div>}>
      <AhorcadoGameContent />
    </React.Suspense>
  );
}
