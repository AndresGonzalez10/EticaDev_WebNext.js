# PROMPT_INICIO_IA · copiar y pegar a la IA del Integrante 2

Quiero que desarrolles las dos responsabilidades del Integrante 2 de ÉticaDev: (A) frontend Web completo con Next.js y (B) integración Groq **en el backend Spring Boot compartido**, únicamente dentro del módulo `com.eticadev.ai` o su paquete equivalente en el código real.

Primero lee `README_INICIO.md`, `AGENTS_WEB_GROQ.md`, `WEB_ARCHITECTURE.md`, `NAVEGACION_Y_VISTAS_WEB.md`, `GROQ_ARCHITECTURE.md`, `CONTRATOS_INTEGRACION.md`, `00_COMPARTIDO/PROJECT.md`, `REGLAS_CONFIRMADAS.md`, `openapi.yaml`, DBML v6 y contrato Groq. Estos documentos sustituyen el kit anterior que utilizaba DBML v5.

Antes de cambiar archivos, inspecciona el estado real de ambos repositorios y ramas, instala dependencias necesarias de manera compatible, y crea o utiliza una rama feature sin sobrescribir trabajo ajeno.

Para Web implementa vistas, componentes reutilizables, sesión segura BFF/HttpOnly, estados UI, llamadas tipadas al backend, accesibilidad, diseño responsive y las expresiones de Tapi que vienen en la carpeta. No consultes PostgreSQL/Groq desde Next.js y no guardes el JSON educativo como catálogo de producción paralelo.

Para Groq implementa cliente, configuración por entorno, adaptador `AiActivityGenerator`, prompts versionados, JSON Schema, comprobaciones de estructura/coherencia, manejo de errores y pruebas simuladas. Recibe el contenido educativo **exclusivamente desde los servicios del Integrante 3**, que lo consultan en PostgreSQL. NO calcules ni persistas XP, energía, progresos, historial ni sesiones; eso lo hace I3.

Coordínate con I3 en el contrato interno del generador antes de modificar un repositorio backend compartido. Si una ruta, esquema o decisión contradice lo implementado, documenta la discrepancia y propón un PR mínimo: no redefinas el sistema unilateralmente.

Trabaja por módulos con commits pequeños, ejecuta las pruebas disponibles, enumera resultados efectivos y no declares funcionalidades completas sin verificarlas. No modifiques la rama principal ni hagas merge sin revisión.
