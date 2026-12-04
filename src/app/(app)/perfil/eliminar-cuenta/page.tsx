'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ApiClientError, authService, profileService } from '@/lib/api';

export default function EliminarCuentaPage() {
  const router = useRouter();

  const [password, setPassword] = React.useState('');
  const [understood, setUnderstood] = React.useState(false);
  const [error, setError] = React.useState('');
  const [isDeleting, setIsDeleting] = React.useState(false);

  const canSubmit = password.length > 0 && understood && !isDeleting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setError('Debes ingresar tu contraseña actual para solicitar la eliminación.');
      return;
    }
    if (!understood) {
      setError('Debes confirmar que entiendes que perderás tu progreso.');
      return;
    }

    setIsDeleting(true);
    setError('');
    try {
      await profileService.requestAccountDeletion({
        currentPassword: password,
        acknowledgedConsequences: true,
      });
      await authService.logout();
      router.push('/login');
      router.refresh();
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : 'No se pudo procesar la eliminación de la cuenta.'
      );
      setIsDeleting(false);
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
        <span className="text-[#17191B] font-semibold">Eliminar cuenta</span>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. CABECERA PRINCIPAL
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          CONFIGURACIÓN DE CUENTA
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Eliminar cuenta
        </h1>
        <p className="text-base text-[#6B7280]">
          Lee atentamente antes de confirmar esta acción.
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. CONTENIDO: FORMULARIO (IZQ) Y ADVERTENCIA TAPI (DER)
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Tarjeta de Verificación */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm flex flex-col justify-between min-h-[460px]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#17191B]">
                Verifica tu identidad
              </h2>
              <p className="text-sm text-[#6B7280] mt-1">
                Ingresa tu contraseña actual para solicitar la eliminación.
              </p>
            </div>

            {/* Input Contraseña actual */}
            <div className="flex flex-col gap-2">
              <label htmlFor="delete-pass" className="text-xs sm:text-sm font-semibold text-[#111527]">
                Contraseña actual
              </label>
              <input
                id="delete-pass"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••••••••"
                className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAF9] px-4 py-3.5 text-sm text-[#17191B] focus:bg-white focus:border-[#A84E4E] focus:outline-none focus:ring-2 focus:ring-[#A84E4E]/20 transition-all"
              />
            </div>

            {/* Cuadro de Advertencia Peligro */}
            <div className="bg-[#FDF2F2] border border-[#FDE8E8] rounded-2xl p-4 flex items-start gap-3">
              <svg className="w-5 h-5 text-[#A84E4E] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Esta solicitud afectará tu cuenta, tus puntos y el progreso guardado. La eliminación de datos seguirá el Aviso de Privacidad.
              </p>
            </div>

            {/* Checkbox de confirmación */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none text-xs sm:text-sm text-[#17191B] font-medium">
              <input
                type="checkbox"
                checked={understood}
                onChange={(e) => {
                  setUnderstood(e.target.checked);
                  if (error) setError('');
                }}
                className="w-4 h-4 rounded text-[#A84E4E] focus:ring-[#A84E4E] border-[#D1D5DB]"
              />
              <span>Entiendo que perderé mi progreso.</span>
            </label>

            {error && (
              <p className="text-xs text-[#A84E4E] font-medium">
                {error}
              </p>
            )}

            {isDeleting && (
              <div className="p-3.5 rounded-2xl bg-[#FDF2F2] border border-[#A84E4E]/20 text-[#A84E4E] text-xs font-semibold flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Procesando eliminación de cuenta de forma segura...
              </div>
            )}

            {/* Botón CTA: Eliminar mi cuenta */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={!canSubmit || isDeleting}
                className={`text-sm font-semibold py-3.5 px-8 rounded-full inline-flex items-center gap-2 shadow-sm transition-all ${
                  canSubmit && !isDeleting
                    ? 'bg-[#ECF8F1] text-[#258B52] border border-[#35C575]/20 hover:bg-[#E0F4E8] cursor-pointer'
                    : 'bg-[#E9EAEC] text-[#9CA3AF] cursor-not-allowed'
                }`}
              >
                Eliminar mi cuenta
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Columna Derecha: Tarjeta de Advertencia Tapi */}
        <div className="lg:col-span-5 bg-[#FDF8F8] rounded-3xl p-8 flex flex-col justify-between min-h-[460px] border border-[#F5E6E6]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#A84E4E]">
              ANTES DE CONTINUAR
            </span>
            <h2 className="text-2xl font-extrabold text-[#17191B] mt-2 leading-snug">
              Esta decisión requiere confirmación.
            </h2>
          </div>

          {/* Tapi en círculo suave */}
          <div className="flex justify-center items-center my-6">
            <div className="relative w-56 h-56 rounded-full bg-[#F5E8E4]/60 flex items-center justify-center">
              <Image
                src="/tapi/tapi_saludando.png"
                alt="Tapi atento a tu confirmación"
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
