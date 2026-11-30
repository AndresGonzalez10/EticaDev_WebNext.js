/**
 * Tipos base del Sistema de Diseño ÉticaDev.
 * Basados en los design tokens (design-tokens.md) y los wireframes/capturas de Figma.
 */

/** Variantes visuales para botones en la aplicación */
export type ButtonVariant = 
  | 'primary'      // Fondo verde #35C575, texto blanco
  | 'secondary'    // Fondo blanco, texto primario, borde sutil #F0F1F2
  | 'outline'      // Borde verde #35C575, texto verde, hover suave
  | 'danger'       // Fondo o texto rojo #A84E4E (acciones destructivas)
  | 'ghost'        // Sin fondo ni borde, solo texto e icono interactivo
  | 'disabled';    // Fondo #E9EAEC, texto atenuado

/** Tamaños estándar para botones */
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Variantes para contenedores y tarjetas */
export type CardVariant = 
  | 'default'       // Fondo blanco #FFFFFF con borde sutil #F0F1F2
  | 'interactive'   // Tarjeta con hover elevación sutil y cursor pointer
  | 'highlighted'   // Borde o acento verde suave #E0F4E8
  | 'locked';       // Aspecto atenuado/opaco para niveles o lecciones bloqueadas

/** Variantes de insignias y píldoras de estado (Badges) */
export type BadgeVariant = 
  | 'success'       // Fondo #ECF8F1, texto #268D5F
  | 'energy'        // Fondo verde suave, icono de energía
  | 'xp'            // Fondo ámbar suave o verde, icono de rayo/estrella
  | 'locked'        // Fondo #E9EAEC, texto atenuado
  | 'neutral';      // Fondo #F5F6F7, texto #475569

/** Los 12 estados anímicos oficiales de la mascota Tapi */
export type TapiMood =
  | 'saludando'      // Bienvenida / primera visita (tapi_saludando.png)
  | 'feliz'          // Home con energía 4 o 3 (tapi_feliz.png)
  | 'neutro'         // Home con energía 2 / perfil (tapi_neutro.png)
  | 'cansado'        // Home con energía 1 (tapi_cansado.png)
  | 'durmiendo'      // Home con energía 0 / bloqueado (tapi_durmiendo.png)
  | 'explicando'     // Lectura teórica (tapi_explicando.png)
  | 'pensando'       // Reflexión y preguntas activas (tapi_pensando.png)
  | 'logro'          // Lección o desafío aprobado (tapi_logro.png)
  | 'animo'          // Evaluación reprobada (tapi_animo.png)
  | 'insignia'       // Insignia obtenida (tapi_insignia.png)
  | 'bloqueado'      // Nivel/lección inaccesible (tapi_bloqueado.png)
  | 'sin_conexion';  // Error de red / API caída (tapi_sin_conexion.png)

/** Tamaños de renderizado de la mascota Tapi */
export type TapiSize = 'sm' | 'md' | 'lg' | 'xl';

/** Estados posibles de un reactivo en una evaluación interactiva */
export type QuestionAnswerState = 
  | 'idle'           // Sin seleccionar
  | 'selected'       // Seleccionada por el usuario antes de confirmar
  | 'correct'        // Respuesta correcta tras validar
  | 'incorrect';     // Respuesta incorrecta tras validar

/** Estado de desbloqueo de niveles y lecciones */
export type ProgressStatus = 'completed' | 'in_progress' | 'locked';
