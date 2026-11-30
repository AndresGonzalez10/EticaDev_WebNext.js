# GUIA_TAPI_WEB · 12 expresiones

## Instalación
1. Copiar `recursos_tapi/public/tapi/` a `EticaDev-Web/public/tapi/` (mismos nombres y transparencia).
2. Integrar `recursos_tapi/codigo/TapiMascotWeb.tsx` en `src/components/mascot/TapiMascotWeb.tsx`.
3. Integrar `recursos_tapi/codigo/tapiState.ts` como selector puro; alimentar estados desde API Spring Boot.
4. Antes de producción, comparar el set ilustrado con los PNG originales de acceso Android/Figma; no reemplazarlos silenciosamente.

## Selección por vista/estado
| Estado/pantalla | Recurso |
|---|---|
| Bienvenida o primera visita | `tapi_saludando.png` |
| Home energía 4 o 3 | `tapi_feliz.png` |
| Home energía 2 | `tapi_neutro.png` |
| Home energía 1 | `tapi_cansado.png` |
| Home energía 0 | `tapi_durmiendo.png` |
| Introducción/lectura | `tapi_explicando.png` |
| Caso ético o reflexión | `tapi_pensando.png` |
| Pregunta incorrecta/fallo | `tapi_animo.png` |
| Actividad o desafío aprobado | `tapi_logro.png` |
| Insignia obtenida | `tapi_insignia.png` |
| Nivel bloqueado | `tapi_bloqueado.png` |
| Sin conexión | `tapi_sin_conexion.png` |

**Regla de precedencia:** en pantalla Home el estado de energía manda; en pantalla de un evento (desafío aprobado o insignia) manda el evento; error global de red manda solo si la operación no puede continuar. No inferir energía a partir de reloj local: tomar del backend.

**Accesibilidad:** texto informativo independiente de imagen, `alt=''` si decorativa, o descripción breve si comunica un estado no explicado en texto. `next/image` con `objectFit: contain`; no añadir stickers gigantes sobre formularios.
