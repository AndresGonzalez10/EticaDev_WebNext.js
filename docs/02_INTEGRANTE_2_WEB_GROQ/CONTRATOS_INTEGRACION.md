# CONTRATOS_INTEGRACION · I2 ↔ I1/I3

## Contrato de datos
- `00_COMPARTIDO/contratos/openapi.yaml`: rutas, esquemas, peticiones/respuestas para Web y Spring Boot.
- `00_COMPARTIDO/contratos/modelo-bd-v6.dbml`: referencia lógica de PostgreSQL; no editar migraciones SQL (I1).
- `00_COMPARTIDO/contenido-educativo-v1.json`: **fuente editorial de referencia**; I1 importa datos a PG, I3 los sirve por API. I2 NO duplica seed en Web ni crea un catálogo embebido.
- `00_COMPARTIDO/CONTRATO_INTERNO_GROQ.md`: interface/DTO del módulo Java; debe coordinarse con I3 antes de tocar código compartido.

## Dueños de cambios
| Superficie | Quién modifica | Condición |
|---|---|---|
| EticaDev-Web `src/`, `public/`, tests | I2 | PR y pruebas web |
| EticaDev-Backend `src/main/java/**/ai/**`, `resources/groq/**` y tests IA | I2 | PR revisado por I3 |
| Backend controladores/services/repositories de la API | I3 | I2 pide cambios vía PR/issue cuando haga falta |
| Backend Flyway/SQL PostgreSQL | I1 | I2 no crea ni altera migraciones |
| Reglas XP/energía/progreso | I3 (reglas fijadas en especificación) | I2 solo lee y presenta |

## Integración de equipos
- Establecer esquema de `GenerationRequest` y `GenerationDraft`; I3 implementa su orquestación; I2 implementa adaptador; pruebas de integración con fake.
- La interfaz `AiActivityGenerator` se introduce en paquete acordado, evitando circular imports. Si I3 ya posee interfaz, I2 la implementa en vez de duplicarla.
- Si OpenAPI y el backend difieren, registrar la discrepancia; no corregir por cuenta propia sin revisión.
- No asumir contenido `JSON` está en cliente: en producción se consulta versión vigente desde API.

## Organización Git
- Web: ramas `feature/web-auth`, `feature/web-learning`, `feature/web-games`, `feature/web-ui` y PR hacia `develop` si existe.
- Backend: `feature/groq-integration` desde `develop`, PR revisado por I3; no escribir a la vez sobre mismos archivos que I3.
- NO copiar todo el ZIP literalmente al root del backend. Extraer documentación común en `docs/` y fragmentos pertinentes en rutas acordadas.
