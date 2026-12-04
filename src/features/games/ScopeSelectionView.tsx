'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { SystemStateView } from '@/components/education/SystemStateView';
import { ApiClientError, gamesService, learningService } from '@/lib/api';
import type { GameOptions, LevelSummary } from '@/types/api';

export type GameType = 'quiz' | 'sopa' | 'ahorcado';

export interface ScopeSelectionViewProps {
  gameType: GameType;
  onSelectScope?: (scope: 'general' | string) => void;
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
  onSelectScope,
}: ScopeSelectionViewProps) {
  const router = useRouter();
  const config = GAME_CONFIG[gameType] || GAME_CONFIG.quiz;

  const [options, setOptions] = React.useState<GameOptions | null>(null);
  const [levels, setLevels] = React.useState<LevelSummary[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [errorState, setErrorState] = React.useState(false);

  const loadOptions = React.useCallback(async () => {
    setLoading(true);
    setErrorState(false);
    try {
      const [opts, lvls] = await Promise.all([
        gamesService.getOptions(),
        learningService.getLevels(),
      ]);
      setOptions(opts);
      setLevels(lvls.items || []);
    } catch (err) {
      if (err instanceof ApiClientError && err.isUnauthorized) {
        router.push('/login');
        return;
      }
      setErrorState(true);
    } finally {
      setLoading(false);
    }
  }, [router]);

  React.useEffect(() => {
    loadOptions();
  }, [loadOptions]);

  if (loading) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="preparing_activity" />
      </div>
    );
  }

  if (errorState || !options) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={loadOptions} />
      </div>
    );
  }

  const availableIds = new Set(options.availableLevelIds || []);
  const hasAnyContent = options.generalAvailable || availableIds.size > 0;

  if (!hasAnyContent) {
    return (
      <div className="w-full flex flex-col gap-8 pb-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
          <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
            Juegos
          </Link>
          <span>&gt;</span>
          <span className="text-[#17191B] font-semibold">Estado</span>
        </nav>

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

        <div className="w-full bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ECF8F1] text-[#258B52]">
              Sin lecciones completadas aún
            </span>
            <h2 className="text-2xl font-bold text-[#17191B]">
              Aún no hay contenido para repasar
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Los minijuegos se generan a partir de las lecciones que ya aprobaste. Completa tu primera lección para desbloquearlos.
            </p>
            <Link
              href="/niveles"
              className="mt-2 bg-[#17191B] text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#2A2E33] transition-colors"
            >
              Ir a mis lecciones &rarr;
            </Link>
          </div>
          <div className="flex justify-center">
            <Image
              src="/tapi/tapi_bloqueado.png"
              alt="Tapi esperando tu primera lección"
              width={220}
              height={220}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
          Juegos
        </Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">{config.gameName}</span>
      </nav>

      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          Juegos de Repaso · +{options.firstWinXp} XP primera victoria
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          {config.title}
        </h1>
        <p className="text-base text-[#6B7280]">
          Elige la modalidad según las lecciones que ya has completado.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* COLUMNA IZQUIERDA: REPASO GENERAL */}
        <div className="bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[460px]">
          <div>
            <div className="bg-[#ECF8F1] rounded-2xl p-4 sm:p-5 border border-[#35C575]/20 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#35C575] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.6 6.62c-1.44 0-2.8.56-3.77 1.53L12 10.98l-2.83-2.83a5.335 5.335 0 00-7.55 7.55c1.44 1.44 3.36 2.23 5.38 2.23 1.44 0 2.8-.56 3.77-1.53L13.6 13.57l2.83 2.83c.97.97 2.33 1.53 3.77 1.53 2.94 0 5.33-2.39 5.33-5.33s-2.39-5.98-6.93-5.98zm-11.42 8.35c-1.56 0-2.83-1.27-2.83-2.83 0-1.56 1.27-2.83 2.83-2.83 1.05 0 1.99.59 2.45 1.53l.38.77-.38.77c-.46.94-1.4 1.53-2.45 1.53zm11.42 0c-1.05 0-1.99-.59-2.45-1.53l-.38-.77.38-.77c.46-.94 1.4-1.53 2.45-1.53 1.56 0 2.83 1.27 2.83 2.83 0 1.56-1.27 2.83-2.83 2.83z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#17191B]">Repaso general</h2>
                  <p className="text-xs sm:text-sm text-[#4B5563] mt-0.5 leading-snug">
                    {config.generalDesc}
                  </p>
                </div>
              </div>
            </div>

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

          {options.generalAvailable ? (
            <Link
              href={`${config.playHref}?modo=GENERAL`}
              onClick={() => onSelectScope?.('general')}
              className="w-full bg-[#17191B] text-white text-sm font-semibold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 hover:bg-[#2A2E33] transition-colors shadow-sm"
            >
              Comenzar repaso
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          ) : (
            <div className="w-full bg-[#F5F6F7] text-[#9CA3AF] text-sm font-semibold py-3.5 px-6 rounded-full text-center">
              Repaso general no disponible aún
            </div>
          )}
        </div>

        {/* COLUMNA DERECHA: REPASO POR NIVEL */}
        <div className="bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[460px]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              Repaso por nivel
            </span>
            <h2 className="text-xl font-bold text-[#17191B] mt-1 mb-6">
              Selecciona un nivel
            </h2>

            <div className="flex flex-col gap-3">
              {levels.map((lvl) => {
                const isAvailable = availableIds.has(lvl.id);
                return isAvailable ? (
                  <div
                    key={lvl.id}
                    className="bg-[#ECF8F1]/50 border border-[#35C575]/30 rounded-2xl p-4 flex items-center justify-between gap-4 transition-all hover:border-[#35C575]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-[#C6ECD6] text-[#258B52] font-bold text-sm flex items-center justify-center shrink-0">
                        {lvl.order}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#17191B]">
                          Nivel {lvl.order} · {lvl.title}
                        </h3>
                        <p className="text-xs text-[#6B7280]">
                          {lvl.completedLessons} lecciones completadas
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`${config.playHref}?modo=LEVEL&nivel=${lvl.id}`}
                      onClick={() => onSelectScope?.(lvl.id)}
                      className="bg-[#17191B] text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-[#2A2E33] transition-colors shrink-0"
                    >
                      Comenzar
                    </Link>
                  </div>
                ) : (
                  <div
                    key={lvl.id}
                    className="border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between gap-4 bg-white opacity-60"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-[#F5F6F7] text-[#9CA3AF] font-bold text-sm flex items-center justify-center shrink-0">
                        {lvl.order}
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-[#17191B]">
                          Nivel {lvl.order} · {lvl.title}
                        </h3>
                        <p className="text-xs text-[#9CA3AF]">
                          Completa al menos una lección de este nivel
                        </p>
                      </div>
                    </div>
                    <div className="text-[#9CA3AF] pr-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
