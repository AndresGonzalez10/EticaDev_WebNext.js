'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export type GameType = 'quiz' | 'sopa' | 'ahorcado';

export interface ScopeSelectionViewProps {
  gameType: GameType;
  /** Si el usuario tiene lecciones completadas para poder repasar */
  hasCompletedLessons?: boolean;
  /** Cantidad de lecciones completadas */
  completedLessonsCount?: number;
  /** Nivel disponible (por defecto 1 en esta fase) */
  availableLevel?: number;
  /** Callback al seleccionar un ámbito */
  onSelectScope?: (scope: 'general' | number) => void;
}

const GAME_CONFIG: Record<
  GameType,
  {
    title: string;
    gameName: string;
    generalDesc: string;
    playHref: string;
  }
> = {
  quiz: {
    title: 'Repaso de Quiz',
    gameName: 'Quiz',
    generalDesc: 'Combina preguntas de todas tus lecciones completadas.',
    playHref: '/juegos/quiz',
  },
  sopa: {
    title: 'Repaso de Sopa de letras',
    gameName: 'Sopa de letras',
    generalDesc: 'Combina palabras de todas tus lecciones completadas.',
    playHref: '/juegos/sopa',
  },
  ahorcado: {
    title: 'Repaso de Ahorcado',
    gameName: 'Ahorcado',
    generalDesc: 'Mezcla pistas de todas tus lecciones completadas.',
    playHref: '/juegos/ahorcado',
  },
};

