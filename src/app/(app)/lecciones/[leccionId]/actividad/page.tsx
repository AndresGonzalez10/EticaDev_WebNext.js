'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { AssessmentResultView } from '@/features/assessments/AssessmentResultView';

interface QuizQuestion {
  id: number;
  question: string;
  options: Array<{
    letter: 'A' | 'B' | 'C' | 'D';
    text: string;
  }>;
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: '¿Cuál es el propósito de la ética en el desarrollo de software?',
    options: [
      { letter: 'A', text: 'Tomar decisiones responsables considerando sus consecuencias.' },
      { letter: 'B', text: 'Escribir código más rápido.' },
      { letter: 'C', text: 'Utilizar todas las tecnologías nuevas.' },
      { letter: 'D', text: 'Eliminar la documentación.' },
    ],
  },
  {
    id: 2,
    question: 'Al diseñar una aplicación que solicita datos personales, ¿cuál es el principio ético clave?',
    options: [
      { letter: 'A', text: 'Recopilar el máximo de datos posible por si se necesitan luego.' },
      { letter: 'B', text: 'Privacidad desde el diseño y obtención de consentimiento informado.' },
      { letter: 'C', text: 'Ocultar los términos de uso en letras pequeñas.' },
      { letter: 'D', text: 'Compartir los datos con terceros sin avisar.' },
    ],
  },
  {
    id: 3,
    question: 'Si detectas una vulnerabilidad de seguridad antes de un despliegue, ¿qué debes hacer?',
    options: [
      { letter: 'A', text: 'Ignorarla si el cliente tiene prisa por el lanzamiento.' },
      { letter: 'B', text: 'Reportarla de inmediato y buscar su resolución ética y técnica.' },
      { letter: 'C', text: 'Culpar a otro integrante del equipo.' },
      { letter: 'D', text: 'Esperar a que un usuario la descubra primero.' },
    ],
  },
  {
    id: 4,
    question: '¿Qué significa actuar con "responsabilidad profesional" en TI?',
    options: [
      { letter: 'A', text: 'Considerar el impacto humano y social del software creado.' },
      { letter: 'B', text: 'Solo preocuparse de que el código compile sin errores.' },
      { letter: 'C', text: 'Cobrar tarifas elevadas sin importar la calidad.' },
      { letter: 'D', text: 'Evitar capacitarse en nuevas metodologías.' },
    ],
  },
  {
    id: 5,
    question: '¿Por qué la ética en software va más allá de simplemente "cumplir la ley"?',
    options: [
      { letter: 'A', text: 'Porque la ley no siempre contempla los dilemas de tecnologías emergentes.' },
      { letter: 'B', text: 'Porque las leyes no aplican en internet.' },
      { letter: 'C', text: 'Porque los desarrolladores están exentos de regulaciones.' },
      { letter: 'D', text: 'Porque la ley prohíbe crear software libre.' },
    ],
  },
];

