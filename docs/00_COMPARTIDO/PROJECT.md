# PROJECT — ÉticaDev

Aplicación educativa gratuita, sin anuncios, de ética y legislación en TI. Cliente Android React Native + Expo + TypeScript, cliente web Next.js, API compartida Java Spring Boot, PostgreSQL en Railway y Groq integrado solamente en el backend para producir variantes educativas desde contenido aprobado.

## Alcance móvil
- Android (sin iOS ni versión tablet en v1). Inicio/bienvenida, registro, login, Home, cuatro niveles con cuatro lecciones, tres pantallas por lección, actividad final, desafíos, quiz, sopa, ahorcado, progreso, insignias, perfil, términos/privacidad, derechos ARCO, eliminación de cuenta, errores, carga, conexión y navegación.
- No incluir roles de profesor o administrador, anuncios, rachas ni recuperación de contraseña.
- Lecciones secuenciales. Se aprueban 5 reactivos con 4 correctos y desafíos de 8 con 6 correctos. Reintentos ilimitados.
- Energía: 4 máximas, +1 cada 6h, se gasta una solo al fallar una evaluación. Juegos de repaso no consumen energía.
- XP: 100 primera lección, 200 primer desafío, 20 por primera victoria de cada tipo de juego y ámbito según la especificación PG v6; no duplicar premios.
- Perfil: nombre editable, contraseña con verificación anterior. Correo y edad inmutables v1.
- Se deben mostrar 3 insignias más recientes ganadas en Home.

Diseño Figma: https://www.figma.com/design/a6hqYfM48xPYV0qwIUDwKD/EticaDev?node-id=0-1

## Equipo
- Integrante 1: Android + PostgreSQL (migraciones/tests DB).
- Integrante 2: Next.js Web + módulo Groq dentro de Spring Boot.
- Integrante 3: lógica de negocio y REST API en Spring Boot.

Consultar `REGLAS_CONFIRMADAS.md` y OpenAPI para los detalles contractuales. Un documento técnico no demuestra que el código ya se haya implementado.
