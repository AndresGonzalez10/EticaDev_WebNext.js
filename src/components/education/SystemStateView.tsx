'use client';

import * as React from 'react';
import Link from 'next/link';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';

export type SystemStateType =
  | 'out_of_energy'
  | 'connection_error'
  | 'preparing_activity'
  | 'locked';

interface StateItemConfig {
  category: string;
  mainTitle: string;
  mainSubtitle: string;
  innerTitle: string;
  description: string;
  badgeText: string;
  tapiTitle: string;
  tapiMood: 'durmiendo' | 'sin_conexion' | 'pensando' | 'bloqueado';
  buttonText: string;
  buttonHref?: string;
}

export interface SystemStateViewProps {
  state: SystemStateType;
  rechargeTime?: string;
  onRetry?: () => void;
}

const stateConfig: Record<SystemStateType, StateItemConfig> = {
  out_of_energy: {
    category: 'TU ENERGÍA',
    mainTitle: 'Sin energía por ahora',
    mainSubtitle: 'Recupera energía antes de volver a intentar una actividad.',
    innerTitle: 'Sin energía por ahora',
    description: 'Cada una de las cuatro energías se recupera en 6 horas.',
    badgeText: 'Próxima recarga: 02 h 15 min',
    tapiTitle: '¡Repasa mientras recargas!',
    tapiMood: 'durmiendo',
    buttonText: 'Ir a juegos de repaso',
    buttonHref: '/juegos',
  },
  connection_error: {
    category: 'ESTADO DE CONEXIÓN',
    mainTitle: 'No pudimos cargar la actividad',
    mainSubtitle: 'Puedes volver a intentarlo sin perder tu progreso.',
    innerTitle: 'No pudimos cargar la actividad',
    description: 'Se presentó un problema al generar el ejercicio. Revisa tu conexión.',
    badgeText: '✓ No se descontó energía',
    tapiTitle: '¡Inténtalo de nuevo!',
    tapiMood: 'sin_conexion',
    buttonText: 'Reintentar',
  },
  preparing_activity: {
    category: 'ACTIVIDAD EN PREPARACIÓN',
    mainTitle: 'Preparando tu actividad...',
    mainSubtitle: 'Organizando preguntas y contenido educativo.',
    innerTitle: 'Preparando tu actividad...',
    description: 'La actividad aparecerá cuando esté lista.',
    badgeText: '✓ Preparando contenido educativo',
    tapiTitle: '¡Preparando tu aprendizaje!',
    tapiMood: 'pensando',
    buttonText: 'Volver a lecciones',
    buttonHref: '/niveles',
  },
  locked: {
    category: 'CONTENIDO BLOQUEADO',
    mainTitle: 'Este contenido aún está bloqueado',
    mainSubtitle: 'Completa las lecciones anteriores para desbloquearlo.',
    innerTitle: 'Sigue tu ruta paso a paso',
    description: 'El plan de estudios avanza en orden pedagógico para reforzar cada tema.',
    badgeText: 'Completa el paso previo para avanzar',
    tapiTitle: '¡Paso a paso se llega lejos!',
    tapiMood: 'bloqueado',
    buttonText: 'Volver a niveles',
    buttonHref: '/niveles',
  },
};

/**
 * Componente oficial de Estados del Sistema (Figma):
 *  1. Energía agotada (Desktop · Estado · Energía agotada.png)
 *  2. Error de conexión (Desktop · Estado · Error de conexión.png)
 *  3. Preparando actividad (Desktop · Estado · Preparando actividad.png)
 */
export const SystemStateView: React.FC<SystemStateViewProps> = ({
  state,
  rechargeTime = '02 h 15 min',
  onRetry,
}) => {
  const config = stateConfig[state];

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
        <span className="text-text-primary font-semibold">Estado</span>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. ENCABEZADO
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          {config.category}
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
          {config.mainTitle}
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          {config.mainSubtitle}
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. TARJETA PRINCIPAL (Figma Desktop)
      ───────────────────────────────────────────────────────────── */}
      <div className="w-full rounded-3xl bg-surface border border-border shadow-card p-6 sm:p-10 lg:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 mt-2">
        {/* Lado izquierdo */}
        <div className="flex flex-col items-start gap-6 max-w-lg z-10 w-full">
          {/* Icono de Estado */}
          <div className="w-14 h-14 rounded-2xl bg-soft-green text-primary flex items-center justify-center shrink-0 border border-primary/20">
            {state === 'out_of_energy' && (
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
              </svg>
            )}
            {state === 'connection_error' && (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.121-4.243m14.142-9.9a9 9 0 00-12.728 0m0 0L3 3m5.636 5.636a5 5 0 00-1.414 2.83" />
              </svg>
            )}
            {state === 'preparing_activity' && (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-text-primary leading-snug">
              {config.innerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
              {config.description}
            </p>
          </div>

          {/* Caja destacada informativa */}
          <div className="w-full p-4 rounded-2xl bg-soft-green/60 border border-primary/20 flex items-center gap-3">
            {state === 'out_of_energy' && (
              <svg className="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            {state !== 'out_of_energy' && (
              <svg className="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
            <span className="text-xs sm:text-sm font-bold text-primary-dark">
              {state === 'out_of_energy' ? `Próxima recarga: ${rechargeTime}` : config.badgeText}
            </span>
          </div>

          {/* Botón de Acción */}
          {config.buttonHref ? (
            <Link
              href={config.buttonHref}
              className="h-12 px-8 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-sm mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{config.buttonText}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          ) : (
            <button
              type="button"
              onClick={onRetry}
              className="h-12 px-8 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-sm mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{config.buttonText}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          )}
        </div>

        {/* Lado derecho: Tapi en círculo */}
        <div className="relative flex flex-col items-center justify-center z-10 shrink-0">
          <h3 className="text-lg font-black text-text-primary mb-4 text-center">
            {config.tapiTitle}
          </h3>

          <div className="w-56 h-56 rounded-full bg-soft-green/60 border border-primary/20 flex items-center justify-center shadow-inner">
            <TapiMascotWeb mood={config.tapiMood} size={180} animate />
          </div>
        </div>
      </div>
    </div>
  );
};