export default function ActividadQuizPage() {
  const params = useParams();
  const leccionId = params?.leccionId || '1';

  // Estados: 'intro' | 'active' | 'result'
  const [gameState, setGameState] = React.useState<'intro' | 'active' | 'result'>('intro');
  const [isPassed, setIsPassed] = React.useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [selectedAnswers, setSelectedAnswers] = React.useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({
    0: 'A', // Selección por defecto para la primera pregunta como en Figma
  });

  const question = quizQuestions[currentQuestionIndex];
  const selectedOption = selectedAnswers[currentQuestionIndex];
  const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  const handleSelectOption = (letter: 'A' | 'B' | 'C' | 'D') => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: letter,
    }));
  };

  const handleContinue = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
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
        {/* Selector de previsualización Aprobado/Reprobado para verificar ambos diseños Figma */}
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
            Aprobado (4/5)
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
            Reprobado (3/5)
          </button>
        </div>

        <AssessmentResultView
          isPassed={isPassed}
          score={isPassed ? 4 : 3}
          totalQuestions={5}
          earnedXp={isPassed ? 100 : 0}
          consumedEnergy={isPassed ? 0 : 1}
          nextLessonId={2}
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
        <Link href={`/lecciones/${leccionId}`} className="hover:text-text-primary transition-colors">
          Lecciones
        </Link>
        <span>&gt;</span>
        <span className="text-text-primary font-semibold">
          {gameState === 'intro' ? 'Introducción' : 'Actividad'}
        </span>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. ENCABEZADO
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
          {gameState === 'intro' ? `LECCIÓN ${leccionId} • FUNDAMENTOS ÉTICOS` : `ACTIVIDAD FINAL • LECCIÓN ${leccionId}`}
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
          Pon a prueba lo que aprendiste
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          {gameState === 'intro'
            ? 'Aprende paso a paso, con actividades que refuerzan tu comprensión.'
            : 'Responde cada pregunta y revisa tus decisiones antes de finalizar.'}
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. VISTA 1: INTRODUCCIÓN AL QUIZ (Desktop · Introducción · Quiz de lección.png)
      ───────────────────────────────────────────────────────────── */}
      {gameState === 'intro' ? (
        <div className="w-full rounded-3xl bg-surface border border-border shadow-card p-7 sm:p-10 lg:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 mt-2">
          {/* Fondo suave */}
          <div className="absolute right-0 bottom-0 w-96 h-96 bg-soft-green/50 rounded-full blur-2xl pointer-events-none -mr-20 -mb-20" />

          {/* Izquierda: Advertencias e información de energía */}
          <div className="flex flex-col items-start gap-5 max-w-lg z-10">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
                En esta actividad
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-text-primary mt-1.5 leading-snug">
                Pon a prueba lo que aprendiste
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
                Responde un quiz sobre los conceptos estudiados. Necesitas al menos cuatro respuestas correctas.
              </p>
            </div>

            {/* Fila de características */}
            <div className="flex flex-col gap-3.5 my-2">
              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-text-primary">
                <div className="w-8 h-8 rounded-full bg-soft-green text-primary flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>Actividad breve</span>
              </div>

              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-text-primary">
                <div className="w-8 h-8 rounded-full bg-soft-green text-primary flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <span>Quiz</span>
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

            {/* Botón de Iniciar Quiz */}
            <button
              type="button"
              onClick={() => setGameState('active')}
              className="h-12 px-8 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-sm mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Comenzar actividad</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* Derecha: Tapi con bocadillo motivacional */}
          <div className="relative flex flex-col items-center lg:items-end justify-center z-10 shrink-0">
            <div className="bg-soft-green border border-primary/20 text-primary-dark font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-xs mb-3 relative max-w-[200px] text-center">
              Confía en lo que aprendiste
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-soft-green border-r border-b border-primary/20 rotate-45" />
            </div>

            <div className="relative -mb-4 lg:-mr-4">
              <TapiMascotWeb mood="saludando" size={220} priority animate />
            </div>
          </div>
        </div>
      ) : (
        /* ─────────────────────────────────────────────────────────────
            4. VISTA 2: ACTIVIDAD ACTIVA (Desktop · Actividad · Quiz final.png)
        ───────────────────────────────────────────────────────────── */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-1">
          {/* ──────── COLUMNA IZQUIERDA: Pregunta y Opciones (8 de 12) ──────── */}
          <div className="lg:col-span-8 bg-surface rounded-3xl border border-border shadow-card p-6 sm:p-9 flex flex-col justify-between">
            <div>
              {/* Barra de progreso de la pregunta */}
              <div className="flex flex-col gap-2 mb-6">
                <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
                  Pregunta 0{currentQuestionIndex + 1} / 0{quizQuestions.length}
                </span>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Título de la pregunta */}
              <h2 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight mb-6">
                {question.question}
              </h2>

              {/* Opciones A, B, C, D */}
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
                      {/* Círculo con la letra A/B/C/D */}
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

            {/* Botón de Continuar a la siguiente pregunta */}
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

          {/* ──────── COLUMNA DERECHA: Card "Recuerda" (4 de 12) ──────── */}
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
                  <span>Para aprobar: 4 de 5</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs font-medium text-text-secondary">
                  <svg className="w-4 h-4 text-primary fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                  </svg>
                  <span>-1 energía solo si repruebas</span>
                </div>
              </div>
            </div>

            {/* Ilustración de Tapi en círculo verde suave */}
            <div className="my-6 relative flex items-center justify-center">
              <div className="w-48 h-48 rounded-full bg-surface/70 border border-primary/20 flex items-center justify-center shadow-inner">
                <TapiMascotWeb mood="pensando" size={160} animate />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
