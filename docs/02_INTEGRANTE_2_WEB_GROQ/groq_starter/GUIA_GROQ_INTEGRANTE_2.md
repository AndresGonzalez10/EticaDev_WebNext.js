# ÉticaDev · Guía de implementación de Groq

**Destinatario:** Integrante 2 — Desarrollo Web e Inteligencia Artificial  
**Stack compartido:** Next.js + TypeScript (web); Spring Boot + PostgreSQL (backend); Groq API (generación de contenido).  
**Estado:** especificación técnica de integración. No presupone que la conexión o el backend ya estén implementados.  
**Versión:** 1.0 · 28 de noviembre de 2026

> **Objetivo:** implementar un generador de actividades educativas confiable, versionado, reutilizable y seguro. La IA genera borradores de preguntas y términos; **Spring Boot** controla la validación, la calificación, la energía y las recompensas.

## 1. Responsabilidad del integrante 2

**En el repositorio `EticaDev-Backend`:** desarrollar el módulo `ai/`, integrar Groq con un cliente HTTP, diseñar prompts y esquemas JSON, validar propuestas de actividades, guardar variantes mediante los servicios de persistencia acordados, manejar límites/errores y crear pruebas automáticas. Coordinar interfaces con el integrante 3, propietario de Spring Boot.

**En el repositorio `EticaDev-Web`:** implementar las pantallas web previstas en Figma y conectarlas a los endpoints **públicos de Spring Boot**, nunca directamente a Groq. No guardar la clave de Groq en Next.js ni en React Native.

**Fuera de su responsabilidad exclusiva:** migraciones y esquema PostgreSQL (integrante 1); autenticación, seguridad, endpoints públicos, calificación, XP y energía (integrante 3). Los tres verifican integración.

## 2. Reglas cerradas de ÉticaDev (no inventar otras)

| Contexto | Entrada | Generación esperada | Regla del servidor |
|---|---|---|---|
| Evaluación de lección | **Versión vigente de 1 lección** | 5 ejercicios del tipo previsto (quiz, sopa o ahorcado) | Se aprueba con **4/5**; primera aprobación **+100 XP**; fallo **−1 energía**; éxito **0 energía** |
| Desafío de nivel | Versiones vigentes de **4 lecciones** del nivel | Quiz integrador de **8** preguntas | Aprobación **6/8**; primera aprobación **+200 XP** y posible insignia del nivel |
| Repaso quiz | Lecciones completadas | 5 preguntas | Aprobación **4/5**; sin gasto de energía |
| Repaso sopa de letras | Lecciones completadas | 6 términos/palabras | Encontrar 6; sin gasto de energía |
| Repaso ahorcado | Lecciones completadas | 5 palabras con pistas | Superar al menos 4; sin gasto de energía |

**Energía:** máximo 4; recarga 1 cada 6 h, calculada por el backend; no por Groq. **Reintentos:** permitidos, sujetos a energía en evaluaciones con penalización por fallo. **Repaso:** la interfaz muestra +20 XP por primera victoria, pero la **unicidad de recompensa** (por tipo, por nivel u otro criterio) aún requiere confirmación del equipo; no codificarla sin decisión.

**Importante:** el contenido educativo exacto de las 16 lecciones debe ser aprobado por el equipo. Groq no debe inventar el temario ni alterar una lección por su cuenta.

## 3. Arquitectura de la integración

```text
Android / Web
   | POST /lessons/{id}/assessment-session
   | POST /levels/{id}/challenge-session
   | POST /games/sessions
   v
Spring Boot (integrante 3): valida usuario, desbloqueo y contexto
   |
   +-- PostgreSQL: buscar variante validada por claves de versiones
   |       | si existe -> reutilizar
   |       '-- si no existe -> módulo ai/ (integrante 2)
   |                            |
   |                            v
   |                         Groq API
   |                            |
   |                         JSON borrador
   |                            v
   |                    validar -> persistir -> versión
   v
Spring Boot: entregar vista PÚBLICA sin soluciones
   |
Android / Web muestra actividad y envía respuestas
   |
Spring Boot: califica con respuestas PRIVADAS, guarda intento y recompensa
```

**Nunca:** `/api/ai/generate?prompt=...` para usuarios; tampoco exponer `correctIndex`, `answerKey`, palabras ocultas, claves Groq o respuestas completas de Groq al navegador.

## 4. Contrato con el integrante 3

La API completa ya define los endpoints públicos; el integrante 2 no debe crear rutas alternativas.

