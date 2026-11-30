'use client';

import * as React from 'react';
import Link from 'next/link';
import { EnergyMeter } from '@/components/education/EnergyMeter';
import { cn } from '@/lib/utils/cn';

export interface NavbarProps {
  userName?: string;
  xp?: number;
  energy?: number;
  maxEnergy?: number;
  onMenuToggle?: () => void;
  className?: string;
}

/**
 * Barra de Navegación Superior (Header) oficial de ÉticaDev.
 * Incluye branding, medidor compacto de energía, contador de XP y acceso rápido al perfil.
 */
export const Navbar: React.FC<NavbarProps> = ({
  userName = 'Estudiante TI',
  xp = 0,
  energy = 4,
  maxEnergy = 4,
  onMenuToggle,
  className,
}) => {
  // Obtener inicial para el avatar
  const userInitial = userName.trim().charAt(0).toUpperCase() || 'U';

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full h-16',
        'bg-surface/90 backdrop-blur-md border-b border-border',
        'px-4 sm:px-6 lg:px-8 flex items-center justify-between',
        className
      )}
    >
      {/* Lado Izquierdo: Botón Menú Móvil + Logotipo */}
      <div className="flex items-center gap-3">
        {onMenuToggle && (
          <button
            type="button"
            onClick={onMenuToggle}
            className="p-2 -ml-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-neutral-disabled/40 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Abrir menú de navegación"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}

        <Link
          href="/inicio"
          className="flex items-center gap-2 group outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
        >
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white font-black text-base shadow-sm group-hover:scale-105 transition-transform">
            É
          </div>
          <span className="font-extrabold text-lg text-text-primary tracking-tight">
            Ética<span className="text-primary">Dev</span>
          </span>
        </Link>
      </div>

      {/* Lado Derecho: Estado de Juego (Energía, XP) y Perfil */}
      <div className="flex items-center gap-2.5 sm:gap-4">
        {/* Medidor Compacto de Energía */}
        <EnergyMeter currentEnergy={energy} maxEnergy={maxEnergy} compact />

        {/* Contador de XP */}
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-badge-bg border border-border text-xs sm:text-sm font-semibold text-primary-dark select-none"
          title={`${xp} Puntos de Experiencia`}
        >
          {/* Icono de Estrella XP */}
          <svg
            className="h-4 w-4 text-primary fill-primary"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          <span>{xp} XP</span>
        </div>

        {/* Acceso Rápido al Perfil */}
        <Link
          href="/perfil"
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-neutral-disabled/40 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary"
          title="Ver mi perfil"
        >
          <div className="w-8 h-8 rounded-full bg-primary-soft text-primary-dark font-bold text-xs flex items-center justify-center border border-primary/20 shrink-0">
            {userInitial}
          </div>
          <span className="hidden md:inline-block text-xs font-semibold text-text-primary max-w-[120px] truncate">
            {userName}
          </span>
        </Link>
      </div>
    </header>
  );
};

Navbar.displayName = 'Navbar';
