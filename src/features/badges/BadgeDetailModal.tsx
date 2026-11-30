'use client';

import * as React from 'react';
import Image from 'next/image';
import { BadgeItem } from './badgesData';
import { BadgeIcon } from './BadgeIcon';
import { Modal } from '@/components/ui/Modal';

export interface BadgeDetailModalProps {
  badge: BadgeItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BadgeDetailModal({ badge, isOpen, onClose }: BadgeDetailModalProps) {
  if (!badge) return null;

  const isUnlocked = badge.isUnlocked;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={true}
      size="xl"
      className="p-0 overflow-hidden max-w-4xl"
    >
      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* ──────────────────────────────────────────────────────────
            LADO IZQUIERDO: VITRINA GRÁFICA DE LA INSIGNIA
        ────────────────────────────────────────────────────────── */}
        <div className="lg:col-span-5 bg-[#F5F6F7]/70 rounded-3xl p-8 flex flex-col items-center justify-center text-center min-h-[360px]">
          <div
            className={`w-36 h-36 sm:w-44 sm:h-44 rounded-full flex items-center justify-center shadow-inner transition-transform duration-300 hover:scale-105 ${
              isUnlocked ? 'bg-[#D5EFE0] text-[#258B52]' : 'bg-[#ECEEF0] text-[#8C93A0]'
            }`}
          >
            {isUnlocked ? (
              <BadgeIcon type={badge.iconType} className="w-16 h-16 sm:w-20 sm:h-20" />
            ) : (
              <svg className="w-16 h-16 sm:w-20 sm:h-20 text-[#8C93A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            )}
          </div>

          <span
            className={`text-xs font-semibold mt-6 ${
              isUnlocked ? 'text-[#258B52]' : 'text-[#6B7280]'
            }`}
          >
            {isUnlocked ? 'Insignia obtenida' : 'Por conseguir'}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#17191B] mt-1">
            {badge.title}
          </h3>
        </div>

        {/* ──────────────────────────────────────────────────────────
            LADO DERECHO: INFORMACIÓN Y REQUISITOS
        ────────────────────────────────────────────────────────── */}
        <div className="lg:col-span-7 flex flex-col items-start gap-5">
          {/* Badge de Estado */}
          {isUnlocked ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ECF8F1] text-[#258B52] border border-[#35C575]/20">
              <svg className="w-3.5 h-3.5 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Obtenida
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-medium bg-[#ECEEF0] text-[#6B7280]">
              Bloqueada
            </span>
          )}

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17191B]">
              {badge.title}
            </h2>
            <p className="text-sm text-[#6B7280] mt-1 leading-relaxed">
              {badge.fullDesc}
            </p>
            {isUnlocked && badge.unlockedDate && (
              <p className="text-xs font-medium text-[#258B52] mt-1.5 flex items-center gap-1">
                <span>Desbloqueada el:</span>
                <span className="font-bold">{badge.unlockedDate}</span>
              </p>
            )}
          </div>

          {/* Sección: ¿Cómo se consigue? */}
          <div className="w-full">
            <h4 className="text-sm font-bold text-[#17191B] mb-1">
              ¿Cómo se consigue?
            </h4>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              {badge.requirement}
            </p>
          </div>

          {/* Banner de Tapi con Consejo */}
          <div className="w-full bg-[#ECF8F1] border border-[#D5EFE0] rounded-2xl p-4 flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-[#258B52]">
                {isUnlocked ? '¡Cada paso cuenta!' : '¡Sigue aprendiendo!'}
              </span>
              <span className="text-xs text-[#6B7280] mt-0.5">
                {isUnlocked
                  ? 'Las insignias no otorgan XP extra.'
                  : 'El siguiente logro te espera.'}
              </span>
            </div>

            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <Image
                src={isUnlocked ? '/tapi/tapi_insignia.png' : '/tapi/tapi_saludando.png'}
                alt="Tapi animándote"
                width={56}
                height={56}
                className="w-full h-full object-contain relative z-10 select-none drop-shadow-xs"
              />
            </div>
          </div>

          {/* Botón CTA: Volver a insignias */}
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto bg-[#17191B] text-white text-xs font-semibold py-3.5 px-8 rounded-full hover:bg-[#2A2E33] transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
          >
            Volver a insignias
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </Modal>
  );
}
