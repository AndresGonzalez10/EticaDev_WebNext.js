# AGENTS · Integrante 2 — Next.js Web + módulo IA Groq

Lee siempre `README_INICIO.md`, `00_COMPARTIDO/PROJECT.md`, `00_COMPARTIDO/REGLAS_CONFIRMADAS.md`, `00_COMPARTIDO/contratos/openapi.yaml`, `00_COMPARTIDO/CONTRATO_INTERNO_GROQ.md`, `WEB_ARCHITECTURE.md` y `GROQ_ARCHITECTURE.md` ANTES de escribir código.

## Límites de propiedad
- I2 posee el repositorio `EticaDev-Web` (src, public, tests) y el paquete `com.eticadev.ai` del backend compartido, recursos Groq y tests propios.
- I2 NO implementa ni edita tablas SQL, migraciones Flyway, endpoints oficiales de Spring, controladores de XP, motor de energía, autenticación Java, autorización, JPA ni servicios fuera del paquete IA.
- I2 nunca crea un segundo Spring Boot ni expone un endpoint de Groq de cara al navegador.
- I2 NUNCA pone `GROQ_API_KEY` en código, `NEXT_PUBLIC_*`, Vercel cliente ni React Native.

## Datos y reglas
- El temario v1 y modelo PG v6 son referencias; el catálogo de verdad lo publica I3 desde PostgreSQL cargado por I1.
- No usar `contenido-educativo-v1.json` como reemplazo de la API real en la versión final Web; solo mocks aislados etiquetados y tests.
- No inventar preguntas sin vínculo a contenido aprobado; no enviar PII a Groq.
- No filtrar answerKeys de quiz ni soluciones internas de juegos a las vistas antes de responder.
- Ni XP, ni energía, ni progreso se validan/cobran en Web o Groq: I3 es la autoridad.

## Entrega
- Desarrollar por PRs pequeños y reportar comandos/tests realmente ejecutados.
- Preservar el contrato OpenAPI; abrir issue ante incompatibilidad en vez de cambiar endpoints unilateralmente.
- Integrar 12 ilustraciones Tapi con estados API; revisar semejanza de personaje antes de reemplazar arte original.
- Accesibilidad, navegación, errores, seguridad de sesión y protección frente a exposición de datos son criterios obligatorios.
