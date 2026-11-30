# SEGURIDAD_WEB · Next.js + Spring Boot

## Principios
- API Java Spring Boot es la autoridad para autenticación, cuentas y acceso. No hacer SQL ni Groq directamente desde navegador/Next.js.
- `NEXT_PUBLIC_API_URL` puede contener URL pública del backend, **pero nunca claves**. `GROQ_API_KEY` y tokens de servidor no deben aparecer en variables `NEXT_PUBLIC_*`.
- Preferir BFF/Route Handlers de Next.js para gestionar sesión con cookies **HttpOnly, Secure (producción), SameSite** y validación de origen/CSRF según operaciones.
- Usar access token de corta duración solo del lado servidor (o memoria si parte del flujo lo necesita), refresh con rotación según API, sin almacenarlo en localStorage.
- No filtrar tokens en logs, HTML, hydration payloads ni errores públicos.
- Tratar cookies enviadas al backend en llamadas server-side mediante un cliente centralizado, sin copiar credenciales a componentes client.
- Verificar expiración/refresh/logout; invalidar cookies y sesión al cerrar sesión. Rutas sensibles verifican sesión en el servidor.
- React/Next validan entradas para experiencia usuario, Spring Boot aplica validaciones y autorización oficiales.
- En desarrollo usar `.env.local` no versionado; documentar `.env.example` sin secretos.
- Aislar la función de actualización de sesión y prevenir solicitudes paralelas duplicadas cuando se rota el refresh token.

## UI de privacidad
- Mostrar versiones vigentes de documentos legales servidas por la API. No fijar `documents.json` local como texto legal oficial.
- Mantener aceptación de términos y aviso informativo diferenciados del consentimiento opcional conforme a contrato y diseño.
- No incluir recuperación de contraseña en v1.
