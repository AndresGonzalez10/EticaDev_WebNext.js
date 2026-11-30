'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { ScopeSelectionView } from '@/features/games/ScopeSelectionView';

interface WordItem {
  word: string;
  hint: string;
}

const HANGMAN_WORDS: WordItem[] = [
  {
    word: 'PRIVACIDAD',
    hint: 'Pista: concepto que protege los datos personales.',
  },
  {
    word: 'RESPETO',
    hint: 'Pista: valor fundamental en la convivencia y el trabajo en equipo de software.',
  },
  {
    word: 'SEGURIDAD',
    hint: 'Pista: protección de los sistemas y la información contra accesos no autorizados.',
  },
  {
    word: 'CONSENTIMIENTO',
    hint: 'Pista: manifestación de voluntad libre, específica e informada.',
  },
  {
    word: 'TRANSPARENCIA',
    hint: 'Pista: claridad y explicabilidad sobre cómo operan los algoritmos.',
  },
];

const KEYBOARD_ROWS = [
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
  ['J', 'K', 'L', 'M', 'N', 'Ñ', 'O', 'P', 'Q'],
  ['R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
];

const MAX_ATTEMPTS = 6;

function AhorcadoGameContent() {
  const searchParams = useSearchParams();
  const modo = searchParams.get('modo');
  const nivel = searchParams.get('nivel');

  // Fallback a selección si no hay ámbito
  const hasScope = Boolean(modo || nivel);

  const [currentWordIdx, setCurrentWordIdx] = React.useState(0);
  const [guessedLetters, setGuessedLetters] = React.useState<string[]>(['P', 'R', 'V', 'A', 'C', 'D']);
  const [solvedWordsCount, setSolvedWordsCount] = React.useState(0);
  const [isFinished, setIsFinished] = React.useState(false);
  const [outcomeOverride, setOutcomeOverride] = React.useState<'approved' | 'reproved' | null>(null);

  if (!hasScope) {
    return <ScopeSelectionView gameType="ahorcado" />;
  }

  const currentItem = HANGMAN_WORDS[currentWordIdx];
  const targetWord = currentItem.word;

  // Letras fallidas
  const wrongLetters = guessedLetters.filter((l) => !targetWord.includes(l));
  const remainingAttempts = Math.max(0, MAX_ATTEMPTS - wrongLetters.length);

  // Verificar si la palabra actual está resuelta
  const isWordSolved = targetWord.split('').every((letter) => guessedLetters.includes(letter));

  const handleGuess = (letter: string) => {
    if (guessedLetters.includes(letter) || remainingAttempts <= 0 || isWordSolved) return;

    const nextGuessed = [...guessedLetters, letter];
    setGuessedLetters(nextGuessed);

    const willBeSolved = targetWord.split('').every((l) => nextGuessed.includes(l));
    if (willBeSolved) {
      setSolvedWordsCount((prev) => prev + 1);
    }
  };

  const handleNextWord = () => {
    if (currentWordIdx < HANGMAN_WORDS.length - 1) {
      setCurrentWordIdx((prev) => prev + 1);
      setGuessedLetters([]);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentWordIdx(0);
    setGuessedLetters(['P', 'R', 'V', 'A', 'C', 'D']);
    setSolvedWordsCount(0);
    setIsFinished(false);
    setOutcomeOverride(null);
  };

  const isApproved = outcomeOverride !== null ? outcomeOverride === 'approved' : solvedWordsCount >= 3;
  const scopeLabel = nivel ? `NIVEL ${nivel}` : 'GENERAL';

  // ─────────────────────────────────────────────────────────────
  // PANTALLAS DE RESULTADO (APROBADO / REPROBADO)
  // ─────────────────────────────────────────────────────────────
  if (isFinished) {
    return (
      <div className="w-full flex flex-col gap-8 pb-12">
        {/* Toggle demo para verificar ambas pantallas del diseño */}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setOutcomeOverride(isApproved ? 'reproved' : 'approved')}
            className="text-xs text-[#258B52] bg-[#ECF8F1] border border-[#35C575]/30 px-3 py-1 rounded-full hover:bg-[#E0F4E8] transition-colors"
          >
            Ver estado: {isApproved ? 'Reprobado' : 'Aprobado'}
          </button>
        </div>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
          <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
            Juegos
          </Link>
          <span>&gt;</span>
          <span className="text-[#17191B] font-semibold">Ahorcado repaso</span>
        </nav>

        {/* Encabezado Principal */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
            Juegos de Repaso
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
            {isApproved ? '¡Un gran paso en tu aprendizaje!' : 'Un intento más, una oportunidad más'}
          </h1>
          <p className="text-base text-[#6B7280]">
            {isApproved
              ? 'Tus conocimientos siguen creciendo con cada actividad.'
              : 'Revisa lo que aprendiste y vuelve a intentarlo.'}
          </p>
        </div>

        {/* Contenedor del Resultado */}
        <div className="w-full bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Columna Izquierda: Información del Desempeño */}
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            {/* Badge de Estado */}
            {isApproved ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#ECF8F1] text-[#258B52] border border-[#35C575]/20">
                <svg className="w-3.5 h-3.5 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                ¡Completado!
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F2] text-[#A84E4E] border border-[#A84E4E]/20">
                <svg className="w-3.5 h-3.5 text-[#A84E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Sin aprobar
              </span>
            )}

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17191B]">
              {isApproved ? '¡Repaso completado!' : '¡Casi lo logras!'}
            </h2>

            <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed max-w-lg">
              {isApproved
                ? '¡Buen repaso! Al superar esta modalidad por primera vez, recibes +20 XP.'
                : 'Esta partida no alcanzó el objetivo. Puedes practicar otra vez sin gastar energía.'}
            </p>

            {/* Badges de Métricas */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-lg mt-2">
              {/* Badge 1: Resultado */}
              <div
                className={`p-4 rounded-2xl flex flex-col gap-1 border ${
                  isApproved
                    ? 'bg-[#ECF8F1]/60 border-[#35C575]/20'
                    : 'bg-[#FDF2F2]/60 border-[#A84E4E]/20'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {isApproved ? (
                    <svg className="w-4 h-4 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-[#A84E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                  <span className={`text-xs font-bold ${isApproved ? 'text-[#258B52]' : 'text-[#A84E4E]'}`}>
                    {isApproved ? 'Aprobado' : 'Sin aprobar'}
                  </span>
                </div>
                <span className="text-[11px] text-[#6B7280]">Resultado</span>
              </div>

              {/* Badge 2: XP */}
              <div className="p-4 rounded-2xl bg-[#ECF8F1]/60 border border-[#35C575]/20 flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  <span className="text-xs font-bold text-[#17191B]">
                    {isApproved ? '+20 XP' : '0 XP'}
                  </span>
                </div>
                <span className="text-[11px] text-[#6B7280]">Primera vez</span>
              </div>

              {/* Badge 3: Consumo de energía */}
              <div className="p-4 rounded-2xl bg-[#ECF8F1]/60 border border-[#35C575]/20 flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#35C575]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs font-bold text-[#17191B]">0 energía</span>
                </div>
                <span className="text-[11px] text-[#6B7280]">Consumo</span>
              </div>
            </div>

            <p className="text-xs text-[#6B7280] mt-2">
              {isApproved ? 'El siguiente aprendizaje te espera.' : 'Puedes lograrlo a tu ritmo.'}
            </p>

            {/* CTA Botones */}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 bg-[#17191B] text-white text-sm font-semibold py-3.5 px-7 rounded-full hover:bg-[#2A2E33] transition-colors shadow-sm cursor-pointer"
              >
                {isApproved ? 'Jugar otra vez' : 'Volver a intentar'}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <Link
                href="/juegos"
                className="inline-flex items-center gap-2 bg-white text-[#17191B] border border-[#F0F1F2] text-sm font-semibold py-3.5 px-6 rounded-full hover:bg-[#F5F6F7] transition-colors shadow-2xs"
              >
                Volver al menú de juegos
              </Link>
            </div>
          </div>

          {/* Columna Derecha: Tapi Celebrando o Animando con Bocadillo */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative min-h-[340px]">
            <div className="w-full text-center lg:text-left mb-2">
              <h3 className="text-lg font-bold text-[#258B52]">
                {isApproved ? '¡Qué bien lo hiciste!' : '¡No te rindas!'}
              </h3>
              <p className="text-xs text-[#6B7280] mt-0.5">
                {isApproved ? 'Tapi celebra tus avances contigo.' : 'Cada intento te ayuda a aprender.'}
              </p>
            </div>

            {/* Bocadillo de diálogo de Tapi */}
            <div className="relative self-end mr-4 mb-2 z-20">
              <div className="bg-[#ECF8F1] border border-[#35C575]/30 text-[#17191B] font-bold text-xs py-2 px-3.5 rounded-2xl shadow-sm">
                {isApproved ? (
                  <>
                    ¡Excelente! <br />
                    <span className="font-normal text-[#258B52]">Sigue repasando.</span>
                  </>
                ) : (
                  <>¡Vamos otra vez!</>
                )}
              </div>
              <div className="w-3 h-3 bg-[#ECF8F1] border-r border-b border-[#35C575]/30 transform rotate-45 absolute -bottom-1.5 right-6" />
            </div>

            {/* Ilustración de Tapi */}
            <div className="relative w-56 h-56 flex items-center justify-center">
              <div className="absolute inset-0 bg-[#ECF8F1] rounded-full scale-95 pointer-events-none" />
              <Image
                src={isApproved ? '/tapi/tapi_logro.png' : '/tapi/tapi_saludando.png'}
                alt="Tapi animándote"
                width={224}
                height={224}
                className="w-full h-full object-contain relative z-10 select-none drop-shadow-sm"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // PANTALLA DE JUEGO ACTIVO: "Desktop · Repaso · Ahorcado general.png"
  // ─────────────────────────────────────────────────────────────
  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
          Juegos
        </Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Repaso</span>
      </nav>

      {/* Encabezado Principal */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          JUEGO DE REPASO · {scopeLabel}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Ahorcado
        </h1>
        <p className="text-base text-[#6B7280]">
          Adivina conceptos de lecciones que completaste.
        </p>
      </div>

      {/* Layout de 2 Columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Tarjeta Principal del Ahorcado */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[480px]">
          <div>
            {/* Cabecera de la Palabra y Pista */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#17191B]">
                  Palabra {currentWordIdx + 1} de {HANGMAN_WORDS.length}
                </h2>
                <p className="text-sm text-[#6B7280] mt-1">
                  {currentItem.hint}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFinished(true)}
                className="text-xs font-semibold text-[#6B7280] hover:text-[#17191B] transition-colors"
              >
                Finalizar partida →
              </button>
            </div>

            {/* Casillas de Letras de la Palabra */}
            <div className="bg-[#F5F6F7] rounded-2xl p-4 sm:p-6 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 my-8">
              {targetWord.split('').map((letter, idx) => {
                const isRevealed = guessedLetters.includes(letter);
                return (
                  <div
                    key={`${currentWordIdx}-${idx}`}
                    className={`w-9 h-11 sm:w-11 sm:h-13 rounded-xl flex items-center justify-center font-extrabold text-base sm:text-lg transition-all ${
                      isRevealed
                        ? 'bg-[#E9EAEC] text-[#17191B]'
                        : 'bg-white border-2 border-[#35C575] text-transparent'
                    }`}
                  >
                    {isRevealed ? letter : ''}
                  </div>
                );
              })}
            </div>

            {/* Teclado en Pantalla */}
            <div className="flex flex-col items-center gap-2 max-w-lg mx-auto">
              {KEYBOARD_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-1.5 sm:gap-2 justify-center">
                  {row.map((key) => {
                    const isGuessed = guessedLetters.includes(key);
                    const isHit = isGuessed && targetWord.includes(key);
                    const isMiss = isGuessed && !targetWord.includes(key);

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleGuess(key)}
                        disabled={isGuessed || remainingAttempts <= 0 || isWordSolved}
                        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center transition-all ${
                          isHit
                            ? 'bg-[#35C575] text-white shadow-xs'
                            : isMiss
                            ? 'border-2 border-[#35C575] bg-white text-[#17191B]'
                            : 'bg-[#E9EAEC] text-[#17191B] hover:bg-[#DDE0E3] cursor-pointer'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Botón Siguiente Palabra (visible cuando se adivina o agotan intentos) */}
          {(isWordSolved || remainingAttempts === 0) && (
            <div className="mt-8 pt-4 border-t border-[#F5F6F7] flex justify-end">
              <button
                type="button"
                onClick={handleNextWord}
                className="bg-[#17191B] text-white text-xs font-semibold py-3 px-6 rounded-full hover:bg-[#2A2E33] transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                {currentWordIdx < HANGMAN_WORDS.length - 1 ? 'Siguiente palabra' : 'Ver resultado final'}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Columna Derecha: Tarjeta de Progreso y Tapi */}
        <div className="lg:col-span-4 bg-[#ECF8F1] rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[480px] border border-[#D5EFE0]/60">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              Tu progreso
            </span>

            {/* Caja de Intentos Restantes */}
            <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 mt-3 border border-[#F0F1F2]">
              <svg className="w-5 h-5 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm font-bold text-[#17191B]">
                {remainingAttempts} de {MAX_ATTEMPTS} intentos
              </span>
            </div>

            <p className="text-xs text-[#6B7280] mt-4">
              En los juegos de repaso no pierdes energía.
            </p>
          </div>

          {/* Tapi en círculo suave */}
          <div className="flex justify-center items-center mt-6">
            <div className="relative w-44 h-44 rounded-full bg-[#C6ECD6]/50 flex items-center justify-center">
              <Image
                src="/tapi/tapi_saludando.png"
                alt="Tapi animándote en el juego de ahorcado"
                width={176}
                height={176}
                className="w-full h-full object-contain relative z-10 select-none drop-shadow-sm"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AhorcadoRepasoPage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-[#6B7280]">Cargando Ahorcado...</div>}>
      <AhorcadoGameContent />
    </React.Suspense>
  );
}
