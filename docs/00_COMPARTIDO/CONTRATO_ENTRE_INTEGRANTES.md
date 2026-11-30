# Contratos entre los integrantes — fuente compartida

## Integrante 1 — Android / PostgreSQL
- Android consume **solo** API HTTPS de Spring Boot. No conecta a PostgreSQL ni a Groq.
- PostgreSQL es del integrante 1; migraciones Flyway e índices se integran en backend mediante PR sobre rama feature, con revisión del integrante 3.
- El esquema canónico de referencia de este kit es **v6 (22 tablas)**. No volver a migrar desde v5 ni reconstruir una BD ya poblada. Siempre inspeccionar las migraciones reales ya aplicadas.

## Integrante 2 — Web / Groq
- Web usa la misma API y modelo de datos. Groq es módulo Java server-side invocado por backend con datos educativos consultados a PostgreSQL; no recibe PII ni califica ni asigna energía.

## Integrante 3 — Spring Boot
- Es propietario del endpoint, autorización, sesiones, calificación, pagos únicos de XP, energía, desbloqueos, legal/ARCO, respuestas del API y validación de contenido IA. No guardar secretos en clientes.

## Integración mínima
- Se trabaja contra `00_COMPARTIDO/contratos/openapi.yaml`. Evitar inventar paths, DTO y enums; cuando no coincida con código real, documentar incompatibilidad para PR de contrato.
- Cargar y consultar contenido educativo v1 desde PostgreSQL vía API. El JSON es **solo material fuente/seed**, nunca repositorio de usuario local.
- Se usan ramas separadas y PRs hacia `develop` cuando el equipo lo tenga configurado; no forzar `main`.
- 4/3/2/1/0 energías => estado mascota feliz/feliz/neutro/cansado/durmiendo en tarjeta del Home; resultado evaluado usa expresión contextual sin alterar contador.
