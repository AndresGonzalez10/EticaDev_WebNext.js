import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface EnergyMeterProps {
  currentEnergy?: number;
  maxEnergy?: number;
  nextRechargeTime?: string; // Formato legible ej: "3h 24m"
  compact?: boolean;
  className?: string;
}

/**
 * Componente Medidor de Energía oficial de ÉticaDev.
 * Representa los 4 puntos de energía disponibles con recarga de +1 cada 6h.
 */
export const EnergyMeter: React.FC<EnergyMeterProps> = ({
  currentEnergy = 4,
  maxEnergy = 4,
  nextRechargeTime,
  compact = false,
  className,
}) => {
  const safeCurrent = Math.max(0, Math.min(currentEnergy, maxEnergy));

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 select-none',
        compact
          ? 'px-2.5 py-1 rounded-full bg-soft-green border border-primary/20 text-xs'
          : 'p-3 rounded-2xl bg-surface border border-border shadow-card',
        className
      )}
      title={
        safeCurrent < maxEnergy && nextRechargeTime
          ? `Próxima recarga en: ${nextRechargeTime}`
          : `${safeCurrent} de ${maxEnergy} energías disponibles`
      }
    >
      {/* Icono de Rayo / Energía */}
      <span className="flex items-center justify-center text-primary shrink-0">
        <svg
          className={cn(compact ? 'h-4 w-4' : 'h-5 w-5')}
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
        </svg>
      </span>

      {/* Celdas de Energía (4 casillas) */}
      <div className="flex items-center gap-1">
        {Array.from({ length: maxEnergy }).map((_, index) => {
          const isFilled = index < safeCurrent;
          return (
            <div
              key={index}
              className={cn(
                'rounded-full transition-all duration-300',
                compact ? 'w-2 h-2' : 'w-3 h-3',
                isFilled
                  ? 'bg-primary shadow-[0_0_6px_rgba(53,197,117,0.5)]'
                  : 'bg-neutral-disabled border border-border'
              )}
            />
          );
        })}
      </div>

      {/* Contador numérico */}
      <span className={cn('font-bold text-text-primary', compact ? 'text-xs' : 'text-sm')}>
        {safeCurrent}/{maxEnergy}
      </span>

      {/* Temporizador opcional en modo completo */}
      {!compact && safeCurrent < maxEnergy && nextRechargeTime && (
        <span className="text-[11px] text-text-secondary ml-1 bg-background px-2 py-0.5 rounded-md border border-border">
          +{1} en {nextRechargeTime}
        </span>
      )}
    </div>
  );
};

EnergyMeter.displayName = 'EnergyMeter';
