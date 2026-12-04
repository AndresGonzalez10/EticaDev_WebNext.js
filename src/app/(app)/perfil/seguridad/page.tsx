'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ApiClientError, profileService } from '@/lib/api';

export default function CambiarContrasenaPage() {
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');

  const [showCurrent, setShowCurrent] = React.useState(false);
  const [showNew, setShowNew] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);

  const [error, setError] = React.useState('');
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Validaciones (el contrato exige mínimo 12 caracteres)
  const hasMinLength = newPassword.length >= 12;
  const hasNumberOrSymbol = /[\d!@#$%^&*(),.?":{}|<>]/.test(newPassword);
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const canSubmit = currentPassword.length > 0 && hasMinLength && hasNumberOrSymbol && passwordsMatch && !isSubmitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setError('Debes ingresar tu contraseña actual.');
      return;
    }
    if (!hasMinLength) {
      setError('La nueva contraseña debe tener al menos 12 caracteres.');
      return;
    }
    if (!hasNumberOrSymbol) {
      setError('La nueva contraseña debe incluir al menos un número o símbolo especial.');
      return;
    }
    if (!passwordsMatch) {
      setError('La confirmación de la contraseña no coincide.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    try {
      await profileService.changePassword({
        currentPassword,
        newPassword,
      });
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/perfil');
      }, 1000);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : 'No se pudo actualizar la contraseña.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB
      ───────────────────────────────────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/perfil" className="hover:text-[#17191B] transition-colors">
          Mi perfil
        </Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Cambiar contraseña</span>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. CABECERA PRINCIPAL
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          CONFIGURACIÓN DE CUENTA
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Cambiar contraseña
        </h1>
        <p className="text-base text-[#6B7280]">
          Mantén actualizados y protegidos tus datos de cuenta.
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. CONTENIDO: FORMULARIO (IZQ) Y CONSEJO DE TAPI (DER)
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Formulario de contraseña */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm flex flex-col justify-between min-h-[460px]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#17191B]">
                Información de cuenta
              </h2>
              <p className="text-sm text-[#6B7280] mt-1">
                Los cambios se guardarán en tu perfil.
              </p>
            </div>

            {/* Campo 1: Contraseña actual */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="current-pass" className="text-xs sm:text-sm font-semibold text-[#111527]">
                Contraseña actual
              </label>
              <div className="relative">
                <input
                  id="current-pass"
                  type={showCurrent ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => {
                    setCurrentPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="••••••••••"
                  className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAF9] px-4 py-3.5 pr-12 text-sm text-[#17191B] focus:bg-white focus:border-[#35C575] focus:outline-none focus:ring-2 focus:ring-[#35C575]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#17191B] transition-colors"
                >
                  {showCurrent ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Campo 2: Nueva contraseña */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="new-pass" className="text-xs sm:text-sm font-semibold text-[#111527]">
                Nueva contraseña
              </label>
              <div className="relative">
                <input
                  id="new-pass"
                  type={showNew ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="••••••••••"
                  className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAF9] px-4 py-3.5 pr-12 text-sm text-[#17191B] focus:bg-white focus:border-[#35C575] focus:outline-none focus:ring-2 focus:ring-[#35C575]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#17191B] transition-colors"
                >
                  {showNew ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Campo 3: Confirmar nueva contraseña */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirm-pass" className="text-xs sm:text-sm font-semibold text-[#111527]">
                Confirmar nueva contraseña
              </label>
              <div className="relative">
                <input
                  id="confirm-pass"
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="••••••••••"
                  className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAF9] px-4 py-3.5 pr-12 text-sm text-[#17191B] focus:bg-white focus:border-[#35C575] focus:outline-none focus:ring-2 focus:ring-[#35C575]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#17191B] transition-colors"
                >
                  {showConfirm ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Indicadores de Requisitos de Seguridad */}
            <div className="bg-[#F9FAF9] rounded-2xl p-4 border border-[#F0F1F2] flex flex-col gap-2 mt-1">
              <span className="text-xs font-bold text-[#17191B]">
                Requisitos de seguridad:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                {/* Requisito 1: Min 8 chars */}
                <div className={`flex items-center gap-1.5 ${hasMinLength ? 'text-[#258B52] font-semibold' : 'text-[#6B7280]'}`}>
                  <svg className={`w-3.5 h-3.5 shrink-0 ${hasMinLength ? 'text-[#35C575]' : 'text-[#9CA3AF]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Mín. 8 caracteres</span>
                </div>

                {/* Requisito 2: Número o símbolo */}
                <div className={`flex items-center gap-1.5 ${hasNumberOrSymbol ? 'text-[#258B52] font-semibold' : 'text-[#6B7280]'}`}>
                  <svg className={`w-3.5 h-3.5 shrink-0 ${hasNumberOrSymbol ? 'text-[#35C575]' : 'text-[#9CA3AF]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>1 número o símbolo</span>
                </div>

                {/* Requisito 3: Coinciden */}
                <div className={`flex items-center gap-1.5 ${passwordsMatch ? 'text-[#258B52] font-semibold' : 'text-[#6B7280]'}`}>
                  <svg className={`w-3.5 h-3.5 shrink-0 ${passwordsMatch ? 'text-[#35C575]' : 'text-[#9CA3AF]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Coinciden</span>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-xs text-[#A84E4E] font-medium">
                {error}
              </p>
            )}

            {isSuccess && (
              <div className="p-3.5 rounded-2xl bg-[#ECF8F1] border border-[#35C575]/30 text-[#258B52] text-xs font-semibold flex items-center gap-2">
                <svg className="w-4 h-4 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                ¡Contraseña actualizada con éxito! Redirigiendo a tu perfil...
              </div>
            )}

            {/* Botón CTA: Actualizar contraseña */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={!canSubmit}
                className={`text-sm font-semibold py-3.5 px-8 rounded-full inline-flex items-center gap-2 shadow-sm transition-all ${
                  canSubmit
                    ? 'bg-[#17191B] text-white hover:bg-[#2A2E33] cursor-pointer'
                    : 'bg-[#E9EAEC] text-[#9CA3AF] cursor-not-allowed'
                }`}
              >
                Actualizar contraseña
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Columna Derecha: Tarjeta de Consejo de Tapi */}
        <div className="lg:col-span-5 bg-[#ECF8F1] rounded-3xl p-8 flex flex-col justify-between min-h-[460px] border border-[#D5EFE0]/60">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              UN CONSEJO DE TAPI
            </span>
            <h2 className="text-2xl font-extrabold text-[#17191B] mt-2 leading-snug">
              Protege tu cuenta con una contraseña nueva y segura.
            </h2>
          </div>

          {/* Tapi en círculo verde */}
          <div className="flex justify-center items-center my-6">
            <div className="relative w-56 h-56 rounded-full bg-[#C6ECD6]/50 flex items-center justify-center">
              <Image
                src="/tapi/tapi_saludando.png"
                alt="Tapi cuidando la seguridad de tu cuenta"
                width={224}
                height={224}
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