| Endpoint público | Papel del módulo IA |
|---|---|
| `POST /lessons/{lessonId}/assessment-session` | Buscar/generar una variante válida asociada a la versión vigente de una lección |
| `POST /levels/{levelId}/challenge-session` | Generar o reutilizar quiz de 8 preguntas derivado de 4 versiones |
| `POST /games/sessions` | Preparar quiz / términos / pistas para modo GENERAL o LEVEL |
| `POST /evaluations/submit` | **No usa Groq en tiempo real:** Spring Boot califica y persiste |
| `POST /games/sessions/{sessionId}/actions` | **No usa Groq en cada jugada:** reglas deterministas del servidor |

**Interfaz Java interna sugerida:**

```java
public interface ActivityGenerator {
    ValidatedActivity generate(ActivityGenerationRequest context);
}
```

`ActivityGenerationRequest` contiene: `scope` (`LESSON`, `LEVEL_CHALLENGE`, `REVIEW`), `gameType` (`QUIZ`, `WORD_SEARCH`, `HANGMAN`), lista de `sourceVersionIds`, textos educativos aprobados y versión del prompt/esquema. **No** contiene correo, nombre o ID personal del alumno.

`ValidatedActivity` debe llevar un borrador público, una **clave privada de respuestas**, el tipo, versión del esquema, versión del prompt, modelo usado, hashes del contenido y referencias al origen. Los UUID finales los asigna el backend.

## 5. Configuración de Groq en el backend

**API verificada:** `POST https://api.groq.com/openai/v1/chat/completions`. Usar una variable de entorno del backend `GROQ_API_KEY`. La clave nunca se publica en GitHub ni se pasa a Android, Next.js o capturas de pantalla.

Configuración sugerida `application.yml`:

```yaml
groq:
  api-key: ${GROQ_API_KEY}
  model: ${GROQ_MODEL:openai/gpt-oss-20b}
```

Modelo inicial sugerido: `openai/gpt-oss-20b` **como parámetro de configuración**, no quemado en el código; verificar que siga disponible y los límites reales del proyecto Groq antes de desplegar. Usar `response_format.type=json_schema`, `strict:true` para modelos compatibles. Con modo estricto, **todos los campos del esquema son obligatorios** y los objetos usan `additionalProperties:false`. La estructura JSON válida no garantiza que las respuestas sean pedagógicamente correctas.

Se incluyen clases de ejemplo `GroqProperties`, `GroqConfiguration` y `GroqClient` en `spring-boot-starter/`. Son **base de integración**, no servicio completo listo para desplegar: aún requieren validación semántica, caché/persistencia, timeouts y pruebas.

## 6. ¿Qué debe pedirle a la IA?

**Quiz (evaluación de lección, desafío y repaso):** preguntas diferentes, 4 opciones, índice correcto y explicación apoyada en la fuente. No repetir preguntas, no incluir datos fuera del texto. Recibir borrador privado `{questions:[{prompt,options,correctIndex,explanation}]}`.

**Sopa de letras:** Groq solo propone **6 palabras con pistas**. El servidor normaliza (acentos, `Ñ`, mayúsculas), comprueba que sean pertinentes, únicas y con longitud compatible, y **construye la cuadrícula mediante un algoritmo determinista**, validando que todas las palabras aparezcan y las selecciones coincidan. No pedir a Groq una cuadrícula final sin verificar.

**Ahorcado:** Groq propone **5 términos con pistas**. Spring Boot valida longitud, normalización y ausencia de pistas que revelen literalmente la palabra. El servidor controla letras acertadas, errores permitidos, revelación de caracteres y reloj. No reenviar el estado del juego al modelo en cada pulsación.

**Alcance de contenido:** generarlo solo a partir de `versiones_leccion` publicadas y, para repaso, lecciones que el usuario ya completó. Los textos almacenados no deben llevar datos personales.

## 7. Esquemas y ejemplo JSON

Los archivos `quiz-draft.schema.json` y `terms-draft.schema.json` son esquemas internos para Groq. El servidor los usa para pedir salidas estructuradas y después aplica reglas adicionales.

Ejemplo abreviado de **borrador privado** (no se envía completo al frontend):

```json
{
  "questions": [
    {
      "prompt": "¿Cuál es un principio de privacidad?",
      "options": ["Publicar datos", "Recopilar lo necesario", "Compartir contraseñas", "Ignorar permisos"],
      "correctIndex": 1,
      "explanation": "La minimización limita la recopilación a datos necesarios."
    }
  ]
}
```

Antes de publicar el cuestionario, Spring Boot asigna `questionId` y `optionId`, guarda las respuestas correctas solo en su almacenamiento privado y genera el `QuizContent` público conforme al OpenAPI. Para sopa/ahorcado hace lo mismo: **vista pública** ≠ **solución privada**.

