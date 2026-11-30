# WEB_ARCHITECTURE · Next.js (EticaDev-Web)

## Propósito
Construir la versión web completa de ÉticaDev, consistente con las vistas Figma, su identidad y sus reglas educativas. **Web es solo cliente + BFF**; la fuente oficial del progreso, sesiones, lecciones, XP, energía y evaluación es Spring Boot/PostgreSQL.

## Diseño objetivo de directorios

```text
EticaDev-Web/
├── public/
│   ├── tapi/                           # 12 PNG 512x512 transparentes
│   ├── icons/                          # Marca e iconos
│   └── images/                         # Recursos visuales propios
├── src/
│   ├── app/                            # Next.js App Router
│   │   ├── layout.tsx                  # Layout raíz/fuentes/estilos
│   │   ├── page.tsx                    # Bienvenida pública (/)
│   │   ├── globals.css
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx           # /login
│   │   │   └── registro/page.tsx        # /registro
│   │   ├── (app)/
│   │   │   ├── layout.tsx              # Menú para rutas protegidas
│   │   │   ├── inicio/page.tsx         # /inicio
│   │   │   ├── niveles/page.tsx        # /niveles
│   │   │   ├── niveles/[nivelId]/page.tsx
│   │   │   ├── lecciones/[leccionId]/page.tsx
│   │   │   ├── lecciones/[leccionId]/contenido/[paso]/page.tsx
│   │   │   ├── lecciones/[leccionId]/actividad/page.tsx
│   │   │   ├── desafios/[nivelId]/page.tsx
│   │   │   ├── juegos/page.tsx
│   │   │   ├── juegos/quiz/page.tsx
│   │   │   ├── juegos/sopa/page.tsx
│   │   │   ├── juegos/ahorcado/page.tsx
│   │   │   ├── progreso/page.tsx
│   │   │   ├── insignias/page.tsx
│   │   │   ├── perfil/page.tsx
│   │   │   ├── perfil/editar/page.tsx
│   │   │   └── perfil/seguridad/page.tsx
│   │   ├── privacidad/page.tsx         # Aviso vigente desde API
│   │   ├── terminos/page.tsx           # Términos vigentes desde API
│   │   └── api/                        # BFF de sesión/operaciones sensibles
│   ├── components/
│   │   ├── ui/                         # Button, Input, Dialog, Toast, Loading, Empty
│   │   ├── layout/                     # Header, Sidebar, MobileNav, Container
│   │   ├── education/                  # EnergyMeter, LevelCard, LessonStep, XPBar
│   │   └── mascot/                     # TapiMascotWeb y su estado
│   ├── features/
│   │   ├── auth/
│   │   ├── home/
│   │   ├── learning/
│   │   ├── assessments/
│   │   ├── games/
│   │   ├── progress/
│   │   ├── profile/
│   │   └── legal/
│   ├── lib/
│   │   ├── api/                        # Cliente tipado según openapi.yaml
│   │   ├── auth/                       # Sesión, cookies, 401/refresh
│   │   ├── validation/                 # UX local; servidor valida reglas
│   │   └── utils/
│   ├── hooks/
│   ├── types/
│   └── styles/                         # Tokens visuales Figma
├── tests/
├── docs/
├── .env.example
├── AGENTS.md
├── package.json
├── next.config.ts
└── tsconfig.json
```

**Nota:** el árbol es una **meta arquitectónica**, no un repositorio implementado. No crear carpetas vacías; ir agregándolas con cada pantalla o caso de uso. `src/app/(auth)` y `src/app/(app)` son *route groups*: los paréntesis no aparecen en la URL.

## Componentes y diseño
- Aplicación web responsive, prioridad a escritorio sin abandonar móvil. Adaptar el diseño de Figma; no clonar capturas como imágenes estáticas.
- Estilo, paleta, tipografía, tamaños, espaciados y estados interactivos compartidos en `styles/` o variables CSS; no dispersar estilos contradictorios.
- Un único componente para cada elemento repetido (Tapi, barra de energía, tarjeta de nivel, resultados, navegación).
- Estados: loading, empty, unauthorized, network error, form errors, success, locked y no-energy.
- Cumplir accesibilidad WCAG 2.2 AA en interfaces pertinentes: teclado, foco, labels, contraste, error textual, movimiento reducido.
- `next/image` para assets locales de Tapi; no exponer datos sensibles en props del cliente.

## Responsabilidades técnicas
- Enrutamiento y navegación bajo `src/app`.
- `features/*`: composición, presentación, view models, hooks de datos remotos (sin reglas de puntaje).
- `lib/api`: cliente tipado y manejo uniforme de errores.
- `lib/auth`: gestión segura de sesión en servidor/BFF. Nunca usar localStorage para refresh token.
- Los datos de PostgreSQL solo llegan vía Spring Boot. No SQL y no cliente Groq en Next.js.

## Criterios de aceptación
- Todas las rutas requeridas son navegables y sus estados son utilizables con teclado.
- Vistas protegidas no presentan información personal sin autenticación.
- Mostrar `App Loading`/errores sin mentir sobre éxito de operaciones.
- Todos los datos de avance y energía reflejan respuesta de Spring Boot, no cálculo local persistente.
- No permitir ver `answerKey` antes de enviar la evaluación.
