import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utilidad central para combinar clases CSS y de Tailwind condicionalmente.
 * Resuelve automáticamente conflictos de especificidad (por ejemplo, 'p-4' vs 'p-2').
 *
 * @param inputs - Lista de clases, objetos condicionales o arrays.
 * @returns Cadena de clases CSS limpia y sin colisiones.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export type { ClassValue };
