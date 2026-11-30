# Contrato entre Spring Boot e integración Groq (Integrante 2)

## Alcance y separación
- **I2** desarrolla el módulo `com.eticadev.ai` (cliente Groq, prompts versionados, esquemas JSON, DTOs internos, pruebas de generación). No participa directamente en otorgamiento de XP, desbloqueo o energía.
- **I3** desarrolla servicios de casos de uso y persistencia: orquesta reutilización de variante, llama a un puerto interno de generación, valida permisos/catálogo/versión, persiste variante y expone preguntas sin clave de respuestas.
- **I1** define esquema SQL correspondiente (`variantes_actividad`, `variantes_fuentes`, `sesiones_evaluacion`, `sesiones_repaso`).

## Puerto Java sugerido (conceptual; no impone modificar código de I2)
`AiActivityGenerator.generate(GenerationRequest request) -> GenerationDraft`

`GenerationRequest` contiene exclusivamente:
- `contextType`: LECCION / DESAFIO_NIVEL / REPASO.
- `gameType`: QUIZ / SOPA / AHORCADO.
- `contentVersionIds`: UUIDs de versiones de lección; el backend es quien los consulta.
- `approvedEducationalContent`: fragmentos mínimos educativos definidos por el equipo, sin datos personales.
- `itemCount`, `locale`, `schemaVersion`.

`GenerationDraft` contiene:
- `publicContent`: preguntas/opciones/tablero/pistas que el usuario puede ver.
- `answerKey`: soluciones ocultas, solo servidor.
- `sourceVersionIds`, `schemaVersion`, `modelId`, información de validación.

## Flujo
1. Comprobar acceso del usuario a la lección o juego y disponibilidad de energía si corresponde.
2. Buscar variante existente validada que corresponda a contexto, versión y tipo.
3. Si falta, llamar a I2 con contenido educativo autorizado; validar estructura **y significado**; si no pasa, intentar variante alternativa validada o error controlado; persistir solo tras aprobación.
4. Crear `sesiones_evaluacion` o `sesiones_repaso` y responder con `publicContent` según OpenAPI; **jamás entregar `answerKey`**.
5. En envío/acción del usuario, calificar y persistir transaccionalmente sin invocar a Groq para decidir XP/energía.

## Estados y errores
- Groq timeout/cupo/JSON inválido/salida fuera de tema: no castigar al usuario con consumo de energía; recuperar variante de BD o responder error estandarizado, generalmente 503.
- No exponer clave de Groq, prompt con datos personales, respuestas correctas ni payload interno en logs o frontends.
- Generación de sopa y ahorcado requiere validar que palabras/conceptos y resultados son solubles, no solamente un JSON parseable.

## Pruebas de integración
- Generación sin red usando un `AiActivityGenerator` falso.
- Timeout, límite, JSON malformado, preguntas duplicadas, fuentes no publicadas.
- Reutilización variante válida sin llamar Groq por cada usuario.
- Ningún parámetro público recibe PII.
- Calificación/recompensa correctas incluso si Groq queda sin servicio después de preparar la actividad.
