'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { EditNameModal } from '@/features/profile/EditNameModal';
import { DeleteAccountModal } from '@/features/profile/DeleteAccountModal';
import { ArcoRequestModal } from '@/features/legal/ArcoRequestModal';

export default function MiPerfilPage() {
  const [studentName, setStudentName] = React.useState('César');
  const [isEditNameOpen, setIsEditNameOpen] = React.useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [isArcoOpen, setIsArcoOpen] = React.useState(false);
  const studentEmail = 'cesar.estudiante@eticadev.edu.mx';
  const studentAge = 24;

  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB
      ───────────────────────────────────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <span className="text-[#6B7280]">Mi perfil</span>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Mi perfil</span>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. CABECERA PRINCIPAL
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          MI CUENTA
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Tu perfil de aprendizaje
        </h1>
        <p className="text-base text-[#6B7280]">
          Consulta tus avances, insignias y preferencias.
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. TARJETA PRINCIPAL DE USUARIO
      ───────────────────────────────────────────────────────────── */}
      <div className="w-full bg-white rounded-3xl border border-[#F0F1F2] p-5 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6 overflow-hidden">
        <div className="flex items-start sm:items-center gap-3.5 sm:gap-5 w-full min-w-0">
          {/* Avatar con foto / inicial */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-gradient-to-tr from-[#35C575] to-[#258B52] p-0.5 shadow-sm shrink-0 flex items-center justify-center mt-0.5 sm:mt-0">
            <div className="w-full h-full rounded-full bg-[#17191B] flex items-center justify-center text-white text-xl sm:text-2xl font-black">
              {studentName.charAt(0)}
            </div>
          </div>

          {/* Datos del Usuario y Badges Inmutables */}
          <div className="flex flex-col gap-1 min-w-0 flex-1">
            <h2 className="text-xl sm:text-2xl font-black text-[#17191B] tracking-tight truncate">
              {studentName}
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] truncate">
              Cuenta personal de ÉticaDev
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-2 w-full min-w-0">
              {/* Correo Inmutable (Truncado adaptativo sin desbordar el recuadro blanco) */}
              <div
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-[#F5F6F7] text-[#4B5563] border border-[#E5E7EB] max-w-full min-w-0"
                title={studentEmail}
              >
                <svg className="w-3.5 h-3.5 text-[#6B7280] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="truncate max-w-[130px] xs:max-w-[170px] sm:max-w-[260px] md:max-w-none">
                  {studentEmail}
                </span>
                <span className="text-[10px] text-[#9CA3AF] font-bold uppercase shrink-0">
                  (Inmutable)
                </span>
              </div>

              {/* Edad Inmutable */}
              <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-[#F5F6F7] text-[#4B5563] border border-[#E5E7EB] shrink-0">
                <span>{studentAge} años</span>
                <span className="text-[10px] text-[#9CA3AF] font-bold uppercase">
                  (Inmutable)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Botón Editar nombre */}
        <button
          type="button"
          onClick={() => setIsEditNameOpen(true)}
          className="bg-[#ECF8F1] text-[#258B52] border border-[#35C575]/20 font-semibold text-xs sm:text-sm px-6 py-3 rounded-full hover:bg-[#E0F4E8] transition-colors inline-flex items-center justify-center gap-2 w-full md:w-auto shrink-0 cursor-pointer"
        >
          Editar nombre
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. RESUMEN: MI PROGRESO, ENERGÍA, MIS INSIGNIAS
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tarjeta 1: Mi progreso */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-[#17191B]">
            Mi progreso
          </span>
          <div className="bg-white rounded-2xl border border-[#F0F1F2] p-4 sm:p-5 shadow-xs flex items-center justify-between gap-2 sm:gap-3 h-full overflow-hidden">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#F5F6F7] text-[#17191B] flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <div>
                <span className="text-sm font-black text-[#17191B] block">600</span>
                <span className="text-[11px] text-[#6B7280]">Puntos</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#F5F6F7] text-[#17191B] flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <span className="text-sm font-black text-[#17191B] block">3</span>
                <span className="text-[11px] text-[#6B7280]">Insignias</span>
              </div>
            </div>

            <Link href="/niveles" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-[#ECF8F1] text-[#258B52] font-black text-xs flex items-center justify-center border border-[#35C575]/20">
                4/16
              </div>
              <div className="hidden sm:block">
                <span className="text-[11px] text-[#35C575] font-semibold flex items-center gap-0.5">
                  Mi avance &gt;
                </span>
                <span className="text-[10px] text-[#6B7280] block">Lecciones</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Tarjeta 2: Energía */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-[#17191B]">
            Energía
          </span>
          <div className="bg-white rounded-2xl border border-[#F0F1F2] p-4 sm:p-5 shadow-xs flex items-center justify-between gap-3 h-full">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#35C575]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                <span className="text-xs font-bold text-[#17191B]">Energía ⓘ</span>
              </div>

              {/* Píldoras de batería */}
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-2.5 h-5 rounded-full bg-[#35C575]" />
                <div className="w-2.5 h-5 rounded-full bg-[#35C575]" />
                <div className="w-2.5 h-5 rounded-full bg-[#35C575]" />
                <div className="w-2.5 h-5 rounded-full bg-[#E5E7EB]" />
              </div>

              <span className="text-[10px] text-[#6B7280] mt-1">
                +1 en 2 h 15 min
              </span>
            </div>

            {/* Tapi con bocadillo */}
            <div className="flex items-center gap-2">
              <div className="bg-[#ECF8F1] border border-[#35C575]/20 text-[#258B52] font-bold text-[10px] py-1.5 px-2.5 rounded-xl shadow-2xs">
                Te quedan 3 energías
              </div>
              <div className="relative w-12 h-12 shrink-0">
                <Image
                  src="/tapi/tapi_saludando.png"
                  alt="Tapi energía"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tarjeta 3: Mis insignias */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#17191B]">
              Mis insignias
            </span>
            <Link href="/insignias" className="text-xs text-[#35C575] font-semibold hover:underline">
              Ver todas &gt;
            </Link>
          </div>
          <div className="bg-white rounded-2xl border border-[#F0F1F2] p-4 shadow-xs flex items-center justify-around gap-2 h-full">
            {/* Insignia 1 */}
            <Link href="/insignias/primer-paso" className="flex flex-col items-center gap-1.5 group">
              <div className="w-10 h-10 rounded-full bg-[#ECF8F1] text-[#35C575] flex items-center justify-center group-hover:bg-[#E0F4E8] transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <span className="text-[10px] text-[#6B7280] font-medium text-center">Primer paso</span>
            </Link>

            {/* Insignia 2 */}
            <Link href="/insignias/raices-eticas" className="flex flex-col items-center gap-1.5 group">
              <div className="w-10 h-10 rounded-full bg-[#ECF8F1] text-[#35C575] flex items-center justify-center group-hover:bg-[#E0F4E8] transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-[10px] text-[#6B7280] font-medium text-center">Raíces éticas</span>
            </Link>

            {/* Insignia 3 */}
            <Link href="/insignias/respuesta-impecable" className="flex flex-col items-center gap-1.5 group">
              <div className="w-10 h-10 rounded-full bg-[#ECF8F1] text-[#35C575] flex items-center justify-center group-hover:bg-[#E0F4E8] transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <span className="text-[10px] text-[#6B7280] font-medium text-center">Respuesta impecable</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          5. OPCIONES DE CONFIGURACIÓN (TU CUENTA & DOCUMENTOS)
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* ── COLUMNA 1: Tu cuenta ── */}
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-bold text-[#17191B]">
            Tu cuenta
          </h3>

          <div className="flex flex-col gap-2.5">
            {/* 1. Editar nombre */}
            <button
              type="button"
              onClick={() => setIsEditNameOpen(true)}
              className="bg-[#F9FAF9] hover:bg-[#F0F1F2] border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#258B52] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#17191B] group-hover:text-[#258B52] transition-colors">
                  Editar nombre
                </span>
              </div>
              <svg className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* 2. Cambiar contraseña */}
            <Link
              href="/perfil/seguridad"
              className="bg-[#F9FAF9] hover:bg-[#F0F1F2] border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#4B5563] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#17191B] group-hover:text-[#258B52] transition-colors">
                  Cambiar contraseña
                </span>
              </div>
              <svg className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            {/* 3. Eliminar cuenta */}
            <button
              type="button"
              onClick={() => setIsDeleteOpen(true)}
              className="bg-[#FDF8F8] hover:bg-[#FCEFEF] border border-[#F5D5D5] rounded-2xl p-4 flex items-center justify-between transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#A84E4E] border border-[#F5D5D5] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#A84E4E]">
                  Eliminar cuenta
                </span>
              </div>
              <svg className="w-4 h-4 text-[#A84E4E] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── COLUMNA 2: Documentos y Solicitud ARCO ── */}
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-bold text-[#17191B]">
            Documentos
          </h3>

          <div className="flex flex-col gap-2.5">
            {/* 1. Términos y condiciones */}
            <Link
              href="/terminos"
              className="bg-[#F9FAF9] hover:bg-[#F0F1F2] border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#4B5563] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#17191B] group-hover:text-[#258B52] transition-colors">
                  Términos y condiciones
                </span>
              </div>
              <svg className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            {/* 2. Aviso de privacidad */}
            <Link
              href="/privacidad"
              className="bg-[#F9FAF9] hover:bg-[#F0F1F2] border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#4B5563] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#17191B] group-hover:text-[#258B52] transition-colors">
                  Aviso de privacidad
                </span>
              </div>
              <svg className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            {/* 3. Mis insignias */}
            <Link
              href="/insignias"
              className="bg-[#F9FAF9] hover:bg-[#F0F1F2] border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#4B5563] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#17191B] group-hover:text-[#258B52] transition-colors">
                  Mis insignias
                </span>
              </div>
              <svg className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            {/* 4. Solicitud de derechos ARCO */}
            <button
              type="button"
              onClick={() => setIsArcoOpen(true)}
              className="bg-[#F9FAF9] hover:bg-[#F0F1F2] border border-[#F0F1F2] rounded-2xl p-4 flex items-center justify-between transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#258B52] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#17191B] group-hover:text-[#258B52] transition-colors">
                  Solicitud Derechos ARCO
                </span>
              </div>
              <svg className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          6. MODALES DE PERFIL (EDITAR NOMBRE / ELIMINAR CUENTA)
      ───────────────────────────────────────────────────────────── */}
      <EditNameModal
        isOpen={isEditNameOpen}
        onClose={() => setIsEditNameOpen(false)}
        currentName={studentName}
        onSave={(newName) => setStudentName(newName)}
      />

      <DeleteAccountModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirmDelete={(pass) => {
          alert('Solicitud de eliminación de cuenta recibida.');
          setIsDeleteOpen(false);
        }}
      />

      <ArcoRequestModal
        isOpen={isArcoOpen}
        onClose={() => setIsArcoOpen(false)}
      />
    </div>
  );
}
