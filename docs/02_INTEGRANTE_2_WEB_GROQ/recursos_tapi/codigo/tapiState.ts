// Selector puro de estado de Tapi; el backend siempre envía el valor real de energía.
import type { TapiMood } from "./TapiMascotWeb";

export type TapiEvent =
  | "welcome" | "lesson" | "reflection" | "incorrect"
  | "success" | "badge" | "locked" | "offline";

export function moodForEnergy(energy: number | null | undefined): TapiMood {
  if (energy === 0) return "durmiendo";
  if (energy === 1) return "cansado";
  if (energy === 2) return "neutro";
  if (energy === 3 || energy === 4) return "feliz";
  return "neutro"; // estado desconocido, no inferir
}

export function moodForEvent(event: TapiEvent | undefined): TapiMood | undefined {
  const moods: Record<TapiEvent, TapiMood> = {
    welcome: "saludando", lesson: "explicando", reflection: "pensando",
    incorrect: "animo", success: "logro", badge: "insignia",
    locked: "bloqueado", offline: "sin_conexion"
  };
  return event ? moods[event] : undefined;
}

// Home: prioridad a energía. Pantalla de resultados: prioridad al evento.
export function chooseTapiMood({area,energy,event}: {
  area:"home"|"event"|"lesson"|"generic";
  energy?:number|null;
  event?:TapiEvent;
}): TapiMood {
  if (area === "home") return moodForEnergy(energy);
  return moodForEvent(event) ?? moodForEnergy(energy);
}
