'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { SystemStateView } from '@/components/education/SystemStateView';
import { ApiClientError, learningService } from '@/lib/api';
import type { LessonDetail } from '@/types/api';
import type { TapiMood } from '@/types/design';

const MOOD_BY_STEP: Record<number, { title: string; mood: TapiMood }> = {
  1: { title: 'Aprende con calma, cada idea importa.', mood: 'explicando' },
  2: { title: 'Analiza cómo impacta en la vida real.', mood: 'pensando' },
  3: { title: '¡Ya casi terminas!', mood: 'saludando' },
};

export default function ContenidoPasoPage() {
  const params = useParams();
  const router = useRouter();

  const leccionId = (params?.leccionId as string) || '';
  const pasoParam = parseInt((params?.paso as string) || '1', 10);

  const [lesson, setLesson] = React.useState<LessonDetail | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [errorState, setErrorState] = React.useState<'none' | 'locked' | 'connection'>('none');

  const loadLesson = React.useCallback(async () => {
    if (!leccionId) return;
    setLoading(true);
    setErrorState('none');
    try {
      const data = await learningService.getLessonDetail(leccionId);
      setLesson(data);
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.isUnauthorized) {
          router.push('/login');
          return;
        }
        if (err.isContentLocked) {
          setErrorState('locked');
          return;
        }
      }
      setErrorState('connection');
    } finally {
      setLoading(false);
    }
  }, [leccionId, router]);

  React.useEffect(() => {
    loadLesson();
  }, [loadLesson]);

  if (loading) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="preparing_activity" />
      </div>
    );
  }

  if (errorState === 'locked') {
    return (
      <div className="w-full py-10">
        <SystemStateView state="locked" />
      </div>
    );
  }

  if (errorState === 'connection' || !lesson) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={loadLesson} />
      </div>
    );
  }

  const sections = [...(lesson.sections || [])].sort((a, b) => a.position - b.position);
  const totalSteps = Math.max(sections.length, 1);
  const currentStep = pasoParam >= 1 && pasoParam <= totalSteps ? pasoParam : 1;
  const activeSection = sections[currentStep - 1];
  const progressPercent = Math.round((currentStep / totalSteps) * 100);
  const tapiMeta = MOOD_BY_STEP[currentStep] || {
    title: '¡Sigue adelante!',
    mood: 'explicando' as TapiMood,
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      router.push(`/lecciones/${leccionId}/contenido/${currentStep + 1}`);
    } else {
      router.push(`/lecciones/${leccionId}/actividad`);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      router.push(`/lecciones/${leccionId}/contenido/${currentStep - 1}`);
    } else {
      router.push(`/lecciones/${leccionId}`);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      {/* 1. BREADCRUMB */}
      <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
        <Link href={`/lecciones/${leccionId}`} className="hover:text-text-primary transition-colors">
          Lecciones
        </Link>
        <span>&gt;</span>
        <span className="text-text-primary font-semibold">
          Contenido {currentStep}/{totalSteps}
        </span>
      </div>

      {/* 2. ENCABEZADO DE LA PARTE */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          LECCIÓN {lesson.position} • {currentStep}/{totalSteps}
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
          {activeSection?.title || lesson.title}
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          {lesson.title}
        </p>
      </div>

      {/* 3. CONTENIDO EN 2 COLUMNAS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-1">
        <div className="lg:col-span-8 bg-surface rounded-3xl border border-border shadow-card p-6 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="p-3 px-4 rounded-2xl bg-soft-green/60 border border-primary/20 flex items-center justify-between gap-4 mb-8">
              <span className="text-xs font-bold text-primary-dark shrink-0">
                Parte {currentStep} de {totalSteps}
              </span>
              <div className="w-full max-w-sm h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {activeSection ? (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-text-primary tracking-tight">
                    {activeSection.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium whitespace-pre-line">
                    {activeSection.body}
                  </p>
                </div>

                {activeSection.bullets && activeSection.bullets.length > 0 && (
                  <ul className="flex flex-col gap-3">
                    {activeSection.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary leading-relaxed font-medium"
                      >
                        <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <p className="text-sm text-text-secondary">
                No hay contenido disponible para esta sección.
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 pt-8 mt-6 border-t border-border">
            <button
              type="button"
              onClick={handlePrev}
              className="text-xs sm:text-sm font-semibold text-text-secondary hover:text-text-primary px-3 py-2 rounded-xl transition-colors"
            >
              &larr; Anterior
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="h-12 px-7 rounded-full bg-text-primary text-white font-semibold text-xs sm:text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{currentStep === totalSteps ? 'Ir a la actividad' : 'Continuar'}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* COLUMNA DERECHA: Consejo de Tapi */}
        <div className="lg:col-span-4 bg-soft-green/60 border border-primary/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center text-center">
          <div className="flex flex-col items-center gap-1.5 w-full">
            <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark">
              Un consejo de Tapi
            </span>
            <h3 className="text-lg sm:text-xl font-black text-text-primary mt-1">
              {tapiMeta.title}
            </h3>
          </div>

          <div className="my-8 relative flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-surface/70 border border-primary/20 flex items-center justify-center shadow-inner">
              <TapiMascotWeb mood={tapiMeta.mood} size={160} animate />
            </div>
          </div>

          <p className="text-xs text-text-secondary/80 font-medium">
            Toca continuar para seguir tu recorrido.
          </p>
        </div>
      </div>
    </div>
  );
}
