'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';
import { ApiClientError, authService } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Por favor, ingresa tu correo y contraseña.');
      return;
    }

    setIsLoading(true);
    try {
      await authService.login({ email: trimmedEmail, password });

      const params = new URLSearchParams(window.location.search);
      const redirectTo = params.get('redirectTo');
      const safeTarget =
        redirectTo && redirectTo.startsWith('/') && !redirectTo.startsWith('//')
          ? redirectTo
          : '/inicio';

      router.push(safeTarget);
      router.refresh();
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError('No se pudo iniciar sesión. Intenta nuevamente.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-6xl min-h-[640px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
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

        {/* Escenario Ilustrado con Colinas y Tapi */}
        <div className="relative w-full max-w-md mx-auto aspect-square flex flex-col items-center justify-center">
          {/* Fondo de Colinas Verdes Suaves */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden rounded-full bg-soft-green/60">
            <div className="absolute -bottom-8 w-80 h-64 bg-primary-soft rounded-[100px] blur-sm" />
            <div className="absolute -bottom-16 w-96 h-72 bg-soft-green rounded-full" />
          </div>

          {/* Mascota Tapi Feliz */}
          <div className="relative z-10 -mt-2">
            <TapiMascotWeb mood="feliz" size={240} priority animate />
          </div>

          {/* Slogan Oficial */}
          <h2 className="relative z-10 text-xl sm:text-2xl font-black text-text-primary text-center leading-snug mt-4 px-4 max-w-sm">
            Tu aprendizaje continúa <br />
            con cada decisión <br />
            <span className="text-primary">más ética.</span>
          </h2>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          COLUMNA DERECHA: Tarjeta de Iniciar Sesión (Figma)
      ───────────────────────────────────────────────────────────── */}
      <div className="lg:col-span-6 flex justify-center">
        <div className="w-full max-w-md bg-surface rounded-3xl shadow-card border border-border p-7 sm:p-10 flex flex-col justify-between">
          <div>
            {/* Título y Subtítulo */}
            <div className="mb-7">
              <h1 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
                Iniciar sesión
              </h1>
              <p className="text-sm text-text-secondary mt-1.5 font-medium">
                Ingresa para continuar donde te quedaste.
              </p>
            </div>

            {/* Formulario */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Correo Electrónico */}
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

              {/* Contraseña */}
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

              {/* Error si existe */}
              {error && (
                <p className="text-xs text-danger-account font-medium mt-1">
                  {error}
                </p>
              )}

              {/* Botón de Iniciar Sesión (Estilo oscuro de Figma con flecha) */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 mt-3 rounded-full bg-text-primary text-white font-semibold text-sm hover:bg-black active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {isLoading ? (
                  <span>Iniciando sesión...</span>
                ) : (
                  <>
                    <span>Iniciar sesión</span>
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

            {/* Enlace a Registro */}
            <div className="flex items-center justify-center gap-2 mt-6 text-xs sm:text-sm text-text-secondary">
              <span>¿No tienes cuenta?</span>
              <Link
                href="/registro"
                className="text-primary font-bold hover:underline outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                Crear cuenta
              </Link>
            </div>
          </div>

          {/* Banner Informativo Inferior Verde Suave */}
          <div className="mt-8 p-4 rounded-2xl bg-soft-green border border-primary/20 flex flex-col gap-0.5">
            <span className="text-xs font-bold text-primary-dark">
              Aprender a tu ritmo, con propósito.
            </span>
            <span className="text-[11px] text-text-secondary">
              Lecciones y juegos educativos, sin anuncios.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
