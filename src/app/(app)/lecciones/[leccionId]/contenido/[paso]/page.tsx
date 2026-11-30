'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';

interface StepContent {
  stepNumber: number;
  headerTitle: string;
  headerSubtitle: string;
  tapiTitle: string;
  tapiMood: 'explicando' | 'pensando' | 'saludando';
  blocks: Array<{
    title: string;
    description: string;
  }>;
}

const stepsData: Record<number, StepContent> = {
  1: {
    stepNumber: 1,
    headerTitle: '¿Qué es la ética?',
    headerSubtitle: 'Comprende el concepto que guía nuestras decisiones.',
    tapiTitle: 'Aprende con calma, cada idea importa.',
    tapiMood: 'explicando',
    blocks: [
      {
        title: 'Actuar con responsabilidad',
        description:
          'La ética ayuda a distinguir qué decisiones son justas, responsables y respetuosas al desarrollar software.',
      },
      {
        title: 'Más allá del código',
        description:
          'Las soluciones tecnológicas pueden afectar la privacidad, la seguridad y las oportunidades de las personas.',
      },
      {
        title: 'Una buena práctica',
        description:
          'Pensar en las consecuencias antes de implementar una función es parte del trabajo profesional.',
      },
    ],
  },
  2: {
    stepNumber: 2,
    headerTitle: 'Ejemplos de la vida',
    headerSubtitle: 'Una decisión cotidiana puede afectar a otras personas.',
    tapiTitle: 'Aprende con calma, cada idea importa.',
    tapiMood: 'pensando',
    blocks: [
      {
        title: 'Una aplicación que utiliza datos',
        description:
          'Imagina una aplicación que recopila información de usuarios para ofrecer un mejor servicio.',
      },
      {
        title: 'Preguntas necesarias',
        description:
          '¿Es realmente necesario obtener esos datos? ¿Cómo se resguardan? ¿Se cuenta con consentimiento?',
      },
      {
        title: 'Decidir con ética',
        description:
          'Diseña para ofrecer valor sin comprometer la privacidad de quienes usan la aplicación.',
      },
    ],
  },
  3: {
    stepNumber: 3,
    headerTitle: 'Lo más importante',
    headerSubtitle: 'Repasa las ideas principales antes de la actividad.',
    tapiTitle: '¡Ya casi terminas!',
    tapiMood: 'saludando',
    blocks: [
      {
        title: 'Decisiones responsables',
        description:
          'La ética guía decisiones responsables en cada etapa del desarrollo.',
      },
      {
        title: 'Personas y organizaciones',
        description:
          'El software puede producir consecuencias para la sociedad, no solo para el equipo técnico.',
      },
      {
        title: 'Privacidad desde el diseño',
        description:
          'La seguridad y los derechos deben considerarse desde el inicio.',
      },
    ],
  },
};

export default function ContenidoPasoPage() {
  const params = useParams();
  const router = useRouter();

  const leccionId = params?.leccionId || '1';
  const pasoParam = parseInt((params?.paso as string) || '1', 10);
  const currentStep = pasoParam >= 1 && pasoParam <= 3 ? pasoParam : 1;

  const content = stepsData[currentStep] || stepsData[1];

  const handleNext = () => {
    if (currentStep < 3) {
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

  const progressPercentages = { 1: 33, 2: 66, 3: 100 };

  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB
      ───────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
        <Link href={`/lecciones/${leccionId}`} className="hover:text-text-primary transition-colors">
          Lecciones
        </Link>
        <span>&gt;</span>
        <span className="text-text-primary font-semibold">
          Contenido {currentStep}/3
        </span>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. ENCABEZADO DE LA PARTE
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          NIVEL 1 • LECCIÓN {leccionId} • {currentStep}/3
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
          {content.headerTitle}
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          {content.headerSubtitle}
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. CONTENIDO EN 2 COLUMNAS (Área de lectura + Consejo de Tapi)
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-1">
        {/* ──────── COLUMNA IZQUIERDA: Tarjeta de Lectura (7 de 12) ──────── */}
        <div className="lg:col-span-8 bg-surface rounded-3xl border border-border shadow-card p-6 sm:p-9 flex flex-col justify-between">
          <div>
            {/* Barra de progreso de lectura superior */}
            <div className="p-3 px-4 rounded-2xl bg-soft-green/60 border border-primary/20 flex items-center justify-between gap-4 mb-8">
              <span className="text-xs font-bold text-primary-dark shrink-0">
                Parte {currentStep} de 3
              </span>
              <div className="w-full max-w-sm h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentages[currentStep as 1 | 2 | 3]}%` }}
                />
              </div>
            </div>

            {/* Bloques de Concepto */}
            <div className="flex flex-col gap-7">
              {content.blocks.map((block, index) => (
                <div key={index} className="flex flex-col gap-1.5">
                  <h2 className="text-base sm:text-lg font-bold text-text-primary tracking-tight">
                    {block.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium">
                    {block.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Navegación Inferior */}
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
              <span>{currentStep === 3 ? 'Ir a la actividad' : 'Continuar'}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* ──────── COLUMNA DERECHA: Consejo de Tapi (4 de 12) ──────── */}
        <div className="lg:col-span-4 bg-soft-green/60 border border-primary/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center text-center">
          <div className="flex flex-col items-center gap-1.5 w-full">
            <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark">
              Un consejo de Tapi
            </span>
            <h3 className="text-lg sm:text-xl font-black text-text-primary mt-1">
              {content.tapiTitle}
            </h3>
          </div>

          {/* Ilustración de Tapi en círculo verde suave */}
          <div className="my-8 relative flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-surface/70 border border-primary/20 flex items-center justify-center shadow-inner">
              <TapiMascotWeb mood={content.tapiMood} size={160} animate />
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
