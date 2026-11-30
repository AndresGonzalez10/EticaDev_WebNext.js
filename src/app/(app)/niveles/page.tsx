'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';

interface LevelOverview {
  id: number;
  title: string;
  description: string;
  progressPercent: number;
  isUnlocked: boolean;
  lessonsCount: number;
}

const levelsOverviewData: LevelOverview[] = [
  {
    id: 1,
    title: 'Nivel 1 • Fundamentos éticos',
    description: 'Descubre cómo actuar con responsabilidad en cada decisión que tomas al desarrollar software.',
    progressPercent: 25,
    isUnlocked: true,
    lessonsCount: 4,
  },
  {
    id: 2,
    title: 'Nivel 2 • Privacidad y Protección de Datos',
    description: 'Aprende los principios del consentimiento, derechos ARCO y resguardo de información confidencial.',
    progressPercent: 0,
    isUnlocked: false,
    lessonsCount: 4,
  },
  {
    id: 3,
    title: 'Nivel 3 • Propiedad Intelectual y Licenciamiento',
    description: 'Comprende el código libre, las licencias abiertas y los derechos de autor en la industria digital.',
    progressPercent: 0,
    isUnlocked: false,
    lessonsCount: 4,
  },
  {
    id: 4,
    title: 'Nivel 4 • Impacto Social, IA y Dilemas Emergentes',
    description: 'Analiza los sesgos algorítmicos, la automatización y el futuro responsable de las tecnologías.',
    progressPercent: 0,
    isUnlocked: false,
    lessonsCount: 4,
  },
];

export default function NivelesPage() {
  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      <div className="flex flex-col gap-1">
        <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark">
          Tu plan de estudios
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
          Niveles de Aprendizaje
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          Completa los 4 niveles temáticos para dominar la ética y legislación en TI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {levelsOverviewData.map((lvl) => (
          <Card
            key={lvl.id}
            variant={lvl.isUnlocked ? 'interactive' : 'locked'}
            className="p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full border ${
                    lvl.isUnlocked
                      ? 'bg-soft-green text-primary-dark border-primary/20'
                      : 'bg-neutral-disabled/60 text-text-secondary border-border'
                  }`}
                >
                  {lvl.lessonsCount} lecciones
                </span>
                {!lvl.isUnlocked && (
                  <svg className="w-4 h-4 text-text-secondary/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                )}
              </div>

              <h2 className="text-lg font-bold text-text-primary">{lvl.title}</h2>
              <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                {lvl.description}
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-text-secondary">Progreso</span>
                <span className="font-bold text-primary">{lvl.progressPercent}%</span>
              </div>
              <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${lvl.progressPercent}%` }}
                />
              </div>

              {lvl.isUnlocked ? (
                <Link
                  href={`/niveles/${lvl.id}`}
                  className="w-full h-10 mt-1 rounded-full bg-text-primary text-white text-xs font-semibold hover:bg-black transition-all flex items-center justify-center gap-2"
                >
                  <span>Explorar nivel</span>
                  <span>&rarr;</span>
                </Link>
              ) : (
                <div className="w-full h-10 mt-1 rounded-full bg-neutral-disabled/60 text-text-secondary/60 text-xs font-semibold flex items-center justify-center cursor-not-allowed">
                  Bloqueado
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
