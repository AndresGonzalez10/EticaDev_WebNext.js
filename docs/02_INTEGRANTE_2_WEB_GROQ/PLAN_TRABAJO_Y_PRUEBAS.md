# PLAN_TRABAJO_Y_PRUEBAS · Integrante 2

## Etapas web
1. Crear `EticaDev-Web` Next.js App Router + TS, ESLint y tokens visuales; instalar dependencias compatibles estables verificadas.
2. Diseñar layout responsive, flujo bienvenida/login/registro; integrar Spring Boot con sesión BFF. Pruebas accesibilidad y seguridad.
3. Construir Home, tarjetas de niveles y 3 pantallas de contenido por lección (desde API; sin JSON local como fuente de verdad).
4. Construir inicio/resolución de actividad y desafío, solo respuestas públicas sin answerKey.
5. Construir los tres minijuegos en Web (interfaz, estado de sesión, acciones) y módulos de progreso/badges/perfil/legales.
6. Integrar biblioteca Tapi, estados vacíos, errors, adaptabilidad y pruebas E2E; deploy Vercel solo tras validar secretos/cookies.

## Etapas Groq
1. Definir con I3 interfaz, DTOs y excepciones internas. Tomar guía y starter existente como referencia.
2. Crear clientes/config/credenciales vía variable de entorno; nunca claves en código.
3. Implementar generación estructurada de QUIZ_LECCION y QUIZ_DESAFIO con contenido oficial recibido de I3.
4. Implementar QUIZ_REPASO, SOPA_REPASO (términos/pistas) y AHORCADO_REPASO.
5. Añadir validación de estructura, semántica, repetidos y fuentes. No hacer scoring ni persistencia.
6. Probar llamadas simuladas, respuestas inválidas, timeout, 429, sin PII, versionado y colaboración con I3.

## Pruebas obligatorias para declarar terminado
- Web: lint, tsc, build, rutas, login/logout/refresh, navegación con teclado, loading/error/empty/locked, métricas de rendimiento razonables.
- API: contratos tipados/estatus 401,403,409,422,429,503, backend apagado, timeout.
- Quiz: sin claves de respuestas en HTML/JSON cliente, respuestas enviadas una vez con idempotencia según OpenAPI; páginas de resultados consistentes con backend.
- Groq: 5/8 preguntas exactas, 6 términos sopa, 5 conceptos ahorcado, fuente v1, JSON inválido, opciones repetidas, ambigüedad, retry con backoff.
- No registrar ni enviar a Groq PII; clave solo servidor; simulación de Groq para CI.
- Entregar registro de pruebas ejecutadas y sus evidencias; nunca declarar pruebas como ejecutadas solo por tener scripts.
