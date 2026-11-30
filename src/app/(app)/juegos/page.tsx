'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface GameCardProps {
  title: string;
  description: string;
  meta: string;
  href: string;
  icon: React.ReactNode;
}

function GameCard({ title, description, meta, href, icon }: GameCardProps) {
  return (
    <Link
      href={href}
      className="group bg-white rounded-2xl border border-[#F0F1F2] p-6 shadow-sm hover:shadow-md hover:border-[#35C575]/40 transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        {/* Cabecera de la tarjeta: Icono temático y Botón flecha */}
        <div className="flex items-start justify-between">
          <div className="w-12 h-12 rounded-xl bg-[#ECF8F1] text-[#35C575] flex items-center justify-center transition-colors group-hover:bg-[#E0F4E8]">
            {icon}
          </div>
          <div className="w-9 h-9 rounded-full bg-[#F5F6F7] text-[#6B7280] flex items-center justify-center transition-all duration-200 group-hover:bg-[#35C575] group-hover:text-white group-hover:translate-x-0.5 shadow-sm">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Título y descripción */}
        <h3 className="text-xl font-bold text-[#17191B] mt-5 group-hover:text-[#258B52] transition-colors">
          {title}
        </h3>
        <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Meta información al pie */}
      <div className="mt-6 pt-4 border-t border-[#F5F6F7] flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#35C575]" />
        <span className="text-xs font-semibold text-[#35C575]">
          {meta}
        </span>
      </div>
    </Link>
  );
}

export default function JuegosPage() {
  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB
      ───────────────────────────────────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/juegos" className="hover:text-[#17191B] transition-colors">
          Juegos
        </Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Menú de Juegos</span>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. CABECERA PRINCIPAL CON MENSAJE DE ENERGÍA
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
            Juegos de Repaso
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECF8F1] text-[#258B52] border border-[#35C575]/20">
            <svg className="w-3 h-3 text-[#35C575]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            Sin consumo de energía
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Aprender también es practicar
        </h1>
        <p className="text-base text-[#6B7280]">
          Tres maneras de fortalecer tus conocimientos sin gastar energía.
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. BANNER DESTACADO CON TAPI
      ───────────────────────────────────────────────────────────── */}
      <div className="w-full rounded-2xl bg-[#ECF8F1] border border-[#D5EFE0] p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-start gap-2 z-10 max-w-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
            Repasa lo que ya sabes
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17191B]">
            Elige cómo quieres jugar
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
            Puedes repasar todas tus lecciones completadas o seleccionar un nivel.
          </p>
        </div>

        {/* Mascota Tapi saludando */}
        <div className="relative w-44 h-44 sm:w-52 sm:h-52 shrink-0 flex items-center justify-center -mb-4 md:-mb-8 md:-mr-4">
          <div className="absolute inset-0 bg-[#35C575]/10 rounded-full blur-xl scale-75 pointer-events-none" />
          <Image
            src="/tapi/tapi_saludando.png"
            alt="Tapi saludando amistosamente"
            width={208}
            height={208}
            className="w-full h-full object-contain relative z-10 drop-shadow-sm select-none"
            priority
          />
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. SECCIÓN DE JUEGOS DISPONIBLES
      ───────────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-[#17191B]">
          Elige tu juego
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tarjeta 1: Quiz */}
          <GameCard
            title="Quiz"
            description="Preguntas rápidas para recordar y aplicar tus conocimientos."
            meta="5 preguntas · Mínimo 4/5"
            href="/juegos/seleccion?tipo=quiz"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h.01M12 16h.01M10 11a2 2 0 113.8 0c-.4.6-.8 1-1.3 1.5-.3.3-.5.5-.5 1" />
              </svg>
            }
          />

          {/* Tarjeta 2: Sopa de letras */}
          <GameCard
            title="Sopa de letras"
            description="Busca los conceptos importantes de las lecciones que completaste."
            meta="6 palabras por partida"
            href="/juegos/seleccion?tipo=sopa"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <rect x="3" y="3" width="18" height="18" rx="3" strokeWidth={2} />
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 8h2m-1-1v4M14 7v5m0-3h2a1 1 0 010 2h-2M8 15h2a1.5 1.5 0 010 3H8v-3z" />
                <circle cx="16" cy="16" r="3" strokeWidth={2} />
                <path strokeLinecap="round" d="M18.5 18.5L21 21" strokeWidth={2} />
              </svg>
            }
          />

          {/* Tarjeta 3: Ahorcado */}
          <GameCard
            title="Ahorcado"
            description="Usa pistas y adivina palabras relacionadas con la ética en TI."
            meta="5 palabras · Mínimo 3/5"
            href="/juegos/seleccion?tipo=ahorcado"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 20h8M8 20V4h6v2M14 6v3" />
                <circle cx="14" cy="11" r="2" strokeWidth={2} />
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 13v4m-2-3l2-1 2 1m-3 4l1 3m1-3l1 3" />
              </svg>
            }
          />
        </div>
      </section>
    </div>
  );
}
