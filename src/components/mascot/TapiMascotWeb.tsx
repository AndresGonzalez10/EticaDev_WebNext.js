import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils/cn';
import type { TapiMood, TapiSize } from '@/types/design';

export interface TapiMascotWebProps {
  mood?: TapiMood;
  size?: TapiSize | number;
  alt?: string;
  priority?: boolean;
  animate?: boolean;
  className?: string;
}

const sizePixels: Record<TapiSize, number> = {
  sm: 80,
  md: 140,
  lg: 200,
  xl: 280,
};

const defaultAltTexts: Record<TapiMood, string> = {
  saludando: 'Mascota Tapi saludando con entusiasmo',
  feliz: 'Mascota Tapi con energía completa y expresión alegre',
  neutro: 'Mascota Tapi en estado atento',
  cansado: 'Mascota Tapi con baja energía',
  durmiendo: 'Mascota Tapi descansando mientras recarga energía',
  explicando: 'Mascota Tapi explicando conceptos educativos',
  pensando: 'Mascota Tapi analizando un dilema ético',
  logro: 'Mascota Tapi celebrando la aprobación exitosa',
  animo: 'Mascota Tapi dando ánimos para el próximo intento',
  insignia: 'Mascota Tapi mostrando una nueva insignia desbloqueada',
  bloqueado: 'Mascota Tapi señalando contenido no disponible',
  sin_conexion: 'Mascota Tapi desconectada esperando reconexión de red',
};

/**
 * Componente visual oficial de la mascota "Tapi".
 * Renderiza de forma optimizada una de las 12 ilustraciones oficiales desde /public/tapi/
 * con soporte para accesibilidad, animación sutil y tamaños adaptables.
 */
export const TapiMascotWeb: React.FC<TapiMascotWebProps> = ({
  mood = 'neutro',
  size = 'md',
  alt,
  priority = false,
  animate = false,
  className,
}) => {
  const pixelSize = typeof size === 'number' ? size : sizePixels[size];
  const computedAlt = alt !== undefined ? alt : defaultAltTexts[mood] || 'Mascota Tapi';

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center shrink-0 select-none',
        animate && 'animate-in fade-in zoom-in-95 duration-300',
        className
      )}
      style={{ width: pixelSize, height: pixelSize }}
    >
      <Image
        src={`/tapi/tapi_${mood}.png`}
        alt={computedAlt}
        width={pixelSize}
        height={pixelSize}
        priority={priority}
        className="w-full h-full object-contain drop-shadow-sm transition-transform duration-200"
      />
    </div>
  );
};

TapiMascotWeb.displayName = 'TapiMascotWeb';
