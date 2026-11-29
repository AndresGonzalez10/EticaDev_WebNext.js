# ÉticaDev · Kit actualizado del Integrante 2 (Web + Groq) · v2

**Dos entregables en dos repositorios.**
1. `EticaDev-Web`: aplicación Next.js, React, TypeScript, rutas, componentes, sesión segura, UI de juegos, vistas responsive, Tapi.
2. `EticaDev-Backend`: **únicamente** `src/main/java/com/eticadev/ai/`, recursos Groq y pruebas del módulo de generación. **No** crear un backend Java separado ni instalar Groq en el navegador.

## Lectura obligatoria para la IA
1. `00_COMPARTIDO/PROJECT.md` y `00_COMPARTIDO/REGLAS_CONFIRMADAS.md`.
2. `00_COMPARTIDO/contratos/openapi.yaml` y `00_COMPARTIDO/contratos/modelo-bd-v6.dbml`.
3. `02_INTEGRANTE_2_WEB_GROQ/AGENTS_WEB_GROQ.md`.
4. `02_INTEGRANTE_2_WEB_GROQ/WEB_ARCHITECTURE.md`, `NAVEGACION_Y_VISTAS_WEB.md`, `GROQ_ARCHITECTURE.md`, `CONTRATOS_INTEGRACION.md`.
5. `02_INTEGRANTE_2_WEB_GROQ/PROMPT_INICIO_IA.md`.

## Ubicación de los recursos
- `02_INTEGRANTE_2_WEB_GROQ/recursos_tapi/public/tapi/*.png` → copiar a `EticaDev-Web/public/tapi/`.
- `02_INTEGRANTE_2_WEB_GROQ/recursos_tapi/codigo/` → ejemplos para `EticaDev-Web/src/` (adaptar imports según estructura).
- `02_INTEGRANTE_2_WEB_GROQ/groq_starter/` → material de referencia para `EticaDev-Backend/src/main/java/com/eticadev/ai/` (revisar dependencias con Integrante 3).

`contenido-educativo-v1.json` es **insumo y referencia**, NO un fichero que deba mantenerse como catálogo independiente en la app web: los niveles y lecciones se leen mediante Spring Boot, que consulta PostgreSQL.

## Estado real
Se entregan documentos, recursos gráficos y ejemplos de código. **No** se ejecutaron las pruebas de un proyecto Next.js completo ni se escribió automáticamente en GitHub. Los ejemplos no constituyen por sí solos una integración final.

## Fuentes oficiales para convenciones
- Next.js App Router: https://nextjs.org/docs/app
- Estructura `src/app`: https://nextjs.org/docs/app/api-reference/file-conventions/src-folder
- Groq Structured Outputs: https://console.groq.com/docs/structured-outputs
