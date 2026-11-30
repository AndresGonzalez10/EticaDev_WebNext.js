# NAVEGACION_Y_VISTAS_WEB · rutas objetivo

| URL Next.js | Pantalla/acción | Fuente Spring Boot (OpenAPI real) |
|---|---|---|
| `/` | Bienvenida, Tapi saludando | Pública |
| `/login` | Inicio de sesión | `POST /auth/login`, `POST /auth/refresh` |
| `/registro` | Registro, versiones legales | `POST /auth/register`, `GET /legal/documents/current` |
| `/inicio` | Dashboard, barras de energía, últimos 3 badges | `GET /home` |
| `/niveles` | Tarjetas 4 niveles, estados de desbloqueo | `GET /levels` |
| `/niveles/[nivelId]` | Información y lecciones del nivel | `GET /levels/{levelId}` |
| `/lecciones/[leccionId]` | Detalle lección | `GET /lessons/{lessonId}` |
| `/lecciones/[leccionId]/contenido/[paso]` | Tres páginas de lectura | `GET /lessons/{lessonId}` |
| `/lecciones/[leccionId]/actividad` | Actividad 5 preguntas y resultado | `POST /lessons/{lessonId}/assessment-session`; `POST /evaluations/submit` |
| `/desafios/[nivelId]` | Desafío 8 preguntas | `POST /levels/{levelId}/challenge-session`; `POST /evaluations/submit` |
| `/juegos` | Catálogo general y por nivel | `GET /games/options` |
| `/juegos/quiz`, `/juegos/sopa`, `/juegos/ahorcado` | Experiencia juego con sesión, selección de ámbito | `POST /games/sessions`; `GET /games/sessions/{sessionId}`; `POST /games/sessions/{sessionId}/actions`; `POST /games/sessions/{sessionId}/abandon` |
| `/progreso` | Avance por lección, energía y XP | `GET /users/me/progress`; `GET /users/me/energy`; `GET /users/me/xp/events` |
| `/insignias` | Lista y detalle de insignias | `GET /badges`; `GET /badges/{badgeId}` |
| `/perfil` | Nombre, correo, edad no editables excepto nombre | `GET /users/me`; `PATCH /users/me` |
| `/perfil/seguridad` | Cambiar contraseña con actual; cerrar sesión | `POST /users/me/password`; `POST /auth/logout` |
| `/privacidad`, `/terminos` | Documentos legales vigentes | `GET /legal/documents/current`; `GET /legal/documents/{documentId}` |
| Perfil → ARCO | Solicitudes de derechos | `POST /arco/requests`, `GET /arco/requests`, `GET /arco/requests/{requestId}` |

**Verbos y payload exactos:** antes de programar, comprobar cada operación en `00_COMPARTIDO/contratos/openapi.yaml`; la tabla es un mapa conceptual de integración y no sustituye el contrato. No inventar rutas API ni respuestas.

## Reglas funcionales compartidas
- 4 niveles × 4 lecciones; progreso secuencial y desafío del nivel; 3 contenidos y actividad final de 5 preguntas con 4 correctas para aprobar.
- Desafío de 8 preguntas y 6 correctas para aprobar.
- 4 de energía, recarga +1 cada 6h; fallo consume 1 solo bajo las reglas confirmadas; juegos de repaso no consumen.
- XP/energía se calculan y validan en Spring Boot; la web solo presenta datos.
- Home muestra las 3 insignias recientes si el usuario las ha ganado; respetar estado vacío cuando corresponda.
- Perfil permite editar nombre y cambiar contraseña con la anterior; correo/edad no editables.
- Sin recuperación de contraseña ni roles admin/docente en v1.
- Las lecciones se consultan por API (versión vigente); nunca convertir el JSON educativo en caché de verdad paralela en el navegador.

## Estados de navegación
- Público → acceso → Home; si no hay sesión → login. Proteger páginas del grupo `(app)` con validación de sesión servidor/BFF.
- Lección bloqueada → aviso útil, sin permitir iniciar actividad; usar `Tapi_bloqueado`.
- Energía cero → impedir iniciar evaluación que requiere energía, pero permitir consulta de contenidos y juegos de repaso.
- Red interrumpida → `tapi_sin_conexion`, reintento; no registrar resultados ficticios.
