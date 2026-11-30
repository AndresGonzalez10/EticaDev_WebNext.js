'use client';

import * as React from 'react';
import Link from 'next/link';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';

export interface AssessmentResultViewProps {
  isPassed: boolean;
  score?: number;
  totalQuestions?: number;
  earnedXp?: number;
  consumedEnergy?: number;
  nextLessonId?: number | string;
  onRetry?: () => void;
}

/**
 * Componente oficial de Resultado de Evaluación (Aprobado / Reprobado).
 * Diseñado conforme a Desktop · Quiz de lección · Aprobado.png y Reprobado.png.
 */
export const AssessmentResultView: React.FC<AssessmentResultViewProps> = ({
  isPassed,
  score = isPassed ? 4 : 3,
  totalQuestions = 5,
  earnedXp = isPassed ? 100 : 0,
  consumedEnergy = isPassed ? 0 : 1,
  nextLessonId = 2,
  onRetry,
}) => {
  return (
    <div className="w-full flex flex-col gap-6 pb-12 animate-in fade-in duration-300">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB
      ───────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
        <Link href="/niveles/1" className="hover:text-text-primary transition-colors">
          Lecciones
        </Link>
        <span>&gt;</span>
        <span className="text-text-primary font-semibold">Quiz de lección</span>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. ENCABEZADO
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          Actividad de lección
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
          {isPassed ? '¡Un gran paso en tu aprendizaje!' : 'Un intento más, una oportunidad más'}
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          {isPassed
            ? 'Tus conocimientos siguen creciendo con cada actividad.'
            : 'Revisa lo que aprendiste y vuelve a intentarlo.'}
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. TARJETA PRINCIPAL DE RESULTADO (Figma)
      ───────────────────────────────────────────────────────────── */}
      <div className="w-full rounded-3xl bg-surface border border-border shadow-card p-6 sm:p-10 lg:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 mt-2">
        {/* Fondo decorativo */}
        <div
          className={`absolute right-0 bottom-0 w-96 h-96 rounded-full blur-2xl pointer-events-none -mr-20 -mb-20 ${
            isPassed ? 'bg-soft-green/50' : 'bg-red-50/60'
          }`}
        />

        {/* Lado izquierdo: Datos y estadísticas */}
        <div className="flex flex-col items-start gap-6 max-w-lg z-10 w-full">
          <div>
            {/* Badge de estado superior */}
            {isPassed ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-soft-green text-primary-dark text-xs font-bold border border-primary/20">
                <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                ¡Completado!
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 text-danger-account text-xs font-bold border border-red-200">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Sin aprobar
              </span>
            )}

            <h2 className="text-2xl sm:text-3xl font-black text-text-primary mt-3 leading-snug">
              {isPassed ? '¡Actividad completada!' : '¡Casi lo logras!'}
            </h2>

            <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
              {isPassed
                ? 'Completaste la actividad. La primera aprobación otorga +100 XP y desbloquea la siguiente lección.'
                : 'Necesitas al menos cuatro de cinco respuestas o palabras correctas para aprobar. Se descontó una energía.'}
            </p>
          </div>

          {/* Fila de 3 Tarjetas de Métricas (Resultado, XP, Energía) */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
            {/* 1. Resultado */}
            <div
              className={`p-4 rounded-2xl border flex flex-col justify-center ${
                isPassed
                  ? 'bg-soft-green/60 border-primary/20'
                  : 'bg-red-50/70 border-red-200/80'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <svg
                  className={`w-4 h-4 ${isPassed ? 'text-primary' : 'text-danger-account'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className={`text-sm sm:text-base font-black ${isPassed ? 'text-text-primary' : 'text-danger-account'}`}>
                  {score}/{totalQuestions}
                </span>
              </div>
              <span className="text-[11px] text-text-secondary font-medium mt-1">Resultado</span>
            </div>

            {/* 2. XP */}
            <div className="p-4 rounded-2xl bg-soft-green/60 border border-primary/20 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-primary">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
                <span className="text-sm sm:text-base font-black text-text-primary">
                  {earnedXp > 0 ? `+${earnedXp}` : '0'} XP
                </span>
              </div>
              <span className="text-[11px] text-text-secondary font-medium mt-1">Primera vez</span>
            </div>

            {/* 3. Energía */}
            <div className="p-4 rounded-2xl bg-soft-green/60 border border-primary/20 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-primary">
                <svg className="w-4 h-4 fill-current text-primary" viewBox="0 0 24 24">
                  <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                </svg>
                <span className="text-sm sm:text-base font-black text-text-primary">
                  {consumedEnergy > 0 ? `-${consumedEnergy}` : '0'} energía
                </span>
              </div>
              <span className="text-[11px] text-text-secondary font-medium mt-1">Consumo</span>
            </div>
          </div>

          <p className="text-xs text-text-secondary font-medium">
            {isPassed ? 'El siguiente aprendizaje te espera.' : 'Puedes lograrlo a tu ritmo.'}
          </p>

          {/* Botones de Acción Principal y Retorno */}
          {isPassed ? (
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/lecciones/${nextLessonId}`}
                className="h-12 px-8 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Siguiente lección</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                href="/niveles/1"
                className="h-12 px-6 rounded-full border border-border bg-surface text-text-primary font-semibold text-sm hover:bg-neutral-disabled/40 transition-all flex items-center gap-2"
              >
                <span>Volver al nivel</span>
              </Link>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onRetry}
                className="h-12 px-8 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Volver a intentar</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <Link
                href="/lecciones/1/contenido/1"
                className="h-12 px-6 rounded-full border border-border bg-surface text-text-primary font-semibold text-sm hover:bg-neutral-disabled/40 transition-all flex items-center gap-2"
              >
                <span>Repasar contenido</span>
              </Link>
            </div>
          )}
        </div>

        {/* Lado derecho: Mascota Tapi celebrando o animando */}
        <div className="relative flex flex-col items-center lg:items-end justify-center z-10 shrink-0">
          <div className="text-center lg:text-right mb-4">
            <h3 className={`text-lg font-black ${isPassed ? 'text-primary-dark' : 'text-danger-account'}`}>
              {isPassed ? '¡Qué bien lo hiciste!' : '¡No te rindas!'}
            </h3>
            <p className="text-xs text-text-secondary font-medium mt-0.5">
              {isPassed ? 'Tapi celebra tus avances contigo.' : 'Cada intento te ayuda a aprender.'}
            </p>
          </div>

          {/* Bocadillo de diálogo */}
          <div className="bg-soft-green border border-primary/20 text-primary-dark font-bold text-xs px-4 py-2 rounded-2xl shadow-xs mb-3 relative text-center">
            {isPassed ? '¡Muy bien! Sigamos aprendiendo.' : '¡Tú puedes lograrlo!'}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-soft-green border-r border-b border-primary/20 rotate-45" />
          </div>

          {/* Mascota Tapi con expresión logro o ánimo */}
          <div className="relative -mb-4 lg:-mr-4">
            <TapiMascotWeb mood={isPassed ? 'logro' : 'animo'} size={240} priority animate />
          </div>
        </div>
      </div>
    </div>
  );
};
