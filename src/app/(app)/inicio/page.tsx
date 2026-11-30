'use client';

import * as React from 'react';
import Link from 'next/link';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { Card } from '@/components/ui/Card';

export default function InicioPage() {
  // Datos simulados fieles a la propuesta de Figma
  const studentName = 'César';
  const energy = 3;
  const maxEnergy = 4;
  const rechargeTimer = '2 h 15 min';

  return (
    <div className="w-full flex flex-col gap-8 pb-10">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB & ETIQUETA SUPERIOR
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1 -mb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
          <span>Mi espacio</span>
          <span>&gt;</span>
          <span className="text-text-primary font-semibold">Inicio</span>
        </div>
        <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark mt-2">
          Tu espacio de aprendizaje
        </span>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. BANNER PRINCIPAL DE BIENVENIDA
      ───────────────────────────────────────────────────────────── */}
      <div className="w-full rounded-3xl bg-soft-green border border-primary/20 p-6 sm:p-9 lg:p-11 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Decoración de fondo de ondas sutiles */}
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-primary-soft/50 rounded-full blur-2xl pointer-events-none -mr-20 -mb-20" />

        {/* Lado izquierdo: Textos y botones */}
        <div className="flex flex-col items-start gap-3 z-10 max-w-xl">
          <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
            Sigue con tu aprendizaje
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight">
            ¡Hola, {studentName}!
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-medium">
            Cada lección cuenta. Continúa explorando la ética y toma mejores decisiones al desarrollar software.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-3">
            <Link
              href="/lecciones/1/contenido/1"
              className="h-11 px-6 rounded-full bg-text-primary text-white text-sm font-semibold hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Continuar lección</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>

            <Link
              href="/niveles/1"
              className="text-sm font-bold text-primary-dark hover:underline flex items-center gap-1 py-2 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              <span>Ver mi nivel</span>
              <span className="text-xs">&gt;</span>
            </Link>
          </div>
        </div>

        {/* Lado derecho: Mascota Tapi sonriente */}
        <div className="relative z-10 shrink-0 -mb-4 md:-mb-8 mr-2">
          <TapiMascotWeb mood="feliz" size={200} priority animate />
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. SECCIÓN: TU RECORRIDO (Dos columnas)
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight">
            Tu recorrido
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary font-medium">
            Continúa donde te quedaste
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ──────── COLUMNA IZQUIERDA: Nivel y Lección Actual (7 de 12) ──────── */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Tarjeta Nivel 1 en curso */}
            <Card className="p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
                  Nivel en curso
                </span>
                <span className="px-3 py-1 rounded-full bg-soft-green text-primary-dark text-xs font-bold border border-primary/20">
                  1 de 4 lecciones
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black text-text-primary">Nivel 1</h3>
                <p className="text-sm text-text-secondary font-medium">Fundamentos éticos</p>
              </div>

              {/* Barra de progreso */}
              <div className="flex flex-col gap-1.5">
                <div className="w-full h-2.5 bg-border rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-500 w-[25%]" />
                </div>
                <div className="flex justify-end">
                  <span className="text-xs font-bold text-text-secondary">25% completado</span>
                </div>
              </div>

              {/* Fila de Lección Activa */}
              <div className="p-4 rounded-2xl bg-surface border border-border flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-soft-green text-primary-dark font-black flex items-center justify-center shrink-0 border border-primary/30">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-text-primary leading-snug">
                      ¿Qué es la ética en el desarrollo de software?
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-text-secondary mt-0.5">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        5 min
                      </span>
                      <span>•</span>
                      <span className="font-semibold text-primary-dark">Lección actual</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/lecciones/1"
                  className="h-10 px-5 rounded-full bg-text-primary text-white text-xs font-semibold hover:bg-black active:scale-[0.98] transition-all flex items-center gap-1.5 shrink-0 shadow-sm"
                >
                  <span>Comenzar</span>
                  <span className="text-sm">&rarr;</span>
                </Link>
              </div>

              {/* Siguiente lección bloqueada */}
              <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-text-secondary">
                <span>Siguiente: Privacidad y datos</span>
                <svg className="w-4 h-4 text-text-secondary/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </Card>

            {/* Tarjeta: Tu siguiente paso */}
            <Link
              href="/lecciones/2"
              className="group p-5 rounded-2xl bg-surface border border-border shadow-card hover:shadow-card-hover transition-all flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-soft-green text-primary flex items-center justify-center shrink-0 border border-primary/20 group-hover:scale-105 transition-transform">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark">
                    Tu siguiente paso
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-text-primary mt-0.5 group-hover:text-primary transition-colors">
                    Conoce la importancia de la privacidad
                  </h4>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Termina una lección para acercarte al desafío final.
                  </p>
                </div>
              </div>

              <span className="text-text-secondary group-hover:text-primary group-hover:translate-x-1 transition-all text-lg font-bold pr-2">
                &gt;
              </span>
            </Link>
          </div>

          {/* ──────── COLUMNA DERECHA: Energía e Insignias (5 de 12) ──────── */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Tarjeta: Tu energía disponible */}
            <Card className="p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-text-primary mb-4">
                  Tu energía disponible
                </h3>

                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-1.5 text-xs text-text-secondary font-semibold">
                      <span>Energía</span>
                      <svg className="w-3.5 h-3.5 text-text-secondary/60 cursor-help" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>

                    {/* Casillas de energía (4 puntos) */}
                    <div className="flex items-center gap-2">
                      <span className="text-primary mr-1">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                        </svg>
                      </span>
                      {Array.from({ length: maxEnergy }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-3.5 h-3.5 rounded-full transition-all ${
                            i < energy
                              ? 'bg-primary shadow-[0_0_8px_rgba(53,197,117,0.5)]'
                              : 'bg-neutral-disabled border border-border'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="text-xs text-text-secondary mt-1">
                      +1 en {rechargeTimer}
                    </span>
                  </div>

                  {/* Mascota Tapi con bocadillo de texto */}
                  <div className="flex items-center gap-2 shrink-0">
                    <TapiMascotWeb mood="feliz" size={68} />
                    <div className="bg-soft-green border border-primary/20 text-primary-dark font-bold text-[11px] px-2.5 py-1.5 rounded-xl leading-tight">
                      Te quedan <br />
                      {energy} energías
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border mt-5 text-center">
                <p className="text-xs text-text-secondary">
                  Se recupera una energía cada 6 horas.
                </p>
              </div>
            </Card>

            {/* Tarjeta: Tus insignias */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-bold text-text-primary">
                  Tus insignias
                </h3>
                <Link
                  href="/insignias"
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
                >
                  <span>Ver todas</span>
                  <span className="text-[11px]">&gt;</span>
                </Link>
              </div>
              <p className="text-xs text-text-secondary mb-4">
                Pequeños logros, grandes avances.
              </p>

              {/* Cuadrícula de 3 insignias recientes */}
              <div className="grid grid-cols-3 gap-3">
                {/* 1. Obtenida */}
                <Link
                  href="/insignias/primer-paso"
                  className="p-3 rounded-2xl bg-soft-green/70 border border-primary/30 flex flex-col items-center text-center shadow-xs hover:border-primary transition-all group"
                  title="Ver detalle de insignia"
                >
                  <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5 fill-primary text-primary" viewBox="0 0 24 24">
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-text-primary truncate w-full group-hover:text-primary transition-colors">
                    Primer paso
                  </span>
                  <span className="text-[10px] text-primary font-bold mt-0.5">
                    Obtenida
                  </span>
                </Link>

                {/* 2. Bloqueada */}
                <Link
                  href="/insignias/raices-eticas"
                  className="p-3 rounded-2xl bg-surface border border-border flex flex-col items-center text-center opacity-70 hover:opacity-100 hover:border-primary/40 transition-all group"
                  title="Ver detalle de insignia"
                >
                  <div className="w-9 h-9 rounded-full bg-neutral-disabled/60 text-text-secondary/50 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-text-secondary truncate w-full group-hover:text-text-primary transition-colors">
                    Raíces éticas
                  </span>
                  <span className="text-[10px] text-text-secondary/60 mt-0.5">
                    Bloqueada
                  </span>
                </Link>

                {/* 3. Bloqueada */}
                <Link
                  href="/insignias/buen-criterio"
                  className="p-3 rounded-2xl bg-surface border border-border flex flex-col items-center text-center opacity-70 hover:opacity-100 hover:border-primary/40 transition-all group"
                  title="Ver detalle de insignia"
                >
                  <div className="w-9 h-9 rounded-full bg-neutral-disabled/60 text-text-secondary/50 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-text-secondary truncate w-full group-hover:text-text-primary transition-colors">
                    Buen criterio
                  </span>
                  <span className="text-[10px] text-text-secondary/60 mt-0.5">
                    Bloqueada
                  </span>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
