'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { ScopeSelectionView } from '@/features/games/ScopeSelectionView';

interface WordPlacement {
  id: string;
  word: string;
  label: string;
  coords: { row: number; col: number }[];
}

const WORDS_DATA: WordPlacement[] = [
  {
    id: 'privacidad',
    word: 'PRIVACIDAD',
    label: 'PRIVACIDAD',
    coords: [
      { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 0, col: 3 }, { row: 0, col: 4 },
      { row: 0, col: 5 }, { row: 0, col: 6 }, { row: 0, col: 7 }, { row: 0, col: 8 }, { row: 0, col: 9 },
    ],
  },
  {
    id: 'respeto',
    word: 'RESPETO',
    label: 'RESPETO',
    coords: [
      { row: 3, col: 0 }, { row: 3, col: 1 }, { row: 3, col: 2 }, { row: 3, col: 3 }, { row: 3, col: 4 },
      { row: 3, col: 5 }, { row: 3, col: 6 },
    ],
  },
  {
    id: 'consentimiento',
    word: 'CONSENTIMIENTO',
    label: 'CONSENTIMIENTO',
    coords: [
      { row: 5, col: 0 }, { row: 5, col: 1 }, { row: 5, col: 2 }, { row: 5, col: 3 }, { row: 5, col: 4 },
      { row: 5, col: 5 }, { row: 5, col: 6 }, { row: 5, col: 7 }, { row: 5, col: 8 }, { row: 5, col: 9 },
    ],
  },
  {
    id: 'seguridad',
    word: 'SEGURIDAD',
    label: 'SEGURIDAD',
    coords: [
      { row: 6, col: 0 }, { row: 6, col: 1 }, { row: 6, col: 2 }, { row: 6, col: 3 }, { row: 6, col: 4 },
      { row: 6, col: 5 }, { row: 6, col: 6 }, { row: 6, col: 7 }, { row: 6, col: 8 },
    ],
  },
  {
    id: 'tecnologia',
    word: 'TECNOLOGIA',
    label: 'TECNOLOGÍA',
    coords: [
      { row: 4, col: 0 }, { row: 4, col: 1 }, { row: 4, col: 2 }, { row: 4, col: 3 }, { row: 4, col: 4 },
      { row: 4, col: 5 }, { row: 4, col: 6 }, { row: 4, col: 7 }, { row: 4, col: 8 }, { row: 4, col: 9 },
    ],
  },
  {
    id: 'datos',
    word: 'DATOS',
    label: 'DATOS',
    coords: [
      { row: 2, col: 1 }, { row: 2, col: 2 }, { row: 2, col: 3 }, { row: 2, col: 4 }, { row: 2, col: 5 },
    ],
  },
];

const INITIAL_GRID = [
  ['P', 'R', 'I', 'V', 'A', 'C', 'I', 'D', 'A', 'D'],
  ['A', 'L', 'G', 'O', 'R', 'I', 'T', 'M', 'O', 'T'],
  ['T', 'D', 'A', 'T', 'O', 'S', 'X', 'Z', 'R', 'F'],
  ['R', 'E', 'S', 'P', 'E', 'T', 'O', 'K', 'N', 'I'],
  ['T', 'E', 'C', 'N', 'O', 'L', 'O', 'G', 'I', 'A'],
  ['C', 'O', 'N', 'S', 'E', 'N', 'T', 'I', 'M', 'I'],
  ['S', 'E', 'G', 'U', 'R', 'I', 'D', 'A', 'D', 'H'],
  ['U', 'S', 'U', 'A', 'R', 'I', 'O', 'S', 'J', 'K'],
];

