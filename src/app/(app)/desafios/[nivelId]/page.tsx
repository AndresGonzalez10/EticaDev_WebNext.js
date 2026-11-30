'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { AssessmentResultView } from '@/features/assessments/AssessmentResultView';

interface ChallengeQuestion {
  id: number;
  question: string;
  options: Array<{
    letter: 'A' | 'B' | 'C' | 'D';
    text: string;
  }>;
}

const challengeQuestions: ChallengeQuestion[] = [
  {
    id: 1,
    question: '¿Qué decisión demuestra ética al desarrollar software?',
    options: [
      { letter: 'A', text: 'Tomar decisiones responsables considerando sus consecuencias.' },
      { letter: 'B', text: 'Escribir código más rápido.' },
      { letter: 'C', text: 'Utilizar todas las tecnologías nuevas.' },
      { letter: 'D', text: 'Eliminar la documentación.' },
    ],
  },
  {
    id: 2,
    question: '¿Cuál es el objetivo principal de aplicar "privacidad por diseño"?',
    options: [
      { letter: 'A', text: 'Considerar la protección de datos desde la arquitectura inicial del sistema.' },
      { letter: 'B', text: 'Añadir un aviso legal minutos antes del despliegue.' },
      { letter: 'C', text: 'Bloquear el acceso a todos los usuarios.' },
      { letter: 'D', text: 'Vender las bases de datos a proveedores.' },
    ],
  },
  {
    id: 3,
    question: 'En un conflicto entre cumplir una fecha límite o solucionar un fallo de seguridad crítico:',
    options: [
      { letter: 'A', text: 'Se debe priorizar la seguridad e integridad de los usuarios.' },
      { letter: 'B', text: 'Ocultar el fallo y lanzar la versión.' },
      { letter: 'C', text: 'Borrar los logs de error.' },
      { letter: 'D', text: 'Desactivar la autenticación para acelerar pruebas.' },
    ],
  },
  {
    id: 4,
    question: '¿Qué derecho ARCO permite a un usuario solicitar que se borren sus datos personales?',
    options: [
      { letter: 'A', text: 'Cancelación (Supresión).' },
      { letter: 'B', text: 'Acceso.' },
      { letter: 'C', text: 'Rectificación.' },
      { letter: 'D', text: 'Oposición temporal.' },
    ],
  },
  {
    id: 5,
    question: '¿Cómo debe gestionarse el uso de librerías de código abierto (Open Source)?',
    options: [
      { letter: 'A', text: 'Respetando los términos de sus licencias y atribuyendo autorías.' },
      { letter: 'B', text: 'Cambiando el nombre del autor original por el propio.' },
      { letter: 'C', text: 'Ignorando las cláusulas de distribución.' },
      { letter: 'D', text: 'Vendiendo librerías ajenas sin permiso.' },
    ],
  },
  {
    id: 6,
    question: '¿Qué impacto tienen los sesgos algorítmicos en sistemas de selección o crédito?',
    options: [
      { letter: 'A', text: 'Pueden perpetuar discriminación histórica hacia grupos vulnerables.' },
      { letter: 'B', text: 'Mejoran la velocidad del procesador.' },
      { letter: 'C', text: 'No producen ningún impacto real.' },
      { letter: 'D', text: 'Aseguran que no existan errores de sintaxis.' },
    ],
  },
  {
    id: 7,
    question: 'El consentimiento del usuario para el tratamiento de sus datos debe ser:',
    options: [
      { letter: 'A', text: 'Libre, específico, informado e inequívoco.' },
      { letter: 'B', text: 'Obligatorio e irrevocable sin opción a reclamo.' },
      { letter: 'C', text: 'Asumido automáticamente sin informar.' },
      { letter: 'D', text: 'Un checkbox premarcado oculto.' },
    ],
  },
  {
    id: 8,
    question: '¿Cuál es el rol de un profesional de TI frente a la sociedad?',
    options: [
      { letter: 'A', text: 'Construir tecnología confiable, segura y respetuosa con los derechos humanos.' },
      { letter: 'B', text: 'Maximizar el tráfico a cualquier costo moral.' },
      { letter: 'C', text: 'Ignorar las consecuencias fuera de su jornada laboral.' },
      { letter: 'D', text: 'Monopolizar el conocimiento técnico.' },
    ],
  },
];

