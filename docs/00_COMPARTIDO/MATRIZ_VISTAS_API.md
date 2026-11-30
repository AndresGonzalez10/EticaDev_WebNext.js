# Mapeo de vistas Android a datos y API (orientativo)

> Estas rutas están tomadas del contrato OpenAPI proporcionado; inspeccionar operaciones y estructuras concretas antes de escribir un cliente.

| Área | Endpoints | Notas |
|---|---|---|
| Registro e inicio | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout` | No recuperación de contraseña |
| Mi perfil | `GET/PATCH /users/me`, `POST /users/me/password`, `POST /users/me/deletion-request` | Datos sensibles protegidos |
| Home | `GET /home` | Energía, XP, progreso, 3 insignias recientes |
| Niveles | `GET /levels`, `GET /levels/{levelId}` | Bloqueos secuenciales |
| Lección | `GET /lessons/{lessonId}` | Tres contenidos; versión vigente de servidor |
| Evaluación | `POST /lessons/{lessonId}/assessment-session`, `POST /evaluations/submit` | 5 preguntas, 4 correctas |
| Desafío | `POST /levels/{levelId}/challenge-session`, `POST /evaluations/submit` | 8 preguntas, 6 correctas |
| Progreso | `GET /users/me/progress`, `GET /users/me/energy`, `GET /users/me/xp/events` | Backend es fuente de verdad |
| Insignias | `GET /badges`, `GET /badges/{badgeId}` | Una insignia depende de reglas backend |
| Repaso | `GET /games/options`, `POST /games/sessions`, `GET /games/sessions/{sessionId}`, `POST /games/sessions/{sessionId}/actions`, `POST /games/sessions/{sessionId}/abandon` | Sin consumo de energía |
| Legal | `GET /legal/documents/current`, `/users/me/consents`, `/users/me/privacy/records`, `/arco/requests` | Distinguir avisos, términos, solicitudes |

Para tipos de respuesta concretos, consultar los schemas OpenAPI, no inferirlos de esta tabla.