function SopaGameContent() {
  const searchParams = useSearchParams();
  const modo = searchParams.get('modo');
  const nivel = searchParams.get('nivel');

  // Fallback a selección si no hay ámbito
  const hasScope = Boolean(modo || nivel);

  // Palabras encontradas por defecto (iniciamos con 3 como en el mockup o 0)
  const [foundWords, setFoundWords] = React.useState<string[]>([
    'privacidad',
    'respeto',
    'consentimiento',
  ]);
  const [isFinished, setIsFinished] = React.useState(false);
  const [outcomeOverride, setOutcomeOverride] = React.useState<'approved' | 'reproved' | null>(null);

  if (!hasScope) {
    return <ScopeSelectionView gameType="sopa" />;
  }

  const handleRestart = () => {
    setFoundWords(['privacidad', 'respeto', 'consentimiento']);
    setIsFinished(false);
    setOutcomeOverride(null);
  };

  const handleToggleWord = (wordId: string) => {
    setFoundWords((prev) => {
      const exists = prev.includes(wordId);
      const next = exists ? prev.filter((id) => id !== wordId) : [...prev, wordId];
      if (next.length === WORDS_DATA.length) {
        setTimeout(() => setIsFinished(true), 600);
      }
      return next;
    });
  };

  // Determinar si una celda (r, c) pertenece a alguna palabra encontrada
  const isCellHighlighted = (row: number, col: number) => {
    return WORDS_DATA.some((word) => {
      if (!foundWords.includes(word.id)) return false;
      return word.coords.some((c) => c.row === row && c.col === col);
    });
  };

  const totalWords = WORDS_DATA.length;
  const foundCount = foundWords.length;
  const isApproved = outcomeOverride !== null ? outcomeOverride === 'approved' : foundCount >= 4;

  const scopeLabel = nivel ? `NIVEL ${nivel}` : 'GENERAL';

  // ─────────────────────────────────────────────────────────────
  // PANTALLAS DE RESULTADO (APROBADA / REPROBADA)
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
            Ver estado: {isApproved ? 'Reprobada' : 'Aprobada'}
          </button>
        </div>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
          <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
            Juegos
          </Link>
          <span>&gt;</span>
          <span className="text-[#17191B] font-semibold">Sopa repaso</span>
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
  // PANTALLA DE JUEGO ACTIVO: "Desktop · Repaso · Sopa general.png"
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
          Sopa de letras
        </h1>
        <p className="text-base text-[#6B7280]">
          Encuentra las seis palabras de tus lecciones completadas.
        </p>
      </div>

      {/* Layout de 2 Columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Cuadrícula de la Sopa de Letras */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          {/* Indicador de palabras encontradas y barra de progreso */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#35C575]">
                {foundCount} de {totalWords} palabras
              </span>
              <button
                type="button"
                onClick={() => setIsFinished(true)}
                className="text-xs font-semibold text-[#6B7280] hover:text-[#17191B] transition-colors"
              >
                Completar partida →
              </button>
            </div>
            <div className="w-full h-1.5 bg-[#F0F1F2] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#35C575] rounded-full transition-all duration-300"
                style={{ width: `${(foundCount / totalWords) * 100}%` }}
              />
            </div>
          </div>

          {/* Cuadrícula de Letras Interactiva */}
          <div className="w-full flex justify-center py-4 overflow-x-auto select-none">
            <div className="grid grid-cols-10 gap-1.5 sm:gap-2.5 max-w-full">
              {INITIAL_GRID.map((row, rIdx) =>
                row.map((letter, cIdx) => {
                  const highlighted = isCellHighlighted(rIdx, cIdx);
                  return (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className={`w-7 h-7 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center font-bold text-sm sm:text-base transition-colors duration-150 ${
                        highlighted
                          ? 'bg-[#C6ECD6] text-[#17191B] shadow-xs'
                          : 'bg-white text-[#17191B] hover:bg-[#F5F6F7]'
                      }`}
                    >
                      {letter}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Columna Derecha: Lista de Palabras para Encontrar y Mascota */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white rounded-3xl border border-[#F0F1F2] p-6 shadow-sm flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              Palabras para encontrar
            </span>

            {/* Lista interactiva de palabras */}
            <div className="flex flex-col gap-2">
              {WORDS_DATA.map((word) => {
                const isFound = foundWords.includes(word.id);
                return (
                  <button
                    key={word.id}
                    type="button"
                    onClick={() => handleToggleWord(word.id)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-all duration-150 cursor-pointer ${
                      isFound
                        ? 'bg-white border-[#C6ECD6] text-[#258B52] shadow-xs'
                        : 'bg-[#F9FAF9] border-transparent text-[#6B7280] hover:bg-[#F0F1F2]'
                    }`}
                  >
                    {isFound ? (
                      <svg className="w-4 h-4 text-[#35C575] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4 text-[#9CA3AF] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    )}
                    <span className={`text-xs font-bold tracking-wide ${isFound ? 'line-through text-[#258B52]' : 'text-[#4B5563]'}`}>
                      {word.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Consejo de Tapi y Mascota en Círculo */}
          <div className="flex flex-col items-center text-center gap-3">
            <p className="text-xs text-[#6B7280]">
              Tapi te recuerda: fíjate en todas las direcciones.
            </p>
            <div className="relative w-44 h-44 rounded-full bg-[#ECF8F1] flex items-center justify-center">
              <div className="absolute inset-2 rounded-full bg-[#C6ECD6]/50" />
              <Image
                src="/tapi/tapi_saludando.png"
                alt="Tapi ayudándote en la sopa de letras"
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

export default function SopaRepasoPage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-[#6B7280]">Cargando Sopa de Letras...</div>}>
      <SopaGameContent />
    </React.Suspense>
  );
}
