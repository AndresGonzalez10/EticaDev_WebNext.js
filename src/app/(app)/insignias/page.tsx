'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BADGES_CATALOG, BadgeItem } from '@/features/badges/badgesData';
import { BadgeIcon } from '@/features/badges/BadgeIcon';
import { BadgeDetailModal } from '@/features/badges/BadgeDetailModal';

export default function InsigniasPage() {
  const [selectedBadge, setSelectedBadge] = React.useState<BadgeItem | null>(null);

  const unlockedBadges = BADGES_CATALOG.filter((b) => b.isUnlocked);
  const lockedBadges = BADGES_CATALOG.filter((b) => !b.isUnlocked);
  const totalCount = BADGES_CATALOG.length;
  const unlockedCount = unlockedBadges.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB
      ───────────────────────────────────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <span className="text-[#6B7280]">Mis insignias</span>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Colección de insignias</span>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. CABECERA PRINCIPAL
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          TUS LOGROS
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Tu colección de insignias
        </h1>
        <p className="text-base text-[#6B7280]">
          Reconoce cada paso del recorrido y descubre los próximos desafíos.
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. BANNER DE PROGRESO DE LA COLECCIÓN CON TAPI
      ───────────────────────────────────────────────────────────── */}
      <div className="w-full rounded-3xl bg-[#ECF8F1] border border-[#D5EFE0] p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-start gap-2 z-10 w-full max-w-xl">
          <span className="text-xs font-bold text-[#258B52]">
            Tu colección
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-black text-[#17191B]">
              {unlockedCount} de {totalCount}
            </span>
          </div>
          <span className="text-xs text-[#6B7280] -mt-1 font-medium">
            Insignias desbloqueadas
          </span>

          {/* Barra de Progreso */}
          <div className="w-full h-2 bg-[#D5EFE0] rounded-full overflow-hidden mt-3 max-w-md">
            <div
              className="h-full bg-[#35C575] rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Mascota Tapi saludando en el banner */}
        <div className="relative w-40 h-40 sm:w-48 sm:h-48 shrink-0 flex items-center justify-center -mb-4 md:-mb-8 md:-mr-4">
          <div className="absolute inset-0 bg-[#35C575]/10 rounded-full blur-xl scale-75 pointer-events-none" />
          <Image
            src="/tapi/tapi_saludando.png"
            alt="Tapi celebrando tus insignias"
            width={192}
            height={192}
            className="w-full h-full object-contain relative z-10 select-none drop-shadow-sm"
            priority
          />
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. SECCIONES: OBTENIDAS Y POR CONSEGUIR
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ── COLUMNA IZQUIERDA: Obtenidas (3) ── */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-[#17191B]">
              Obtenidas · {unlockedCount}
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {unlockedBadges.map((badge) => (
              <button
                key={badge.id}
                type="button"
                onClick={() => setSelectedBadge(badge)}
                className="w-full bg-white rounded-2xl border border-[#F0F1F2] p-4 flex items-center justify-between gap-3 shadow-xs hover:shadow-sm hover:border-[#35C575]/40 transition-all text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#ECF8F1] text-[#35C575] flex items-center justify-center shrink-0 group-hover:bg-[#E0F4E8] transition-colors">
                    <BadgeIcon type={badge.iconType} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#17191B] group-hover:text-[#258B52] transition-colors">
                      {badge.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-0.5 leading-snug">
                      {badge.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="w-6 h-6 rounded-full bg-[#ECF8F1] text-[#35C575] flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── COLUMNA DERECHA: Por conseguir (7) ── */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-[#17191B]">
              Por conseguir · {lockedBadges.length}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {lockedBadges.map((badge) => (
              <button
                key={badge.id}
                type="button"
                onClick={() => setSelectedBadge(badge)}
                className="w-full bg-white rounded-2xl border border-[#F0F1F2] p-4 flex items-center justify-between gap-3 shadow-xs hover:shadow-sm hover:border-[#CBD5E1] transition-all text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#F5F6F7] text-[#9CA3AF] flex items-center justify-center shrink-0 group-hover:bg-[#E5E7EB] transition-colors">
                    <BadgeIcon type={badge.iconType} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#17191B]">
                      {badge.title}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-0.5 leading-snug">
                      {badge.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="text-[#9CA3AF] shrink-0 pr-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          5. MODAL DE DETALLE DE INSIGNIA (OBTENIDA / BLOQUEADA)
      ───────────────────────────────────────────────────────────── */}
      <BadgeDetailModal
        badge={selectedBadge}
        isOpen={Boolean(selectedBadge)}
        onClose={() => setSelectedBadge(null)}
      />
    </div>
  );
}
