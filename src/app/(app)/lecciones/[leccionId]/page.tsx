'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { SystemStateView } from '@/components/education/SystemStateView';
import { ApiClientError, learningService } from '@/lib/api';
import type { LessonDetail } from '@/types/api';

export default function LeccionIntroPage() {
  const params = useParams();
  const router = useRouter();
  const leccionId = (params?.leccionId as string) || '';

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

  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      {/* 1. BREADCRUMB */}
      <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
        <Link href={`/niveles/${lesson.levelId}`} className="hover:text-text-primary transition-colors">
          Lecciones
        </Link>
        <span>&gt;</span>
        <span className="text-text-primary font-semibold">Introducción</span>
      </div>

      {/* 2. ENCABEZADO DE LA LECCIÓN */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          Lección {lesson.position} • Versión {lesson.version?.number ?? 1}
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
          {lesson.title}
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          Aprende paso a paso, con actividades que refuerzan tu comprensión.
        </p>
      </div>

      {/* 3. TARJETA PRINCIPAL DE INTRODUCCIÓN */}
      <div className="w-full rounded-3xl bg-surface border border-border shadow-card p-7 sm:p-10 lg:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 mt-2">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-soft-green/50 rounded-full blur-2xl pointer-events-none -mr-20 -mb-20" />

        <div className="flex flex-col items-start gap-5 max-w-lg z-10">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
              En esta actividad
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-text-primary mt-1.5 leading-snug">
              {lesson.title}
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
              Revisa las {lesson.sections?.length || 3} secciones teóricas y responde la actividad final para consolidar tu aprendizaje.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 my-2">
            <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-text-primary">
              <div className="w-8 h-8 rounded-full bg-soft-green text-primary flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span>{lesson.estimatedMinutes} min aprox.</span>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-text-primary">
              <div className="w-8 h-8 rounded-full bg-soft-green text-primary flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <span>Contenido guiado</span>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-text-primary">
              <div className="w-8 h-8 rounded-full bg-soft-green text-primary flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <span>+100 XP primera vez</span>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-text-primary">
              <div className="w-8 h-8 rounded-full bg-soft-green text-primary flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 fill-current text-primary" viewBox="0 0 24 24">
                  <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                </svg>
              </div>
              <span>-1 energía solo si no apruebas</span>
            </div>
          </div>

          <Link
            href={`/lecciones/${lesson.id}/contenido/1`}
            className="h-12 px-8 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-sm mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>Empezar lección</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        <div className="relative flex flex-col items-center lg:items-end justify-center z-10 shrink-0">
          <div className="bg-soft-green border border-primary/20 text-primary-dark font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-xs mb-3 relative max-w-[200px] text-center">
            Vamos a comenzar con lo básico
            <div className="w-3 h-3 bg-soft-green border-b border-r border-primary/20 rotate-45 absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
          </div>

          <TapiMascotWeb mood="saludando" size={220} priority animate />
        </div>
      </div>
    </div>
  );
}