export function ScopeSelectionView({
  gameType,
  hasCompletedLessons = true,
  completedLessonsCount = 1,
  availableLevel = 1,
  onSelectScope,
}: ScopeSelectionViewProps) {
  const [showEmptyState, setShowEmptyState] = React.useState(!hasCompletedLessons);
  const config = GAME_CONFIG[gameType] || GAME_CONFIG.quiz;

  // ─────────────────────────────────────────────────────────────
  // VISTA DE ESTADO VACÍO: "Desktop · Estado · Sin lecciones para repaso.png"
  // ─────────────────────────────────────────────────────────────
  if (showEmptyState) {
    return (
      <div className="w-full flex flex-col gap-8 pb-12">
        {/* Toggle para alternar entre estados en modo desarrollo / demo */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setShowEmptyState(false)}
            className="text-xs text-[#258B52] bg-[#ECF8F1] border border-[#35C575]/30 px-3 py-1 rounded-full hover:bg-[#E0F4E8] transition-colors"
          >
            Ver estado con lecciones disponibles
          </button>
        </div>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
          <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
            Juegos
          </Link>
          <span>&gt;</span>
          <span className="text-[#17191B] font-semibold">Estado</span>
        </nav>

        {/* Encabezado */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
            Juegos de Repaso
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
            Primero, una lección
          </h1>
          <p className="text-base text-[#6B7280]">
            Completa una lección para habilitar los juegos de repaso.
          </p>
        </div>

        {/* Contenedor Principal de Estado Vacío */}
        <div className="w-full bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Columna Izquierda: Información y CTA */}
          <div className="flex flex-col items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#ECF8F1] text-[#35C575] flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-[#17191B]">
              Primero, una lección
            </h2>

            <p className="text-sm text-[#6B7280] leading-relaxed max-w-md">
              Los juegos utilizan el contenido de las lecciones que ya completaste.
            </p>

            {/* Contador de lecciones disponibles */}
            <div className="w-full max-w-md bg-[#ECF8F1] border border-[#35C575]/20 rounded-xl p-4 flex items-center gap-3 mt-2">
              <div className="text-[#35C575]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <span className="text-sm font-semibold text-[#258B52]">
                0 lecciones disponibles
              </span>
            </div>

            <Link
              href="/niveles"
              className="mt-4 inline-flex items-center gap-2 bg-[#17191B] text-white text-sm font-medium py-3.5 px-6 rounded-full hover:bg-[#2A2E33] transition-colors"
            >
              Ir a mis lecciones
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          {/* Columna Derecha: Ilustración Tapi */}
          <div className="bg-[#ECF8F1] rounded-2xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[300px]">
            <span className="text-base font-bold text-[#258B52] mb-4">
              ¡Empecemos con una lección!
            </span>

            <div className="relative w-52 h-52 flex items-center justify-center">
              <div className="absolute inset-0 bg-[#C6ECD6]/50 rounded-full scale-95 pointer-events-none" />
              <Image
                src="/tapi/tapi_saludando.png"
                alt="Tapi animándote a tomar una lección"
                width={208}
                height={208}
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
  // VISTA NORMAL DE SELECCIÓN: "Desktop · Selección · [Quiz / Sopa / Ahorcado].png"
  // ─────────────────────────────────────────────────────────────
  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* Toggle demo para inspeccionar estado vacío */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowEmptyState(true)}
          className="text-xs text-[#6B7280] bg-[#F5F6F7] border border-[#E5E7EB] px-3 py-1 rounded-full hover:bg-[#E5E7EB] transition-colors"
        >
          Simular estado sin lecciones
        </button>
      </div>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
          Juegos
        </Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Selección</span>
      </nav>

      {/* Encabezado */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          JUEGOS · SELECCIÓN
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          {config.title}
        </h1>
        <p className="text-base text-[#6B7280]">
          Elige la modalidad según las lecciones que ya has completado.
        </p>
      </div>

      {/* Contenedor de 2 columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* ──────────────────────────────────────────────────────────
            COLUMNA IZQUIERDA: REPASO GENERAL
        ────────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[460px]">
          <div>
            {/* Tarjeta superior: Repaso General con símbolo infinito */}
            <div className="bg-[#ECF8F1] rounded-2xl p-4 sm:p-5 border border-[#35C575]/20 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#35C575] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.6 6.62c-1.44 0-2.8.56-3.77 1.53L12 10.98l-2.83-2.83a5.335 5.335 0 00-7.55 7.55c1.44 1.44 3.36 2.23 5.38 2.23 1.44 0 2.8-.56 3.77-1.53L13.6 13.57l2.83 2.83c.97.97 2.33 1.53 3.77 1.53 2.94 0 5.33-2.39 5.33-5.33s-2.39-5.98-6.93-5.98zm-11.42 8.35c-1.56 0-2.83-1.27-2.83-2.83 0-1.56 1.27-2.83 2.83-2.83 1.05 0 1.99.59 2.45 1.53l.38.77-.38.77c-.46.94-1.4 1.53-2.45 1.53zm11.42 0c-1.05 0-1.99-.59-2.45-1.53l-.38-.77.38-.77c.46-.94 1.4-1.53 2.45-1.53 1.56 0 2.83 1.27 2.83 2.83 0 1.56-1.27 2.83-2.83 2.83z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#17191B]">
                    Repaso general
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4B5563] mt-0.5 leading-snug">
                    {config.generalDesc}
                  </p>
                </div>
              </div>
              <svg className="w-5 h-5 text-[#6B7280] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Mascota Tapi en círculo suave */}
            <div className="flex justify-center items-center my-8">
              <div className="relative w-48 h-48 rounded-full bg-[#ECF8F1] flex items-center justify-center">
                <div className="absolute inset-2 rounded-full bg-[#C6ECD6]/50" />
                <Image
                  src="/tapi/tapi_saludando.png"
                  alt="Tapi saludando"
                  width={192}
                  height={192}
                  className="w-full h-full object-contain relative z-10 select-none drop-shadow-sm"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Botón CTA: Comenzar repaso */}
          <Link
            href={`${config.playHref}?modo=general`}
            onClick={() => onSelectScope && onSelectScope('general')}
            className="w-full bg-[#17191B] text-white text-sm font-semibold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 hover:bg-[#2A2E33] transition-colors shadow-sm"
          >
            Comenzar repaso
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        {/* ──────────────────────────────────────────────────────────
            COLUMNA DERECHA: REPASO POR NIVEL
        ────────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[460px]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              Repaso por nivel
            </span>
            <h2 className="text-xl font-bold text-[#17191B] mt-1 mb-6">
              Selecciona un nivel
            </h2>

            {/* Lista de niveles */}
            <div className="flex flex-col gap-3">
              {/* Nivel 1: Disponible */}
              <div className="bg-[#ECF8F1]/50 border border-[#35C575]/30 rounded-2xl p-4 flex items-center justify-between gap-4 transition-all hover:border-[#35C575]/60">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#C6ECD6] text-[#258B52] font-bold text-sm flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#17191B]">
                      Nivel 1 · Fundamentos éticos
                    </h3>
                    <p className="text-xs text-[#6B7280]">
                      {completedLessonsCount} lección disponible
                    </p>
                  </div>
                </div>

                <Link
                  href={`${config.playHref}?nivel=1`}
                  onClick={() => onSelectScope && onSelectScope(1)}
                  className="bg-[#17191B] text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-[#2A2E33] transition-colors shrink-0"
                >
                  Comenzar
                </Link>
              </div>

              {/* Nivel 2: Bloqueado */}
              <div className="border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between gap-4 bg-white opacity-60">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F5F6F7] text-[#9CA3AF] font-bold text-sm flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#17191B]">
                      Nivel 2
                    </h3>
                    <p className="text-xs text-[#9CA3AF]">
                      Sin contenido disponible
                    </p>
                  </div>
                </div>
                <div className="text-[#9CA3AF] pr-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>

              {/* Nivel 3: Bloqueado */}
              <div className="border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between gap-4 bg-white opacity-60">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F5F6F7] text-[#9CA3AF] font-bold text-sm flex items-center justify-center shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#17191B]">
                      Nivel 3
                    </h3>
                    <p className="text-xs text-[#9CA3AF]">
                      Sin contenido disponible
                    </p>
                  </div>
                </div>
                <div className="text-[#9CA3AF] pr-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>

              {/* Nivel 4: Bloqueado */}
              <div className="border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between gap-4 bg-white opacity-60">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F5F6F7] text-[#9CA3AF] font-bold text-sm flex items-center justify-center shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#17191B]">
                      Nivel 4
                    </h3>
                    <p className="text-xs text-[#9CA3AF]">
                      Sin contenido disponible
                    </p>
                  </div>
                </div>
                <div className="text-[#9CA3AF] pr-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
