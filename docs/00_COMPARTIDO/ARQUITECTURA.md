# Arquitectura e integración — ÉticaDev

```text
Android React Native / Expo           Web Next.js (App Router)
         |                                       |
         | HTTPS REST                            | HTTPS (BFF web)
         +-----------------+---------------------+
                           v
                  API Spring Boot
      auth / users / levels / lessons / evaluations /
      games / energy / badges / privacy / ARCO
                 |                     |
                 v                     v
            PostgreSQL            Puerto de IA
         (único origen)          AiActivityGenerator
                                       |
                                       v
                           Adaptador Groq (Spring Boot)
```

## Responsabilidad por repo

| Ruta | Responsable | Escrito por |
|---|---|---|
| `EticaDev-Frontend` | Integrante 1 | React Native/Expo, componentes y navegación Android. |
| `EticaDev-Web` | Integrante 2 | Next.js, vistas web, integración API cliente. |
| `EticaDev-Backend/src/main/resources/db/migration` | Integrante 1 | Migraciones SQL Flyway y pruebas de integridad. |
| `EticaDev-Backend/src/main/java/com/eticadev/ai` | Integrante 2 | Adaptador Groq + validación de borrador estructurado. |
| `EticaDev-Backend/src/main/java/com/eticadev/**` excepto `ai` | Integrante 3 | Controladores, servicios, seguridad, JPA y negocio. |

## Límites no negociables
- Android/Web nunca consultan PostgreSQL directamente.
- Web/Android nunca llaman directamente a Groq; `GROQ_API_KEY` solo backend.
- Groq no autentica, no evalúa ni concede XP/insignias; solo genera contenido estructurado.
- Spring Boot es dueño de la puntuación, energía, idempotencia, restricciones de acceso, revocación de sesión y privacidad.
- PostgreSQL preserva integridad, claves, versiones históricas y solicitudes ARCO.
- No exponer claves correctas de preguntas en respuestas públicas antes de su evaluación.

## Flujo de trabajo en Git
- `main`: estable; `develop`: integración; `feature/*`: funcionalidad por integrante.
- API cambia primero mediante PR en `docs/api/openapi.yaml` de backend; actualizar mocks y clientes después de aprobar el contrato.
- Modelos cambian primero en DBML + migración aprobada, no cada frontend en paralelo.
- Integración backend/Groq: contrato Java compartido (`CONTRATO_ENTRE_INTEGRANTES.md`), mocks para desbloquear trabajo concurrente.
