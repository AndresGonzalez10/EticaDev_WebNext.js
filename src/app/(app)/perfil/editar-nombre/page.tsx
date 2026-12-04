'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ApiClientError, profileService } from '@/lib/api';

export default function EditarNombrePage() {
  const router = useRouter();
  const [name, setName] = React.useState('');
  const [error, setError] = React.useState('');
  const [isSaved, setIsSaved] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);

  React.useEffect(() => {
    profileService
      .getMe()
      .then((me) => setName(me.name))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('El nombre no puede estar vacío.');
      return;
    }
    if (trimmed.length < 2) {
      setError('El nombre debe tener al menos 2 caracteres.');
      return;
    }
    if (trimmed.length > 120) {
      setError('El nombre no puede exceder 120 caracteres.');
      return;
    }

    setIsSaving(true);
    setError('');
    try {
      await profileService.updateName({ name: trimmed });
      setIsSaved(true);
      setTimeout(() => {
        router.push('/perfil');
        router.refresh();
      }, 700);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : 'No se pudo actualizar el nombre.'
      );
    } finally {
      setIsSaving(false);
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
        <span className="text-[#17191B] font-semibold">Editar nombre</span>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. CABECERA
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          CONFIGURACIÓN DE CUENTA
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Editar nombre
        </h1>
        <p className="text-base text-[#6B7280]">
          Mantén actualizados y protegidos tus datos de cuenta.
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. CONTENIDO: FORMULARIO (IZQ) Y CONSEJO DE TAPI (DER)
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Formulario de cuenta */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm flex flex-col justify-between min-h-[440px]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#17191B]">
                Información de cuenta
              </h2>
              <p className="text-sm text-[#6B7280] mt-1">
                Los cambios se guardarán en tu perfil.
              </p>
            </div>

            {/* Input Nombre completo */}
            <div className="flex flex-col gap-2 mt-2">
              <label htmlFor="nombre-input" className="text-xs sm:text-sm font-semibold text-[#111527]">
                Nombre completo
              </label>
              <input
                id="nombre-input"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAF9] px-4 py-3.5 text-sm text-[#17191B] focus:bg-white focus:border-[#35C575] focus:outline-none focus:ring-2 focus:ring-[#35C575]/20 transition-all"
              />
              {error && (
                <p className="text-xs text-[#A84E4E] font-medium mt-1">
                  {error}
                </p>
              )}
            </div>

            {/* Estado guardado */}
            {isSaved && (
              <div className="p-3.5 rounded-2xl bg-[#ECF8F1] border border-[#35C575]/30 text-[#258B52] text-xs font-semibold flex items-center gap-2">
                <svg className="w-4 h-4 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                ¡Cambios guardados con éxito! Redirigiendo a tu perfil...
              </div>
            )}

            {/* Botón CTA */}
            <div className="pt-4">
              <button
                type="submit"
                className="bg-[#17191B] text-white text-sm font-semibold py-3.5 px-8 rounded-full hover:bg-[#2A2E33] transition-colors inline-flex items-center gap-2 shadow-sm cursor-pointer"
              >
                Guardar cambios
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Columna Derecha: Tarjeta de Consejo de Tapi */}
        <div className="lg:col-span-5 bg-[#ECF8F1] rounded-3xl p-8 flex flex-col justify-between min-h-[440px] border border-[#D5EFE0]/60">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              UN CONSEJO DE TAPI
            </span>
            <h2 className="text-2xl font-extrabold text-[#17191B] mt-2">
              Tu nombre, tu espacio.
            </h2>
          </div>

          {/* Tapi en círculo verde */}
          <div className="flex justify-center items-center my-6">
            <div className="relative w-56 h-56 rounded-full bg-[#C6ECD6]/50 flex items-center justify-center">
              <Image
                src="/tapi/tapi_saludando.png"
                alt="Tapi saludando amistosamente"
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