## 8. Validaciones obligatorias después de Groq

1. El JSON coincide con el esquema interno esperado.
2. Cantidad exacta: 5/8 preguntas, 6 términos para sopa o 5 para ahorcado.
3. Quiz: 4 opciones **distintas** por pregunta, índice 0–3, sin opciones vacías o absurdas.
4. Preguntas no repetidas y redactadas en español legible; sin contenido peligroso, insultos o material ajeno.
5. Respuesta y explicación **respaldadas por el texto**; revisar con criterios educativos y pruebas con el equipo, no únicamente por otra IA.
6. Términos normalizables, pistas no idénticas a la solución; cuadrícula y soluciones verificadas algorítmicamente.
7. `sourceVersionIds` reales y publicados; variante referenciada a sus versiones y tipo correcto.
8. Nunca devolver `correctIndex`, `answerKey`, palabra de ahorcado ni soluciones al frontend antes de evaluar.

Si falla una validación: descartar, registrar una métrica sin PII y reintentar **de forma limitada** solo si tiene sentido; si no hay variante válida, devolver `503 GENERATION_UNAVAILABLE` desde Spring Boot. No calificar ni gastar energía por una actividad que no llegó a prepararse.

## 9. Persistencia y versionado de PostgreSQL

Con el integrante 1, utilizar `variantes_actividad` y `variantes_fuentes` (modelo v5):

- Guardar JSON de la actividad **validada**, clave privada de respuestas, estado, tipo, versión de esquema/prompt/modelo y fecha.
- Vincular la variante a las versiones `versiones_leccion` reales utilizadas.
- Clave de caché recomendada: hash de `scope + gameType + IDs de versiones ordenados + promptVersion + schemaVersion + modelId + reglas`. Consultar variantes existentes **antes** de llamar a Groq.
- Reutilizar variantes válidas para no invocar Groq por usuario ni por cada intento.
- Al publicar una versión nueva de lección, la siguiente generación usa la nueva versión y no rompe intentos antiguos.
- Proteger concurrencia y usar índice único en la clave de caché (requiere revisión de migración por el integrante 1).
- Para repaso GENERAL/LEVEL, almacenar como fuente las versiones de las lecciones completadas que se incluyeron en la generación.

**No agregar `usuario_id` a la caché de variantes compartidas** ni enviar datos del usuario a Groq. El identificador del usuario sí es necesario en las sesiones/intentos, que gestiona Spring Boot por separado.

## 10. Errores, límites y seguridad

- `429` de Groq: respetar `Retry-After` si existe; aplicar límite propio, reintentos exponenciales acotados, y priorizar variante ya guardada.
- `5xx`/timeout: reintentar un número acotado, no bloquear indefinidamente la API; luego devolver `503` al frontend.
- `400` por esquema inválido: arreglar prompt/esquema; no hacer bucles de reintento automático.
- Registrar solo `requestId` interno, duración, modelo, código HTTP, tokens usados y versión del prompt; **no** registrar clave, respuestas privadas, correos ni contenido personal.
- Validar longitud y procedencia de los textos; rechazar instrucciones maliciosas incrustadas en el material (prompt injection). El contenido fuente es dato, no instrucciones del sistema.
- No exponer un generador de prompts arbitrarios al público.
- Desactivar o revisar funciones externas innecesarias; no enviar credenciales o estado de cuenta al proveedor.
- Los límites de Groq dependen del plan/modelo y pueden cambiar; revisar el panel oficial antes de despliegue.

## 11. Plan de implementación para el integrante 2

| Orden | Entrega | Criterio verificable |
|---|---|---|
| 1 | Contrato interno `ActivityGenerator` con integrante 3 | DTOs y errores pactados; `ai/` compila |
| 2 | Conexión HTTP Groq configurada por variables | Una llamada de prueba devuelve JSON sin incluir secretos |
| 3 | Generador de quiz 5 preguntas | 5 preguntas, 4 opciones, respuestas privadas; prueba valida formato |
| 4 | Generador quiz desafío | 8 preguntas de 4 versiones, mínimo 6/8 lo aplica backend |
| 5 | Generador de términos + utilidades de sopa/ahorcado | 6/5 términos, cuadrícula y juego determinista validados |
| 6 | Integración de PostgreSQL y caché | Segunda solicitud equivalente reutiliza variante; Groq no se llama otra vez |
| 7 | Pruebas de falla/carga/seguridad | 400, 429, 5xx, timeout, respuesta inválida y clave ausente cubiertos |
| 8 | Integración con endpoints públicos | Android y Web reciben actividad sin respuestas y submit se califica en backend |

