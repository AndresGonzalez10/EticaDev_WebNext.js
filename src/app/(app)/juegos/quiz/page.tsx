'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { ScopeSelectionView } from '@/features/games/ScopeSelectionView';

interface Question {
  id: number;
  question: string;
  options: {
    letter: string;
    text: string;
    isCorrect: boolean;
  }[];
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    question: '¿Cuál es el propósito de la ética en el desarrollo de software?',
    options: [
      { letter: 'A', text: 'Tomar decisiones responsables considerando sus consecuencias.', isCorrect: true },
      { letter: 'B', text: 'Escribir código más rápido.', isCorrect: false },
      { letter: 'C', text: 'Utilizar todas las tecnologías nuevas.', isCorrect: false },
      { letter: 'D', text: 'Eliminar la documentación.', isCorrect: false },
    ],
  },
  {
    id: 2,
    question: '¿Qué principio exige que el software proteja la confidencialidad de los datos personales?',
    options: [
      { letter: 'A', text: 'Optimización prematura.', isCorrect: false },
      { letter: 'B', text: 'Privacidad por diseño y seguridad.', isCorrect: true },
      { letter: 'C', text: 'Velocidad de despliegue continuo.', isCorrect: false },
      { letter: 'D', text: 'Diseño puramente estético.', isCorrect: false },
    ],
  },
  {
    id: 3,
    question: 'Si encuentras una vulnerabilidad crítica antes de un lanzamiento urgente, la acción ética es:',
    options: [
      { letter: 'A', text: 'Ocultarla para no retrasar el cronograma pactado.', isCorrect: false },
      { letter: 'B', text: 'Reportar el fallo de seguridad y evaluar el riesgo con el equipo.', isCorrect: true },
      { letter: 'C', text: 'Dejarla para un parche posterior sin avisar a los usuarios.', isCorrect: false },
      { letter: 'D', text: 'Borrar los registros de prueba.', isCorrect: false },
    ],
  },
  {
    id: 4,
    question: 'En el contexto legal y ético, el consentimiento del usuario para recopilar sus datos debe ser:',
    options: [
      { letter: 'A', text: 'Implícito y obligatorio para usar cualquier función básica.', isCorrect: false },
      { letter: 'B', text: 'Libre, informado, específico e inequívoco.', isCorrect: true },
      { letter: 'C', text: 'Oculto en términos legales inaccesibles.', isCorrect: false },
      { letter: 'D', text: 'Revocable solo mediante trámite presencial.', isCorrect: false },
    ],
  },
  {
    id: 5,
    question: 'El principio de transparencia algorítmica implica que:',
    options: [
      { letter: 'A', text: 'Cualquier usuario puede alterar la base de datos sin restricciones.', isCorrect: false },
      { letter: 'B', text: 'Se debe poder auditar y comprender cómo los algoritmos toman decisiones.', isCorrect: true },
      { letter: 'C', text: 'El código de la aplicación debe ser siempre secreto y no verificable.', isCorrect: false },
      { letter: 'D', text: 'No se requieren pruebas de sesgo en modelos de IA.', isCorrect: false },
    ],
  },
];

