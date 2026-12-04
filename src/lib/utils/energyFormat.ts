import type { TapiMood } from '@/types/design';

/**
 * Formatea el tiempo restante hasta la próxima recarga de energía.
 */
export function formatNextRecharge(
  nextRechargeAt: string | null | undefined,
  current: number,
  maximum: number
): string {
  if (current >= maximum || !nextRechargeAt) {
    return 'Energía al máximo';
  }

  const diffMs = new Date(nextRechargeAt).getTime() - Date.now();
  if (Number.isNaN(diffMs) || diffMs <= 0) {
    return '+1 en menos de 1 min';
  }

  const totalMinutes = Math.ceil(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0 && minutes > 0) {
    return `+1 en ${hours} h ${minutes} min`;
  }
  if (hours > 0) {
    return `+1 en ${hours} h`;
  }
  return `+1 en ${minutes} min`;
}

/**
 * Selecciona la expresión oficial de Tapi según la energía disponible.
 */
export function getTapiMoodForEnergy(current: number): TapiMood {
  if (current >= 3) return 'feliz';
  if (current === 2) return 'neutro';
  if (current === 1) return 'cansado';
  return 'durmiendo';
}
