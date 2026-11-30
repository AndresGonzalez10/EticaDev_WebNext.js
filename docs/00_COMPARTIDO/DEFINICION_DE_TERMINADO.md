# Definición de terminado (Definition of Done)

Una tarea NO se marca terminada hasta cumplir:

1. Implementación en rama `feature/*` y PR contra `develop`.
2. Build/typecheck/lint y pruebas correspondientes documentadas; no mocks ocultos declarados como datos reales.
3. Request/response correspondiente al OpenAPI verificado en integración o marcado `pendiente integración`.
4. Sin credenciales, tokens privados, password/hash, PII real o claves Groq publicados.
5. Reglas educativas y de privacidad preservadas; sin premios duplicados por reintentos ni valores calculados por cliente.
6. Figma o contrato actualizado si cambia el comportamiento visible, después de aprobación del equipo.
7. Capturas o resultados de pruebas de aceptación adjuntos al PR.
8. README de módulo actualizado y registro de `CONTROL.md` con enlace al PR.

## Pruebas mínimas por rol
- **1:** Android navegación/auth/screens (emulador o dispositivo), PostgreSQL constraints, FKs, migraciones desde cero y pruebas de borrado.
- **2:** Web auth/estados/breakpoints y Groq validación JSON, fallback, no PII, prompt injection defensivo, tests con mocks.
- **3:** Contrato REST, Spring Security, validación de usuario, autorización, sesión, XP/energía, idempotencia, transacciones y pruebas de integración.
