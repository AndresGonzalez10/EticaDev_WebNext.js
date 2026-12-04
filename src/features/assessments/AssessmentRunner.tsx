'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { AssessmentResultView } from '@/features/assessments/AssessmentResultView';
import { SystemStateView } from '@/components/education/SystemStateView';
import { ApiClientError, assessmentService } from '@/lib/api';
import type {
  ActivityAnswer,
  AssessmentResult,
  AssessmentSession,
  GameCell,
  HangmanReveal,
} from '@/types/api';

export interface AssessmentRunnerProps {
  mode: 'lesson' | 'challenge';
  resourceId: string;
}

type Selection = { start: GameCell; end: GameCell };

const KEYBOARD_ROWS = [
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
  ['J', 'K', 'L', 'M', 'N', 'Ñ', 'O', 'P', 'Q'],
  ['R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
];

function getLineCoords(start: GameCell, end: GameCell): GameCell[] | null {
  const dr = end.row - start.row;
  const dc = end.col - start.col;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  if (steps === 0) return [start];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
  const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
  const stepC = dc === 0 ? 0 : dc / Math.abs(dc);

  const coords: GameCell[] = [];
  for (let i = 0; i <= steps; i++) {
    coords.push({ row: start.row + i * stepR, col: start.col + i * stepC });
  }
  return coords;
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
  const [feedback, setFeedback] = React.useState('');

  const [session, setSession] = React.useState<AssessmentSession | null>(null);
  const [result, setResult] = React.useState<AssessmentResult | null>(null);

  // Quiz
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});

  // Sopa de letras
  const [found, setFound] = React.useState<Record<string, Selection>>({});
  const [startCell, setStartCell] = React.useState<GameCell | null>(null);

  // Ahorcado
  const [wordIndex, setWordIndex] = React.useState(0);
  const [letters, setLetters] = React.useState<Record<string, string[]>>({});
  const [reveals, setReveals] = React.useState<Record<string, HangmanReveal>>({});
  const [busy, setBusy] = React.useState(false);

  const startSession = React.useCallback(async () => {
    if (!resourceId) return;
    setPhase('loading');
    setSubmitError('');
    setFeedback('');
    setCurrentIdx(0);
    setAnswers({});
    setFound({});
    setStartCell(null);
    setWordIndex(0);
    setLetters({});
    setReveals({});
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
            Resuelve la actividad generada para esta lección.
          </p>
        </div>

        <div className="w-full rounded-3xl bg-surface border border-border shadow-card p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 mt-2">
          <div className="flex flex-col items-start gap-5 max-w-lg">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
                Reglas de la evaluación
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-text-primary mt-1.5">
                Actividad de la lección
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
                Puede ser un quiz, una sopa de letras o un ahorcado según el tipo publicado. Necesitas alcanzar el mínimo de aciertos para aprobar; si apruebas, ganas XP en tu primera vez sin gastar energía.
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

  // ─── Pantalla activa: se ramifica según el tipo de actividad ─────────────────
  if (!session) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={startSession} />
      </div>
    );
  }

  const activity = session.activity;
  const tipo = activity.type;
  const questions = activity.type === 'QUIZ' ? activity.questions : [];
  const targetWords = activity.type === 'WORD_SEARCH' ? activity.targetWords : [];
  const cells = activity.type === 'WORD_SEARCH' ? activity.cells : [];
  const puzzles = activity.type === 'HANGMAN' ? activity.puzzles : [];

  const total =
    tipo === 'WORD_SEARCH' ? targetWords.length : tipo === 'HANGMAN' ? puzzles.length : questions.length;

  const currentQuestion = tipo === 'QUIZ' ? questions[currentIdx] : undefined;
  const selectedOptionId = currentQuestion ? answers[currentQuestion.id] : undefined;
  const foundIds = new Set(Object.keys(found));
  const currentPuzzle = tipo === 'HANGMAN' ? puzzles[wordIndex] : undefined;
  const puzzleLetters = currentPuzzle ? letters[currentPuzzle.id] ?? [] : [];
  const reveal = currentPuzzle ? reveals[currentPuzzle.id] : undefined;
  const guessedSet = new Set(puzzleLetters.map((l) => l.toUpperCase()));
  const maskChars = (reveal?.revealedMask || '_'.repeat(currentPuzzle?.wordLength ?? 0))
    .replace(/\s+/g, '')
    .split('');
  const wordFinished = Boolean(reveal?.finished);
  const lastWord = wordIndex >= puzzles.length - 1;

  if (total === 0) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={startSession} />
      </div>
    );
  }

  const progressPercent =
    tipo === 'WORD_SEARCH'
      ? Math.round((foundIds.size / targetWords.length) * 100)
      : tipo === 'HANGMAN'
        ? Math.round(((wordIndex + 1) / puzzles.length) * 100)
        : Math.round(((currentIdx + 1) / questions.length) * 100);

  const counterLabel =
    tipo === 'WORD_SEARCH'
      ? `${foundIds.size}/${targetWords.length} palabras`
      : tipo === 'HANGMAN'
        ? `${wordIndex + 1}/${puzzles.length}`
        : `${currentIdx + 1}/${questions.length}`;

  const titleLabel = isChallenge
    ? 'Desafío final del nivel'
    : tipo === 'WORD_SEARCH'
      ? 'Sopa de letras'
      : tipo === 'HANGMAN'
        ? 'Ahorcado'
        : 'Evaluación de comprensión';

  const breadcrumbLabel = isChallenge
    ? 'Desafío del nivel'
    : tipo === 'WORD_SEARCH'
      ? 'Sopa de letras'
      : tipo === 'HANGMAN'
        ? 'Ahorcado'
        : 'Quiz de lección';

  const handleSelectOption = (optionId: string) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  const buildAnswers = (): ActivityAnswer[] => {
    if (tipo === 'WORD_SEARCH') {
      return targetWords.map((w) => {
        const sel = found[w.id];
        return sel
          ? {
              type: 'WORD_SEARCH' as const,
              itemId: w.id,
              startRow: sel.start.row,
              startCol: sel.start.col,
              endRow: sel.end.row,
              endCol: sel.end.col,
            }
          : {
              type: 'WORD_SEARCH' as const,
              itemId: w.id,
              startRow: 0,
              startCol: 0,
              endRow: 0,
              endCol: 0,
            };
      });
    }
    if (tipo === 'HANGMAN') {
      return puzzles.map((p) => ({
        type: 'HANGMAN' as const,
        itemId: p.id,
        guessedLetters: letters[p.id] ?? [],
      }));
    }
    return questions.map((q) => ({
      type: 'QUIZ' as const,
      itemId: q.id,
      optionId: answers[q.id],
    }));
  };

  const handleSubmit = async () => {
    setPhase('submitting');
    setSubmitError('');
    setFeedback('');
    try {
      const evalResult = await assessmentService.submitEvaluation({
        assessmentToken: session.assessmentToken,
        answers: buildAnswers(),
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

  const handleQuizContinue = () => {
    if (!selectedOptionId) return;
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      return;
    }
    handleSubmit();
  };

  const handleCellClick = (row: number, col: number) => {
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
    setFound((prev) => ({ ...prev, [matched.id]: { start: origin, end: { row, col } } }));
  };

  const handleGuess = async (letter: string) => {
    if (!currentPuzzle || busy || guessedSet.has(letter) || wordFinished) return;
    const next = [...puzzleLetters, letter];
    setLetters((prev) => ({ ...prev, [currentPuzzle.id]: next }));
    setBusy(true);
    setFeedback('');
    try {
      const updated = await assessmentService.revealHangman({
        assessmentToken: session.assessmentToken,
        itemId: currentPuzzle.id,
        guessedLetters: next,
      });
      setReveals((prev) => ({ ...prev, [currentPuzzle.id]: updated }));
    } catch (err) {
      if (err instanceof ApiClientError && err.isUnauthorized) {
        router.push('/login');
        return;
      }
      setFeedback(
        err instanceof ApiClientError ? err.message : 'No pudimos revisar la letra. Intenta de nuevo.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleHangmanNext = (skip = false) => {
    if (busy) return;
    if (!skip && !wordFinished) return;
    if (wordIndex < puzzles.length - 1) {
      setWordIndex((prev) => prev + 1);
      setFeedback('');
      return;
    }
    handleSubmit();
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
        <span className="text-text-primary font-semibold">{breadcrumbLabel}</span>
      </div>

      {/* 2. ENCABEZADO */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          {isChallenge ? 'DESAFÍO INTEGRADOR' : 'ACTIVIDAD DE LECCIÓN'} • {counterLabel}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
          {titleLabel}
        </h1>
      </div>

      {/* 3. BARRA DE PROGRESO */}
      <div className="w-full h-2.5 bg-border rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 4. CONTENIDO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-surface rounded-3xl border border-border shadow-card p-6 sm:p-9 flex flex-col gap-6">
          {/* ── QUIZ ── */}
          {tipo === 'QUIZ' && currentQuestion && (
            <>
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
            </>
          )}

          {/* ── SOPA DE LETRAS ── */}
          {tipo === 'WORD_SEARCH' && (
            <>
              <h2 className="text-lg sm:text-xl font-bold text-text-primary leading-snug">
                Encuentra las palabras en el tablero
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary font-medium -mt-4">
                Toca la primera letra y luego la última letra de cada palabra.
              </p>

              <div className="overflow-x-auto">
                <div
                  className="grid gap-1 mx-auto w-fit"
                  style={{ gridTemplateColumns: `repeat(${cells[0]?.length || 10}, minmax(0, 1fr))` }}
                >
                  {cells.map((rowArr, r) =>
                    rowArr.map((letter, c) => {
                      const key = `${r}-${c}`;
                      const isStart = startCell?.row === r && startCell?.col === c;
                      const isLocked = Array.from(foundIds).some((id) => {
                        const sel = found[id];
                        if (!sel) return false;
                        const line = getLineCoords(sel.start, sel.end) || [];
                        return line.some((cell) => cell.row === r && cell.col === c);
                      });
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleCellClick(r, c)}
                          className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center transition-all ${
                            isStart
                              ? 'bg-text-primary text-white scale-105'
                              : isLocked
                                ? 'bg-primary text-white'
                                : 'bg-neutral-disabled/40 text-text-primary hover:bg-soft-green'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {feedback && (
                <div className="px-4 py-2.5 rounded-xl bg-soft-green border border-primary/30 text-xs font-semibold text-primary-dark">
                  {feedback}
                </div>
              )}

              <div className="flex flex-col gap-2.5">
                <h3 className="text-base font-bold text-text-primary">Palabras a encontrar</h3>
                {targetWords.map((w) => {
                  const isFound = foundIds.has(w.id);
                  return (
                    <div
                      key={w.id}
                      className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                        isFound ? 'bg-soft-green border-primary/40' : 'bg-surface border-border'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-sm font-bold block ${
                            isFound ? 'line-through text-primary-dark' : 'text-text-primary'
                          }`}
                        >
                          {w.label}
                        </span>
                        {w.hint && <span className="text-[11px] text-text-secondary">{w.hint}</span>}
                      </div>
                      {isFound && <span className="text-primary font-bold text-sm">✓</span>}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-xs sm:text-sm font-semibold text-text-secondary">
                  {foundIds.size} de {targetWords.length} palabras
                </span>
                <button
                  type="button"
                  disabled={foundIds.size === 0}
                  onClick={handleSubmit}
                  className="h-11 px-7 rounded-full bg-text-primary text-white text-xs sm:text-sm font-semibold hover:bg-black disabled:opacity-40 transition-all flex items-center gap-2"
                >
                  <span>Finalizar y calificar</span>
                  <span>&rarr;</span>
                </button>
              </div>
            </>
          )}

          {/* ── AHORCADO ── */}
          {tipo === 'HANGMAN' && currentPuzzle && (
            <>
              <p className="text-sm sm:text-base font-semibold text-text-secondary text-center bg-neutral-disabled/30 px-5 py-3 rounded-2xl">
                Pista: {currentPuzzle.hint}
              </p>

              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {maskChars.map((ch, idx) => (
                  <div
                    key={idx}
                    className="w-9 h-11 sm:w-11 sm:h-14 border-b-2 border-text-primary flex items-center justify-center text-xl sm:text-2xl font-black text-text-primary"
                  >
                    {ch === '_' ? '' : ch}
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center gap-2 w-full">
                {KEYBOARD_ROWS.map((row, rIdx) => (
                  <div key={rIdx} className="flex flex-wrap justify-center gap-1.5">
                    {row.map((letter) => {
                      const used = guessedSet.has(letter);
                      return (
                        <button
                          key={letter}
                          type="button"
                          disabled={used || busy || wordFinished}
                          onClick={() => handleGuess(letter)}
                          className={`w-8 h-10 sm:w-10 sm:h-11 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                            used
                              ? 'bg-neutral-disabled text-text-secondary cursor-not-allowed'
                              : 'bg-neutral-disabled/40 text-text-primary hover:bg-primary hover:text-white'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              {feedback && (
                <p className="text-xs text-danger-account font-medium text-center">{feedback}</p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  disabled={busy || wordFinished}
                  onClick={() => handleHangmanNext(true)}
                  className="text-xs sm:text-sm font-semibold text-text-secondary hover:text-text-primary underline disabled:opacity-40"
                >
                  Omitir palabra
                </button>
                <button
                  type="button"
                  disabled={!wordFinished || busy}
                  onClick={() => handleHangmanNext(false)}
                  className="h-11 px-7 rounded-full bg-text-primary text-white text-xs sm:text-sm font-semibold hover:bg-black disabled:opacity-40 transition-all flex items-center gap-2"
                >
                  <span>{lastWord ? 'Finalizar y calificar' : 'Siguiente palabra'}</span>
                  <span>&rarr;</span>
                </button>
              </div>
            </>
          )}

          {submitError && (
            <p className="text-xs text-danger-account font-medium">{submitError}</p>
          )}

          {/* Pie de navegación del quiz */}
          {tipo === 'QUIZ' && (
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
                onClick={handleQuizContinue}
                className="h-11 px-7 rounded-full bg-text-primary text-white text-xs sm:text-sm font-semibold hover:bg-black disabled:opacity-40 transition-all flex items-center gap-2"
              >
                <span>{currentIdx === questions.length - 1 ? 'Finalizar y calificar' : 'Continuar'}</span>
                <span>&rarr;</span>
              </button>
            </div>
          )}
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
