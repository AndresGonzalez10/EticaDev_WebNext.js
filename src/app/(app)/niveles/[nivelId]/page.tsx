'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { Card } from '@/components/ui/Card';
import { SystemStateView } from '@/components/education/SystemStateView';
import { ApiClientError, learningService } from '@/lib/api';
import type { LevelDetail } from '@/types/api';

export default function NivelDetailPage() {
  const params = useParams();
  const router = useRouter();
  const nivelId = (params?.nivelId as string) || '';

  const [detail, setDetail] = React.useState<LevelDetail | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [errorState, setErrorState] = React.useState<'none' | 'locked' | 'connection'>('none');

  const loadLevel = React.useCallback(async () => {
    if (!nivelId) return;
    setLoading(true);
    setErrorState('none');
    try {
      const data = await learningService.getLevelDetail(nivelId);
      setDetail(data);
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
  }, [nivelId, router]);

  React.useEffect(() => {
    loadLevel();
  }, [loadLevel]);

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

  if (errorState === 'connection' || !detail) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={loadLevel} />
      </div>
    );
  }

  const { level, lessons, challenge } = detail;
  const activeLesson =
    lessons.find((l) => l.status !== 'COMPLETED' && l.status !== 'LOCKED') ||
    lessons.find((l) => l.status === 'COMPLETED') ||
    lessons[0];

  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* 1. BREADCRUMB & ETIQUETA SUPERIOR */}
      <div className="flex flex-col gap-1 -mb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
          <Link href="/niveles" className="hover:text-text-primary transition-colors">
            Lecciones
          </Link>
          <span>&gt;</span>
          <span className="text-text-primary font-semibold">
            Nivel {level.order} • {level.title}
          </span>
        </div>
        <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark mt-2">
          Tu ruta de aprendizaje
        </span>
      </div>

      {/* 2. BANNER PRINCIPAL DEL NIVEL */}
      <div className="w-full rounded-3xl bg-soft-green border border-primary/20 p-6 sm:p-9 relative overflow-hidden flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-surface border border-border shadow-xs flex items-center justify-center text-primary shrink-0">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
                Nivel {level.order} • {level.title}
              </h1>
              <p className="text-xs sm:text-sm text-text-secondary font-medium mt-1">
                {level.description}
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex px-4 py-1.5 rounded-full bg-surface text-primary-dark text-xs font-bold border border-border shadow-xs shrink-0">
            {level.completedLessons} de {level.totalLessons} lecciones
          </span>
        </div>

        <div className="flex flex-col gap-1.5 mt-2">
          <div className="w-full h-2.5 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${level.completionPercent}%` }}
            />
          </div>
          <span className="text-xs font-bold text-primary-dark">
            {level.completionPercent}% completado
          </span>
        </div>
      </div>

      {/* 3. SECCIÓN EN DOS COLUMNAS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* COLUMNA IZQUIERDA: Lista de Lecciones */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-black text-text-primary tracking-tight">
              Lecciones del nivel
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary font-medium">
              Avanza a tu ritmo y completa cada tema.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {lessons.map((lesson) => {
              const isCompleted = lesson.status === 'COMPLETED';
              const isLocked = lesson.status === 'LOCKED';
              const isCurrent = !isCompleted && !isLocked;
              const orderNumber = String(lesson.position).padStart(2, '0');

              return (
                <div
                  key={lesson.id}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                    isCurrent
                      ? 'bg-soft-green/60 border-primary/50 shadow-sm'
                      : isCompleted
                      ? 'bg-surface border-border shadow-xs'
                      : 'bg-surface border-border/80 opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl font-black text-sm flex items-center justify-center shrink-0 ${
                        isCurrent
                          ? 'bg-primary-soft text-primary-dark border border-primary/30'
                          : isCompleted
                          ? 'bg-soft-green text-primary'
                          : 'bg-neutral-disabled/70 text-text-secondary/60'
                      }`}
                    >
                      {orderNumber}
                    </div>

                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-text-primary leading-snug">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-text-secondary mt-0.5">
                        {lesson.estimatedMinutes} min · +{lesson.firstPassXp} XP primera aprobación
                      </p>
                    </div>
                  </div>

                  {isCurrent ? (
                    <Link
                      href={`/lecciones/${lesson.id}`}
                      className="h-10 px-5 rounded-full bg-text-primary text-white text-xs font-semibold hover:bg-black active:scale-[0.98] transition-all flex items-center gap-1.5 shrink-0 shadow-sm"
                    >
                      <span>Continuar</span>
                      <span>&gt;</span>
                    </Link>
                  ) : isCompleted ? (
                    <Link
                      href={`/lecciones/${lesson.id}`}
                      className="w-8 h-8 rounded-full bg-soft-green text-primary flex items-center justify-center shrink-0 hover:bg-primary-soft transition-colors"
                      title="Repasar lección"
                    >
                      ✓
                    </Link>
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-neutral-disabled/50 text-text-secondary/40 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Fila Especial: Desafío Final del Nivel */}
            <div className="p-4 sm:p-5 rounded-2xl border border-primary/20 bg-soft-green/30 flex items-center justify-between gap-4 mt-1">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-primary-soft text-primary-dark font-black flex items-center justify-center shrink-0 border border-primary/20">
                  <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-text-primary">
                    Desafío final del nivel
                  </h3>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {challenge.completed
                      ? 'Desafío completado.'
                      : challenge.available
                        ? `Disponible: ${challenge.totalQuestions} reactivos (+${challenge.firstPassXp} XP).`
                        : 'Se desbloquea al completar las cuatro lecciones.'}
                  </p>
                </div>
              </div>

              {challenge.available ? (
                <Link
                  href={`/desafios/${level.id}`}
                  className="h-10 px-4 rounded-full bg-surface border border-primary/30 text-primary-dark text-xs font-bold hover:bg-soft-green transition-all flex items-center gap-1.5 shrink-0 shadow-2xs"
                >
                  <span>{challenge.completed ? 'Reintentar' : 'Ver desafío'}</span>
                  <span>&gt;</span>
                </Link>
              ) : (
                <span className="h-10 px-4 rounded-full bg-neutral-disabled/60 text-text-secondary/60 text-xs font-semibold flex items-center shrink-0">
                  Bloqueado
                </span>
              )}
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: Tu siguiente lección */}
        {activeLesson && (
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div>
              <h2 className="text-xl font-black text-text-primary tracking-tight">
                Tu siguiente lección
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary font-medium">
                Todo comienza con una buena decisión.
              </p>
            </div>

            <Card className="p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-soft-green text-primary-dark text-xs font-bold border border-primary/20 w-fit inline-block">
                  Lección {activeLesson.position}
                </span>

                <h3 className="text-xl sm:text-2xl font-black text-text-primary mt-3 leading-snug">
                  {activeLesson.title}
                </h3>

                <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
                  Aprende los fundamentos clave de este tema y pon a prueba tu criterio al finalizar.
                </p>

                <div className="p-3 rounded-xl bg-soft-green/40 border border-primary/20 mt-4 flex items-center justify-around text-xs font-semibold text-text-primary">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {activeLesson.estimatedMinutes} min
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Quiz final
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-primary fill-current" viewBox="0 0 24 24">
                      <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                    </svg>
                    +{activeLesson.firstPassXp} XP
                  </span>
                </div>

                <div className="flex items-center gap-3 mt-5 pt-3">
                  <div className="flex-1 p-3 rounded-2xl bg-soft-green border border-primary/20 text-xs font-bold text-primary-dark leading-tight">
                    Aprender ética es crear con conciencia.
                  </div>
                  <div className="shrink-0 -mb-2">
                    <TapiMascotWeb mood="saludando" size={100} />
                  </div>
                </div>
              </div>

              <Link
                href={`/lecciones/${activeLesson.id}`}
                className="w-full h-12 mt-6 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Continuar con la lección</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
