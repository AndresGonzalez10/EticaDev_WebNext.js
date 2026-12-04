'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ScopeSelectionView } from '@/features/games/ScopeSelectionView';
import { SystemStateView } from '@/components/education/SystemStateView';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { ApiClientError, gamesService } from '@/lib/api';
import type { GameMode, GameSession, WordSearchActivity } from '@/types/api';

interface Coord {
  row: number;
  col: number;
}

function getLineCoords(start: Coord, end: Coord): Coord[] | null {
  const dr = end.row - start.row;
  const dc = end.col - start.col;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  if (steps === 0) return [start];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) {
    return null;
  }
  const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
  const stepC = dc === 0 ? 0 : dc / Math.abs(dc);

  const coords: Coord[] = [];
  for (let i = 0; i <= steps; i++) {
    coords.push({ row: start.row + i * stepR, col: start.col + i * stepC });
  }
  return coords;
}

function SopaGameContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modo = searchParams.get('modo');
  const nivel = searchParams.get('nivel');

  const hasScope = Boolean(modo || nivel);

  const [session, setSession] = React.useState<GameSession | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [errorState, setErrorState] = React.useState(false);
  const [startCell, setStartCell] = React.useState<Coord | null>(null);
  const [lockedCells, setLockedCells] = React.useState<Set<string>>(new Set());
  const [feedback, setFeedback] = React.useState('');
  const [finishing, setFinishing] = React.useState(false);

  const startSession = React.useCallback(async () => {
    if (!hasScope) return;
    setLoading(true);
    setErrorState(false);
    setStartCell(null);
    setLockedCells(new Set());
    setFeedback('');

    const mode: GameMode = modo?.toUpperCase() === 'LEVEL' || nivel ? 'LEVEL' : 'GENERAL';
    try {
      const created = await gamesService.startSession({
        gameType: 'WORD_SEARCH',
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
    return <ScopeSelectionView gameType="sopa" />;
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
          <span className="text-[#17191B] font-semibold">Resultado Sopa de letras</span>
        </nav>

        <div className="w-full rounded-3xl bg-white border border-[#F0F1F2] p-7 sm:p-10 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-5 max-w-lg">
            <span className="w-fit px-3.5 py-1 rounded-full text-xs font-bold bg-[#ECF8F1] text-[#258B52]">
              {passed ? '¡Sopa completada!' : 'Repaso finalizado'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#17191B]">
              ¡Encontraste {session.result.correctCount} de {session.result.totalItems} palabras!
            </h1>
            <p className="text-sm text-[#6B7280]">
              {session.result.xpAwarded > 0
                ? `Ganaste +${session.result.xpAwarded} XP por completar el tablero.`
                : 'Sigue reforzando tus conceptos éticos.'}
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

  const activity = session.activity as WordSearchActivity;
  const cells = activity?.cells || [];
  const targetWords = activity?.targetWords || activity?.words || [];
  const foundIds = new Set(session.progress?.foundWordIds || []);

  const handleCellClick = async (row: number, col: number) => {
    if (finishing) return;
    if (!startCell) {
      setStartCell({ row, col });
      setFeedback('Ahora toca la última letra de la palabra.');
      return;
    }

    const origin = startCell;
    const line = getLineCoords(origin, { row, col });
    setStartCell(null);

    if (!line) {
      setFeedback('Selecciona letras en línea recta (horizontal, vertical o diagonal).');
      return;
    }

    const forwardWord = line.map((c) => cells[c.row]?.[c.col] || '').join('');
    const reverseWord = forwardWord.split('').reverse().join('');

    const matched = targetWords.find(
      (w) =>
        !foundIds.has(w.id) &&
        (w.word?.toUpperCase() === forwardWord.toUpperCase() ||
          w.word?.toUpperCase() === reverseWord.toUpperCase())
    );

    if (!matched) {
      setFeedback(`"${forwardWord}" no coincide con ninguna palabra pendiente.`);
      return;
    }

    setFeedback(`¡Encontraste ${matched.label}!`);
    setLockedCells((prev) => {
      const next = new Set(prev);
      line.forEach((c) => next.add(`${c.row}-${c.col}`));
      return next;
    });

    try {
      const updated = await gamesService.sendAction(session.id, {
        action: {
          type: 'WORD_FOUND',
          wordId: matched.id,
          start: origin,
          end: { row, col },
        },
      });
      setSession(updated);
    } catch {
      setErrorState(true);
    }
  };

  const handleFinish = async () => {
    if (finishing) return;
    setFinishing(true);
    try {
      const updated = await gamesService.sendAction(session.id, {
        action: { type: 'FINISH_WORD_SEARCH' },
      });
      setSession(updated);
    } catch {
      setErrorState(true);
    } finally {
      setFinishing(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/juegos" className="hover:text-[#17191B] transition-colors">Juegos</Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Sopa de letras</span>
      </nav>

      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          {foundIds.size} de {targetWords.length} palabras encontradas
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17191B]">
          Sopa de Letras
        </h1>
        <p className="text-xs sm:text-sm text-[#6B7280]">
          Toca la primera letra y luego la última letra de cada palabra en el tablero.
        </p>
      </div>

      {feedback && (
        <div className="px-4 py-2.5 rounded-xl bg-[#ECF8F1] border border-[#35C575]/30 text-xs font-semibold text-[#258B52]">
          {feedback}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Tablero */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#F0F1F2] p-4 sm:p-6 shadow-sm overflow-x-auto">
          <div
            className="grid gap-1 mx-auto w-fit"
            style={{ gridTemplateColumns: `repeat(${cells[0]?.length || 10}, minmax(0, 1fr))` }}
          >
            {cells.map((rowArr, r) =>
              rowArr.map((letter, c) => {
                const key = `${r}-${c}`;
                const isStart = startCell?.row === r && startCell?.col === c;
                const isLocked = lockedCells.has(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleCellClick(r, c)}
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center transition-all ${
                      isStart
                        ? 'bg-[#17191B] text-white scale-105'
                        : isLocked
                          ? 'bg-[#35C575] text-white'
                          : 'bg-[#F5F6F7] text-[#17191B] hover:bg-[#ECF8F1]'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Lista de palabras */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-[#F0F1F2] p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-base font-bold text-[#17191B]">Palabras a encontrar</h2>
          <div className="flex flex-col gap-2.5">
            {targetWords.map((w) => {
              const found = foundIds.has(w.id);
              return (
                <div
                  key={w.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                    found
                      ? 'bg-[#ECF8F1] border-[#35C575]/40'
                      : 'bg-white border-[#F0F1F2]'
                  }`}
                >
                  <div>
                    <span
                      className={`text-sm font-bold block ${
                        found ? 'line-through text-[#258B52]' : 'text-[#17191B]'
                      }`}
                    >
                      {w.label}
                    </span>
                    <span className="text-[11px] text-[#6B7280]">{w.hint}</span>
                  </div>
                  {found && <span className="text-[#35C575] font-bold text-sm">✓</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cierre del repaso */}
      <div className="bg-white rounded-3xl border border-[#F0F1F2] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#6B7280] text-center sm:text-left">
          Llevas {foundIds.size} de {targetWords.length} palabras. Puedes cerrar el tablero cuando quieras.
        </p>
        <button
          type="button"
          onClick={handleFinish}
          disabled={finishing}
          className="h-11 px-7 rounded-full bg-[#17191B] text-white text-xs sm:text-sm font-semibold hover:bg-black disabled:opacity-40 transition-all shrink-0"
        >
          {finishing ? 'Enviando…' : 'Ver resultado'}
        </button>
      </div>
    </div>
  );
}

export default function SopaGamePage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-[#6B7280]">Cargando Sopa de letras...</div>}>
      <SopaGameContent />
    </React.Suspense>
  );
}
