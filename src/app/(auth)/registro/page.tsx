'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';

export default function RegisterPage() {
  const router = useRouter();

  // Estados del formulario
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [age, setAge] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [acceptedTerms, setAcceptedTerms] = React.useState(false);

  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validaciones básicas de maquetado
    if (!name.trim() || !email.trim() || !age || !password || !confirmPassword) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    const numAge = parseInt(age, 10);
    if (isNaN(numAge) || numAge < 18) {
      setError('Debes ser mayor de 18 años para registrarte conforme a los términos.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    if (!acceptedTerms) {
      setError('Debes aceptar los Términos y Condiciones y el Aviso de Privacidad.');
      return;
    }

    setIsLoading(true);
    // Simulación de navegación para maquetado
    setTimeout(() => {
      setIsLoading(false);
      router.push('/inicio');
    }, 400);
  };

  return (
    <div className="w-full max-w-6xl min-h-[680px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* ─────────────────────────────────────────────────────────────
          COLUMNA IZQUIERDA: Marca, Ilustración de Tapi y Slogan
      ───────────────────────────────────────────────────────────── */}
      <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left relative">
        {/* Logotipo Superior */}
        <Link href="/" className="inline-flex items-center gap-2.5 mb-6 lg:mb-8 group">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white font-black text-lg shadow-sm group-hover:scale-105 transition-transform">
            É
          </div>
          <span className="font-extrabold text-2xl text-text-primary tracking-tight">
            Ética<span className="text-primary">Dev</span>
          </span>
        </Link>

        {/* Escenario Ilustrado con Colinas y Tapi Saludando */}
        <div className="relative w-full max-w-md mx-auto aspect-square flex flex-col items-center justify-center">
          {/* Fondo de Colinas Verdes Suaves */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden rounded-full bg-soft-green/60">
            <div className="absolute -bottom-8 w-80 h-64 bg-primary-soft rounded-[100px] blur-sm" />
            <div className="absolute -bottom-16 w-96 h-72 bg-soft-green rounded-full" />
          </div>

          {/* Mascota Tapi con brazos abiertos saludando */}
          <div className="relative z-10 -mt-2">
            <TapiMascotWeb mood="saludando" size={240} priority animate />
          </div>

          {/* Slogan Oficial de Registro */}
          <h2 className="relative z-10 text-xl sm:text-2xl font-black text-text-primary text-center leading-snug mt-4 px-4 max-w-sm">
            Aprende, comparte y <br />
            construye una comunidad <br />
            <span className="text-primary">digital más ética.</span>
          </h2>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          COLUMNA DERECHA: Tarjeta de Crear Cuenta (Figma)
      ───────────────────────────────────────────────────────────── */}
      <div className="lg:col-span-6 flex justify-center">
        <div className="w-full max-w-md bg-surface rounded-3xl shadow-card border border-border p-7 sm:p-9 flex flex-col justify-between">
          <div>
            {/* Título y Subtítulo */}
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
                Crear cuenta
              </h1>
              <p className="text-xs sm:text-sm text-text-secondary mt-1 font-medium">
                Regístrate para comenzar tu recorrido en ÉticaDev
              </p>
            </div>

            {/* Formulario */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              {/* 1. Nombre Completo */}
              <Input
                label="Nombre"
                placeholder="Ingresa tu nombre completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                leftIcon={
                  <svg
                    className="w-4 h-4 text-text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                }
              />

              {/* 2. Correo Electrónico */}
              <Input
                label="Correo electrónico"
                type="email"
                placeholder="Ingresa tu correo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                leftIcon={
                  <svg
                    className="w-4 h-4 text-text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                }
              />

              {/* 3. Edad (años) */}
              <Input
                label="Edad (años)"
                type="number"
                min="18"
                max="120"
                placeholder="Ingresa tu edad (18+)"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                leftIcon={
                  <svg
                    className="w-4 h-4 text-text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                }
              />

              {/* 4. Contraseña */}
              <Input
                label="Contraseña"
                type="password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                leftIcon={
                  <svg
                    className="w-4 h-4 text-text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                }
              />

              {/* 5. Confirmar Contraseña */}
              <Input
                label="Confirmar contraseña"
                type="password"
                placeholder="Confirma tu contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                leftIcon={
                  <svg
                    className="w-4 h-4 text-text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                }
              />

              {/* 6. Checkbox de Términos y Condiciones */}
              <div className="flex flex-col gap-1 pt-1">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-border text-primary focus:ring-primary/20 accent-primary"
                  />
                  <span className="text-xs text-text-secondary leading-tight">
                    He leído y acepto los Términos y Condiciones y el Aviso de Privacidad.
                  </span>
                </label>
                <div className="pl-6.5 text-[11px]">
                  <Link
                    href="/terminos"
                    target="_blank"
                    className="text-primary font-bold hover:underline"
                  >
                    Consultar ambos documentos
                  </Link>
                </div>
              </div>

              {/* Error si existe */}
              {error && (
                <p className="text-xs text-danger-account font-medium mt-1">
                  {error}
                </p>
              )}

              {/* Botón de Crear Cuenta (Estilo oscuro de Figma con flecha) */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 mt-2 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {isLoading ? (
                  <span>Creando cuenta...</span>
                ) : (
                  <>
                    <span>Crear cuenta</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Enlace de Regreso a Login */}
            <div className="flex items-center justify-center gap-2 mt-5 text-xs sm:text-sm text-text-secondary">
              <span>¿Ya tienes una cuenta?</span>
              <Link
                href="/login"
                className="text-primary font-bold hover:underline outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                Iniciar sesión
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
