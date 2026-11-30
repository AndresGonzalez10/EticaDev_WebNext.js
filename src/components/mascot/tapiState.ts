import type { TapiMood } from '@/types/design';

export type TapiEvent =
  | 'welcome'        // Bienvenida (saludando)
  | 'lesson'         // Explicación / lectura (explicando)
  | 'reflection'     // Caso ético / dilema (pensando)
  | 'incorrect'      // Pregunta o examen fallido (animo)
  | 'success'        // Lección o desafío aprobado (logro)
  | 'badge'          // Insignia obtenida (insignia)
  | 'locked'         // Contenido bloqueado (bloqueado)
  | 'offline';       // Sin conexión de red (sin_conexion)

/**
 * Determina el estado de ánimo de Tapi según el nivel de energía del usuario.
 * Regla:
 *  - 4 o 3 energías: feliz
 *  - 2 energías: neutro
 *  - 1 energía: cansado
 *  - 0 energías: durmiendo
 */
export function moodForEnergy(energy: number | null | undefined): TapiMood {
  if (energy === 0) return 'durmiendo';
  if (energy === 1) return 'cansado';
  if (energy === 2) return 'neutro';
  if (energy === 3 || energy === 4) return 'feliz';
  return 'neutro'; // fallback seguro si el dato aún no carga
}

/**
 * Determina el estado de ánimo de Tapi según un evento contextual del sistema.
 */
export function moodForEvent(event: TapiEvent | undefined): TapiMood | undefined {
  if (!event) return undefined;

  const eventMap: Record<TapiEvent, TapiMood> = {
    welcome: 'saludando',
    lesson: 'explicando',
    reflection: 'pensando',
    incorrect: 'animo',
    success: 'logro',
    badge: 'insignia',
    locked: 'bloqueado',
    offline: 'sin_conexion',
  };

  return eventMap[event];
}

export interface ChooseTapiMoodOptions {
  area: 'home' | 'event' | 'lesson' | 'generic';
  energy?: number | null;
  event?: TapiEvent;
  isOffline?: boolean;
}

/**
 * Selector puro que aplica la regla de precedencia estricta de ÉticaDev:
 *  1. Error crítico / Sin conexión: manda 'sin_conexion'.
 *  2. Pantalla Home: la energía manda sobre cualquier otro estado decorativo.
 *  3. Pantalla de evento/resultado (logro, reprobado, insignia): el evento manda.
 *  4. Fallback: estado derivado de energía o 'neutro'.
 */
export function chooseTapiMood({
  area,
  energy,
  event,
  isOffline = false,
}: ChooseTapiMoodOptions): TapiMood {
  if (isOffline || event === 'offline') {
    return 'sin_conexion';
  }

  if (area === 'home') {
    return moodForEnergy(energy);
  }

  return moodForEvent(event) ?? moodForEnergy(energy);
}
