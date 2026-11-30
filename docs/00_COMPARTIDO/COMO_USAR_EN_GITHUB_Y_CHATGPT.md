# Cómo colocar los archivos en los repositorios y entregarlos a sus IAs

## Paso 1: compartir contexto
Usar `00_COMPARTIDO/PROJECT.md`, `DECISIONES.md`, `ARQUITECTURA.md`, `CONTRATO_ENTRE_INTEGRANTES.md`, `MATRIZ_VISTAS_API_BD.md` y `contratos/openapi.yaml`/`modelo-bd-v5.dbml` en el espacio compartido del equipo o en `EticaDev-Backend/docs/`.

**Una sola fuente de verdad:** cuando el backend esté creado, copiar allí `openapi.yaml` a `docs/api/openapi.yaml` y `modelo-bd-v5.dbml` a `docs/db/modelo.dbml`. Las copias del kit son instantáneas; no editar copias de contratos en tres sitios separados.

## Paso 2: reglas por repositorio
- En **`EticaDev-Frontend/AGENTS.md`** copiar `01_INTEGRANTE_1_ANDROID_POSTGRESQL/AGENTS.md`. La IA Android consulta sus `TAREAS.md` y `PROMPT_PARA_IA.md`. Para SQL, el integrante 1 también utiliza `PLAN_POSTGRESQL.md` pero modifica el repositorio backend solo en el área de migraciones.
- En **`EticaDev-Web/AGENTS.md`** copiar `02_INTEGRANTE_2_WEB_GROQ/AGENTS.md`. En backend su IA debe operar dentro de `ai/` y utilizar `CONTRATO_GROQ.md`; no copiar el AGENTS de Web encima del AGENTS general de backend.
- En **`EticaDev-Backend/AGENTS.md`** copiar `03_INTEGRANTE_3_SPRING_BOOT/AGENTS.md`, que también delimita los directorios que podrán modificar los integrantes 1 y 2.

## Paso 3: coordinación
- Definir ramas `develop` y `feature/*` en cada repo, y revisores.
- Mantener `CONTROL.md`/`seguimiento.csv` actualizado con PR y evidencia.
- Un PR que cambie contrato API debe contar con revisión de los tres. Un PR de migración involucra a I1+I3. Un PR del puerto Groq involucra a I2+I3.
- No introducir archivos secretos en Git (`.env`, claves, tokens). Solo `.env.example` con variables de ejemplo sin valores reales.
- A la IA se le puede pedir trabajo progresivo por etapa con el `PROMPT_PARA_IA.md`; siempre comprobar el PR antes de fusionar.

## Paso 4: qué NO está en este paquete
- No hay APK ni web desplegada.
- No hay SQL implementado, servidor Spring Boot funcionando ni resultados reales de Groq.
- No se dan por creados repos Web/Backend bajo los nombres esperados.
