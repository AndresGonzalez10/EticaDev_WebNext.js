// Ejemplo reutilizable Next.js. Guardar en src/components/mascot/TapiMascotWeb.tsx.
import Image from "next/image";

export type TapiMood =
  | "neutro" | "saludando" | "explicando" | "feliz"
  | "pensando" | "animo" | "cansado" | "durmiendo"
  | "logro" | "insignia" | "bloqueado" | "sin_conexion";

interface Props {
  mood?: TapiMood;
  size?: number;
  alt?: string;
  priority?: boolean;
}

export function TapiMascotWeb({ mood="neutro", size=200, alt="", priority=false }: Props) {
  return (
    <Image
      src={`/tapi/tapi_${mood}.png`}
      alt={alt}
      width={size}
      height={size}
      priority={priority}
      style={{objectFit: "contain", width: "100%", maxWidth: size, height: "auto"}}
    />
  );
}
