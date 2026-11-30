# GROQ_ARCHITECTURE · dentro de EticaDev-Backend

**Propiedad del Integrante 2:** el módulo `com.eticadev.ai` dentro del proyecto Java existente del Integrante 3. No crear un segundo proyecto Spring Boot con su propio `/auth`, `/levels` ni base PostgreSQL.

## Árbol Java sugerido

```text
EticaDev-Backend/
└── src/
    ├── main/
    │   ├── java/com/eticadev/
    │   │   └── ai/
    │   │       ├── client/GroqClient.java
    │   │       ├── config/GroqConfiguration.java
    │   │       ├── config/GroqProperties.java
    │   │       ├── dto/GenerationRequest.java
    │   │       ├── dto/GenerationDraft.java
    │   │       ├── generator/AiActivityGenerator.java
    │   │       ├── generator/GroqActivityGenerator.java
    │   │       ├── prompt/PromptFactory.java
    │   │       ├── validation/GeneratedActivityValidator.java
    │   │       └── exception/AiGenerationException.java
    │   └── resources/
    │       └── groq/
    │           ├── quiz.schema.json
    │           ├── terms.schema.json
    │           ├── prompts/quiz-v1.txt
    │           ├── prompts/challenge-v1.txt
    │           └── prompts/review-v1.txt
    └── test/java/com/eticadev/ai/
        ├── GroqClientTest.java
        ├── GeneratedActivityValidatorTest.java
        └── GroqActivityGeneratorTest.java
```

No crear carpetas vacías sin código. Usar el paquete Java real acordado con I3; `com.eticadev` es nombre orientativo si el backend usa otro.

## Contrato interno de uso (no ruta REST)
`AiActivityGenerator.generate(GenerationRequest request) -> GenerationDraft`

**Request**: `contextType` (LECCION/DESAFIO_NIVEL/REPASO), `gameType` (QUIZ/SOPA/AHORCADO), `sourceVersionIds`, `approvedEducationalContent`, `itemCount`, `locale=es-MX`, `schemaVersion`, `requestCorrelationId` sin datos personales.

**Draft**: `publicContent` (preguntas o términos/pistas), `answerKey` (solo servidor), `sourceVersionIds`, `schemaVersion`, `modelId`, `promptVersion`, diagnóstico de validación.

## Flujo correcto
1. Usuario solicita actividad a Spring Boot desde Android o Web.
2. I3 autoriza acceso, revisa energía cuando aplica y busca en PostgreSQL una variante válida de los contenidos vigentes.
3. Si no existe, I3 obtiene la versión educativa oficial de PostgreSQL y llama al puerto `AiActivityGenerator` de I2.
4. I2 solicita JSON estructurado a Groq; valida estructura, cantidad, duplicados, respuestas inequívocas, coherencia, pistas y límites; devuelve **borrador**, nunca respuesta pública directa.
5. I3 decide si valida/publica, persiste variante en PostgreSQL y crea sesión; oculta `answerKey` al usuario.
6. I3 evalúa y concede recompensas transaccionalmente; I2 no calcula XP ni energía.

## Formatos
- `QUIZ_LECCION`: 5 preguntas, umbral 4/5.
- `QUIZ_DESAFIO`: 8 preguntas, umbral 6/8.
- `QUIZ_REPASO`: 5 preguntas, umbral 4/5.
- `SOPA_REPASO`: 6 conceptos seleccionados de contenidos completados. Backend/UI construye cuadrícula soluble; Groq no decide puntos.
- `AHORCADO_REPASO`: 5 conceptos con pistas verificables, sin palabras fuera del contenido aprobado.

## Restricciones
- No enviar datos personales, tokens, correo, nombre, respuestas del usuario ni historial de progreso a Groq.
- No aceptar que Groq invente una lección, una ley, un artículo, definiciones no respaldadas o una respuesta correcta ambigua.
- `JSON Schema strict` solo en modelos que lo soportan; validar semántica y estructura de todos modos.
- Responder con manejo de errores: 429, 5xx, timeout, JSON inválido, calidad fallida. Backoff limitado, circuit breaker si amerita, métricas sin PII.
- Evitar invocaciones repetidas innecesarias: la decisión de reutilización/caché en BD corresponde al servicio del Integrante 3.
- No exponer endpoint nuevo directamente al navegador ni instalar clave Groq en Next.js.

## Referencias
- `00_COMPARTIDO/CONTRATO_INTERNO_GROQ.md`
- `02_INTEGRANTE_2_WEB_GROQ/groq_starter/` (plantilla, no integración probada)
- `https://console.groq.com/docs/structured-outputs`