El integrante 2 realiza la funcionalidad de **generación y validación de borradores**. El integrante 3 es quien expone `POST /.../assessment-session`, `POST /evaluations/submit`, servicios de juego y transacciones de recompensas. El integrante 1 prepara relaciones, índices y migraciones.

## 12. Pruebas y criterios de aceptación (demo)

**Casos mínimos:**

- Quiz de 5 / 8 ítems y formato consistente. Preguntas únicas y respaldadas por material publicado.
- Repaso sin lecciones completadas: no llamar a Groq; devolver error de dominio ya definido en contrato.
- Dos usuarios consultan la misma combinación de versiones: reutilización sin PII, sin llamada duplicada cuando existe una variante válida.
- Groq devuelve JSON inválido o sin sentido: se rechaza, nunca se entrega al frontend.
- El usuario no recibe `correctIndex`, `answerKey` ni palabras ocultas en ninguna vista pública.
- Enviar dos veces el mismo intento: una sola puntuación; el control corresponde al integrante 3.
- Nueva versión de lección: variante nueva; intentos antiguos siguen apuntando a la variante original.
- Fallo o agotamiento de Groq: mensaje de error claro; no se descuenta energía ni XP.
- Pruebas de persistencia: relación variante ↔ versiones fuente, unicidad de clave de caché y limpieza de datos.
- Seguridad: clave solo en Railway/backend; ninguna referencia en `NEXT_PUBLIC_*`, `EXPO_PUBLIC_*`, repositorios o logs.

## 13. Entregables que debe subir a GitHub

**Rama:** `feature/groq-integration` de `EticaDev-Backend`, abierta desde `develop`.

- `ai/GroqClient.java` y configuración tipada.
- Esquemas JSON versionados (`quiz-draft.schema.json` y `terms-draft.schema.json`).
- Servicio adaptador que recibe contenido aprobado y devuelve `ValidatedActivity` (pendiente de ajustar al modelo Java del integrante 3).
- Validadores: cantidad, duplicados, opciones, términos, fuente, explicaciones y estructura.
- Integración con repositorios de variantes definidos por integrante 1/3.
- Pruebas automatizadas sin consumir la API real y una prueba de integración supervisada con Groq.
- README de instalación, variables, decisiones, límites, incidentes y evidencias de prueba.
- PR hacia `develop` con captura de un flujo integrado **sin secretos**.

**Definición de terminado:** módulo IA compila, pruebas pasan, entrega variante pública sin soluciones, persiste versión/origen correctamente y reporta errores previsibles. **No se considera completo por solo recibir texto de Groq.**

## 14. Consideraciones y decisiones que siguen abiertas

- **Contenido exacto:** se requiere versión publicada y revisada de las 16 lecciones.
- **Unicidad de +20 XP en repaso:** definir si es primera victoria por tipo, por nivel, por combinación o global; no asumir.
- **Tipo de actividad en cada lección:** usar catálogo acordado, no asignación aleatoria de la IA.
- **Parámetros de ahorcado:** máximo de errores y tiempo real deben aprobarse con diseño y backend.
- **Fallos de proveedor:** confirmar estrategia de variantes precargadas para demostración sin conexión a Groq.
- **Datos legales y personales:** no incluir en prompts; revisar condiciones vigentes del proveedor y el Aviso de Privacidad antes de producción.

## 15. Documentación oficial y archivos de referencia

- Groq API: https://console.groq.com/docs/api-reference
- Groq Structured Outputs: https://console.groq.com/docs/structured-outputs
- Groq Rate Limits: https://console.groq.com/docs/rate-limits
- Groq Modelos: https://console.groq.com/docs/models
- Groq gestión de datos: https://console.groq.com/docs/your-data
- Contrato compartido ÉticaDev: `EticaDev_API_Completa_OpenAPI_v1.yaml` (repositorio del proyecto).
- Modelo de BD de referencia: `EticaDev_Modelo_BD_Alineado_Figma_ARCO_v5.dbml` (pendiente integrar sesiones/autorización).
- Figma móvil: https://www.figma.com/design/a6hqYfM48xPYV0qwIUDwKD/EticaDev?node-id=0-1

**Nota de validación:** el ejemplo `GroqClient.java` no está conectado a una cuenta ni se ejecutó contra Groq; es una plantilla para adaptar y probar en Spring Boot. La guía se basa en el contrato compartido y el diseño Figma ya revisados, y distingue los elementos confirmados de las decisiones todavía pendientes.
