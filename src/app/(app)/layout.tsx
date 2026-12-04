'use client';

import * as React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { BottomNav } from '@/components/layout/BottomNav';
import { learningService } from '@/lib/api';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [navState, setNavState] = React.useState({
    userName: 'Estudiante',
    xp: 0,
    energy: 4,
    maxEnergy: 4,
  });

  React.useEffect(() => {
    let active = true;
    learningService
      .getHome()
      .then((home) => {
        if (!active) return;
        setNavState({
          userName: home.user?.name || 'Estudiante',
          xp: home.xp?.totalXp ?? 0,
          energy: home.energy?.current ?? 4,
          maxEnergy: home.energy?.maximum ?? 4,
        });
      })
      .catch(() => {
        // Silencioso en layout: cada vista maneja sus estados de error o redirección
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* 1. Barra de Navegación Superior fija */}
      <Navbar
        userName={navState.userName}
        xp={navState.xp}
        energy={navState.energy}
        maxEnergy={navState.maxEnergy}
        onMenuToggle={() => setIsMobileMenuOpen((prev) => !prev)}
      />

      {/* 2. Cuerpo Principal (Sidebar + Área de Contenido) */}
      <div className="flex-1 flex w-full">
        {/* Sidebar de Escritorio (Visible en pantallas medianas y grandes) */}
        <Sidebar className="hidden md:flex" />

        {/* Drawer Móvil Desplegable (Cuando el usuario presiona el menú hamburguesa) */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            {/* Backdrop oscuro */}
            <div
              className="fixed inset-0 bg-text-primary/40 backdrop-blur-sm transition-opacity"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
            {/* Contenido del Sidebar en Drawer */}
            <div className="relative w-72 max-w-[80vw] h-full bg-surface shadow-modal z-10">
              <Sidebar onItemClick={() => setIsMobileMenuOpen(false)} className="h-full border-r-0" />
            </div>
          </div>
        )}

        {/* 3. Área de Contenido Dinámico */}
        <main className="flex-1 w-full min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 pb-24 md:pb-10 max-w-7xl mx-auto">
          {children}
        </main>
      </div>

      {/* 4. Barra Inferior Táctil (Solo en Móviles < 768px) */}
      <BottomNav />
    </div>
  );
}