export default function DesafioNivelPage() {
  const params = useParams();
  const nivelId = params?.nivelId || '1';

  const [gameState, setGameState] = React.useState<'intro' | 'active' | 'result'>('active');
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [selectedAnswers, setSelectedAnswers] = React.useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({
    0: 'A',
  });
  const [isPassed, setIsPassed] = React.useState(true);

  const question = challengeQuestions[currentQuestionIndex];
  const selectedOption = selectedAnswers[currentQuestionIndex];
  const progressPercent = ((currentQuestionIndex + 1) / challengeQuestions.length) * 100;

  const handleSelectOption = (letter: 'A' | 'B' | 'C' | 'D') => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: letter,
    }));
  };

  const handleContinue = () => {
    if (currentQuestionIndex < challengeQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setGameState('result');
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({ 0: 'A' });
    setGameState('active');
  };

  if (gameState === 'result') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-end gap-2 text-xs">
          <span className="text-text-secondary font-medium">Modo de prueba:</span>
          <button
            type="button"
            onClick={() => setIsPassed(true)}
            className={`px-3 py-1 rounded-full font-bold border transition-all ${
              isPassed
                ? 'bg-soft-green text-primary-dark border-primary'
                : 'bg-surface text-text-secondary border-border'
            }`}
          >
            Aprobado (6/8)
          </button>
          <button
            type="button"
            onClick={() => setIsPassed(false)}
            className={`px-3 py-1 rounded-full font-bold border transition-all ${
              !isPassed
                ? 'bg-red-50 text-danger-account border-danger-account'
                : 'bg-surface text-text-secondary border-border'
            }`}
          >
            Reprobado (5/8)
          </button>
        </div>

        <AssessmentResultView
          isPassed={isPassed}
          score={isPassed ? 6 : 5}
          totalQuestions={8}
          earnedXp={isPassed ? 200 : 0} // Regla D08: Desafío de nivel otorga 200 XP
          consumedEnergy={isPassed ? 0 : 1}
          nextLessonId={1}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB
      ───────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
        <Link href={`/niveles/${nivelId}`} className="hover:text-text-primary transition-colors">
          Lecciones
        </Link>
        <span>&gt;</span>
        <span className="text-text-primary font-semibold">Actividad</span>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. ENCABEZADO
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          DESAFÍO FINAL
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
          Desafío de fundamentos éticos
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          Responde cada pregunta y revisa tus decisiones antes de finalizar.
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. ACTIVIDAD ACTIVA (8 PREGUNTAS - FIDELIDAD FIGMA)
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-1">
        {/* Columna Izquierda: Pregunta (8 de 12) */}
        <div className="lg:col-span-8 bg-surface rounded-3xl border border-border shadow-card p-6 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex flex-col gap-2 mb-6">
              <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
                Pregunta 0{currentQuestionIndex + 1} / 0{challengeQuestions.length}
              </span>
              <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight mb-6">
              {question.question}
            </h2>

            <div className="flex flex-col gap-3">
              {question.options.map((opt) => {
                const isSelected = selectedOption === opt.letter;

                return (
                  <button
                    key={opt.letter}
                    type="button"
                    onClick={() => handleSelectOption(opt.letter)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center gap-4 select-none outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isSelected
                        ? 'bg-soft-green/60 border-primary shadow-xs'
                        : 'bg-surface border-border hover:border-primary/40 hover:bg-background'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-primary-soft text-primary-dark font-black'
                          : 'bg-neutral-disabled/60 text-text-secondary'
                      }`}
                    >
                      {opt.letter}
                    </div>

                    <span
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isSelected
                          ? 'font-bold text-text-primary'
                          : 'font-medium text-text-primary/90'
                      }`}
                    >
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-8 mt-6 border-t border-border">
            <button
              type="button"
              onClick={handleContinue}
              disabled={!selectedOption}
              className="h-12 px-8 rounded-full bg-text-primary text-white font-semibold text-xs sm:text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Continuar</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Columna Derecha: Recordatorio (4 de 12) */}
        <div className="lg:col-span-4 bg-soft-green/50 border border-primary/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark">
              Recuerda
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-text-primary leading-tight">
              La ética está en las decisiones y sus consecuencias.
            </h3>

            <div className="flex flex-col gap-3 pt-3 border-t border-primary/20">
              <div className="flex items-center gap-2.5 text-xs font-bold text-primary-dark">
                <svg className="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Para aprobar: 6 de 8</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs font-medium text-text-secondary">
                <svg className="w-4 h-4 text-primary fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                </svg>
                <span>-1 energía solo si repruebas</span>
              </div>
            </div>
          </div>

          <div className="my-6 relative flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-surface/70 border border-primary/20 flex items-center justify-center shadow-inner">
              <TapiMascotWeb mood="pensando" size={160} animate />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