function QuizGameContent() {
  const searchParams = useSearchParams();
  const modo = searchParams.get('modo');
  const nivel = searchParams.get('nivel');

  // Si no se especificó modo ni nivel, mostramos la pantalla de selección de ámbito de Etapa 6.2
  const hasScope = Boolean(modo || nivel);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [selectedAnswers, setSelectedAnswers] = React.useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = React.useState(false);

  // Helper para reiniciar
  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsFinished(false);
  };

  if (!hasScope) {
    return <ScopeSelectionView gameType="quiz" />;
  }

  const currentQ = QUIZ_QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUIZ_QUESTIONS.length - 1;
  const currentAnswer = selectedAnswers[currentQ.id];

  // Calcular puntaje
  const calculateScore = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      const selected = selectedAnswers[q.id];
      const correct = q.options.find((opt) => opt.isCorrect)?.letter;
      if (selected === correct) score++;
    });
    return score;
  };

  const handleSelectOption = (letter: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: letter,
    }));
  };

  const handleNext = () => {
    if (!currentAnswer) return;
    if (isLastQuestion) {
      setIsFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const scopeLabel = nivel ? `NIVEL ${nivel}` : 'GENERAL';

  // ─────────────────────────────────────────────────────────────
  // PANTALLAS DE RESULTADO (APROBADO / REPROBADO)
  // ─────────────────────────────────────────────────────────────
  if (isFinished) {
    const score = calculateScore();
    const isApproved = score >= 4;

    return (
      <div className="w-full flex flex-col gap-8 pb-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
          <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
            Juegos
          </Link>
          <span>&gt;</span>
          <span className="text-[#17191B] font-semibold">Quiz repaso</span>
        </nav>

        {/* Encabezado Principal */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
            Juegos de Repaso
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
            {isApproved ? '¡Un gran paso en tu aprendizaje!' : 'Un intento más, una oportunidad más'}
          </h1>
          <p className="text-base text-[#6B7280]">
            {isApproved
              ? 'Tus conocimientos siguen creciendo con cada actividad.'
              : 'Revisa lo que aprendiste y vuelve a intentarlo.'}
          </p>
        </div>

        {/* Contenedor del Resultado */}
        <div className="w-full bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Columna Izquierda: Información del Desempeño */}
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            {/* Badge de Estado */}
            {isApproved ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#ECF8F1] text-[#258B52] border border-[#35C575]/20">
                <svg className="w-3.5 h-3.5 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                ¡Completado!
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F2] text-[#A84E4E] border border-[#A84E4E]/20">
                <svg className="w-3.5 h-3.5 text-[#A84E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Sin aprobar
              </span>
            )}

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17191B]">
              {isApproved ? '¡Repaso completado!' : '¡Casi lo logras!'}
            </h2>

            <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed max-w-lg">
              {isApproved
                ? `¡Buen repaso! Obtuviste ${score} de 5 aciertos. Al superar esta modalidad por primera vez, recibes +20 XP.`
                : `Esta partida no alcanzó el objetivo (${score} de 5 aciertos, mínimo 4). Puedes practicar otra vez sin gastar energía.`}
            </p>

            {/* Badges de Métricas */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-lg mt-2">
              {/* Badge 1: Resultado */}
              <div
                className={`p-4 rounded-2xl flex flex-col gap-1 border ${
                  isApproved
                    ? 'bg-[#ECF8F1]/60 border-[#35C575]/20'
                    : 'bg-[#FDF2F2]/60 border-[#A84E4E]/20'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {isApproved ? (
                    <svg className="w-4 h-4 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-[#A84E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                  <span className={`text-xs font-bold ${isApproved ? 'text-[#258B52]' : 'text-[#A84E4E]'}`}>
                    {isApproved ? 'Aprobado' : 'Sin aprobar'}
                  </span>
                </div>
                <span className="text-[11px] text-[#6B7280]">Resultado</span>
              </div>

              {/* Badge 2: XP */}
              <div className="p-4 rounded-2xl bg-[#ECF8F1]/60 border border-[#35C575]/20 flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  <span className="text-xs font-bold text-[#17191B]">
                    {isApproved ? '+20 XP' : '0 XP'}
                  </span>
                </div>
                <span className="text-[11px] text-[#6B7280]">Primera vez</span>
              </div>

              {/* Badge 3: Consumo de energía */}
              <div className="p-4 rounded-2xl bg-[#ECF8F1]/60 border border-[#35C575]/20 flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#35C575]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs font-bold text-[#17191B]">0 energía</span>
                </div>
                <span className="text-[11px] text-[#6B7280]">Consumo</span>
              </div>
            </div>

            <p className="text-xs text-[#6B7280] mt-2">
              {isApproved ? 'El siguiente aprendizaje te espera.' : 'Puedes lograrlo a tu ritmo.'}
            </p>

            {/* CTA Botones */}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 bg-[#17191B] text-white text-sm font-semibold py-3.5 px-7 rounded-full hover:bg-[#2A2E33] transition-colors shadow-sm cursor-pointer"
              >
                {isApproved ? 'Jugar otra vez' : 'Volver a intentar'}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <Link
                href="/juegos"
                className="inline-flex items-center gap-2 bg-white text-[#17191B] border border-[#F0F1F2] text-sm font-semibold py-3.5 px-6 rounded-full hover:bg-[#F5F6F7] transition-colors shadow-2xs"
              >
                Volver al menú de juegos
              </Link>
            </div>
          </div>

          {/* Columna Derecha: Tapi Celebrando o Animando con Bocadillo */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative min-h-[340px]">
            <div className="w-full text-center lg:text-left mb-2">
              <h3 className="text-lg font-bold text-[#258B52]">
                {isApproved ? '¡Qué bien lo hiciste!' : '¡No te rindas!'}
              </h3>
              <p className="text-xs text-[#6B7280] mt-0.5">
                {isApproved ? 'Tapi celebra tus avances contigo.' : 'Cada intento te ayuda a aprender.'}
              </p>
            </div>

            {/* Bocadillo de diálogo de Tapi */}
            <div className="relative self-end mr-4 mb-2 z-20">
              <div className="bg-[#ECF8F1] border border-[#35C575]/30 text-[#17191B] font-bold text-xs py-2 px-3.5 rounded-2xl shadow-sm">
                {isApproved ? (
                  <>
                    ¡Excelente! <br />
                    <span className="font-normal text-[#258B52]">Sigue repasando.</span>
                  </>
                ) : (
                  <>¡Vamos otra vez!</>
                )}
              </div>
              {/* Cola del bocadillo */}
              <div className="w-3 h-3 bg-[#ECF8F1] border-r border-b border-[#35C575]/30 transform rotate-45 absolute -bottom-1.5 right-6" />
            </div>

            {/* Ilustración de Tapi */}
            <div className="relative w-56 h-56 flex items-center justify-center">
              <div className="absolute inset-0 bg-[#ECF8F1] rounded-full scale-95 pointer-events-none" />
              <Image
                src={isApproved ? '/tapi/tapi_logro.png' : '/tapi/tapi_saludando.png'}
                alt="Tapi animándote"
                width={224}
                height={224}
                className="w-full h-full object-contain relative z-10 select-none drop-shadow-sm"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // PANTALLA DE JUEGO ACTIVO: "Desktop · Repaso · Quiz general.png"
  // ─────────────────────────────────────────────────────────────
  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
          Juegos
        </Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Repaso</span>
      </nav>

      {/* Encabezado Principal */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          REPASO · {scopeLabel}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Quiz de repaso
        </h1>
        <p className="text-base text-[#6B7280]">
          Responde cada pregunta y revisa tus decisiones antes de finalizar.
        </p>
      </div>

      {/* Grid del Juego: Pregunta (Izquierda) + Recordatorio Tapi (Derecha) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Tarjeta de la Pregunta y Opciones */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[480px]">
          <div>
            {/* Indicador de Pregunta y Barra de Progreso */}
            <div className="flex flex-col gap-2 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
                PREGUNTA {String(currentIndex + 1).padStart(2, '0')} / {String(QUIZ_QUESTIONS.length).padStart(2, '0')}
              </span>
              <div className="w-full h-1.5 bg-[#F0F1F2] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#35C575] rounded-full transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Texto de la Pregunta */}
            <h2 className="text-xl sm:text-2xl font-bold text-[#17191B] leading-snug mb-8">
              {currentQ.question}
            </h2>

            {/* Opciones A, B, C, D */}
            <div className="flex flex-col gap-3">
              {currentQ.options.map((option) => {
                const isSelected = currentAnswer === option.letter;
                return (
                  <button
                    key={option.letter}
                    type="button"
                    onClick={() => handleSelectOption(option.letter)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center gap-4 transition-all duration-150 ${
                      isSelected
                        ? 'border-[#35C575] bg-[#ECF8F1] shadow-sm'
                        : 'border-[#F0F1F2] bg-white hover:border-[#35C575]/40 hover:bg-[#F9FAF9]'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#C6ECD6] text-[#258B52]'
                          : 'bg-[#F5F6F7] text-[#4B5563]'
                      }`}
                    >
                      {option.letter}
                    </div>
                    <span className="text-sm font-medium text-[#17191B] leading-relaxed">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Botón CTA: Continuar */}
          <div className="flex justify-end mt-8 pt-4 border-t border-[#F5F6F7]">
            <button
              type="button"
              disabled={!currentAnswer}
              onClick={handleNext}
              className={`inline-flex items-center gap-2 text-sm font-semibold py-3.5 px-8 rounded-full transition-all duration-200 ${
                currentAnswer
                  ? 'bg-[#17191B] text-white hover:bg-[#2A2E33] shadow-sm cursor-pointer'
                  : 'bg-[#E9EAEC] text-[#9CA3AF] cursor-not-allowed'
              }`}
            >
              {isLastQuestion ? 'Finalizar quiz' : 'Continuar'}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Columna Derecha: Tarjeta Recordatorio con Tapi */}
        <div className="lg:col-span-4 bg-[#ECF8F1] rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[480px] relative overflow-hidden border border-[#D5EFE0]/60">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              Recuerda
            </span>
            <h3 className="text-xl font-extrabold text-[#17191B] mt-3 leading-snug">
              La ética está en las decisiones y sus consecuencias.
            </h3>

            {/* Metas y Reglas */}
            <div className="flex flex-col gap-2.5 mt-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#258B52]">
                <svg className="w-4 h-4 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Para aprobar: 4 de 5</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#258B52]">
                <svg className="w-4 h-4 text-[#35C575]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                <span>Sin consumo de energía</span>
              </div>
            </div>
          </div>

          {/* Tapi saludando en círculo suave */}
          <div className="flex justify-center items-center mt-6">
            <div className="relative w-44 h-44 rounded-full bg-[#C6ECD6]/50 flex items-center justify-center">
              <Image
                src="/tapi/tapi_saludando.png"
                alt="Tapi acompañándote en el repaso"
                width={176}
                height={176}
                className="w-full h-full object-contain relative z-10 select-none drop-shadow-sm"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuizRepasoPage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-[#6B7280]">Cargando Quiz de Repaso...</div>}>
      <QuizGameContent />
    </React.Suspense>
  );
}
