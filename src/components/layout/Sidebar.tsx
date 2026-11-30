'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';

export interface NavItem {
  label: string;
  href: string;
  icon: (isActive: boolean) => React.ReactNode;
}

const navItems: NavItem[] = [
  {
    label: 'Inicio',
    href: '/inicio',
    icon: (active) => (
      <svg
        className={cn('w-5 h-5 shrink-0 transition-colors', active ? 'text-primary' : 'text-text-secondary')}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
  },
  {
    label: 'Lecciones',
    href: '/niveles',
    icon: (active) => (
      <svg
        className={cn('w-5 h-5 shrink-0 transition-colors', active ? 'text-primary' : 'text-text-secondary')}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
  {
    label: 'Juegos',
    href: '/juegos',
    icon: (active) => (
      <svg
        className={cn('w-5 h-5 shrink-0 transition-colors', active ? 'text-primary' : 'text-text-secondary')}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    label: 'Mis Insignias',
    href: '/insignias',
    icon: (active) => (
      <svg
        className={cn('w-5 h-5 shrink-0 transition-colors', active ? 'text-primary' : 'text-text-secondary')}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
  },
  {
    label: 'Mi Perfil',
    href: '/perfil',
    icon: (active) => (
      <svg
        className={cn('w-5 h-5 shrink-0 transition-colors', active ? 'text-primary' : 'text-text-secondary')}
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
    ),
  },
];

export interface SidebarProps {
  className?: string;
  onItemClick?: () => void;
}

/**
 * Menú Lateral / Sidebar de Escritorio oficial de ÉticaDev.
 * Gestiona la navegación primaria y resalta la ruta activa según el diseño de Figma.
 */
export const Sidebar: React.FC<SidebarProps> = ({ className, onItemClick }) => {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'w-64 shrink-0 bg-surface border-r border-border flex flex-col justify-between select-none',
        'h-[calc(100vh-4rem)] sticky top-16 p-4',
        className
      )}
    >
      {/* Navegación Principal */}
      <nav className="flex flex-col gap-1.5" aria-label="Navegación principal">
        {navItems.map((item) => {
          // Detectar si la ruta actual coincide o es hija de este enlace
          const isActive =
            pathname === item.href ||
            (item.href !== '/inicio' && pathname.startsWith(item.href)) ||
            (item.href === '/niveles' && pathname.startsWith('/lecciones'));

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onItemClick}
              className={cn(
                'flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-150',
                'outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isActive
                  ? 'bg-primary-soft text-primary-dark shadow-sm font-bold'
                  : 'text-text-secondary hover:text-text-primary hover:bg-neutral-disabled/40'
              )}
            >
              {item.icon(isActive)}
              <span>{item.label}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-4 rounded-full bg-primary" aria-hidden="true" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Pie de Sidebar con enlaces legales informativos */}
      <div className="pt-4 border-t border-border flex flex-col gap-2 text-xs text-text-secondary px-2">
        <div className="flex items-center justify-between text-[11px]">
          <Link href="/privacidad" className="hover:text-text-primary hover:underline">
            Aviso de Privacidad
          </Link>
          <span>•</span>
          <Link href="/terminos" className="hover:text-text-primary hover:underline">
            Términos
          </Link>
        </div>
        <p className="text-[10px] text-text-secondary/70">
          ÉticaDev v1.0 • Formación TI
        </p>
      </div>
    </aside>
  );
};

Sidebar.displayName = 'Sidebar';
