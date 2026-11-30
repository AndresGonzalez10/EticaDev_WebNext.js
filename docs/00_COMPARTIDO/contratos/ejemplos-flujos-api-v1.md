# ÉticaDev — Ejemplos de flujo de API v1.0

> Todos los UUID, contraseñas, tokens y respuestas de este documento son **datos ficticios ilustrativos**, no registros reales. Los resultados que siguen son ejemplos y no demuestran una API en ejecución.

## Formato de errores y autenticación

Las operaciones protegidas utilizan `Authorization: Bearer <accessToken>` en Android y en el **BFF de Next.js**. El navegador web solo utiliza la cookie de sesión del BFF. En las operaciones señaladas debe enviarse `Idempotency-Key` por solicitud.

```json
{
  "code": "CONTENT_LOCKED",
  "message": "Debes completar las lecciones previas.",
  "requestId": "req-ejemplo"
}
```

## 1. Registrar cuenta

`POST /api/v1/auth/register`

**Petición:**

```json
{
  "name": "Usuario Ejemplo",
  "email": "persona@ejemplo.com",
  "age": 20,
  "password": "UnaContrasenaDePrueba2026!",
  "legal": {
    "termsVersionId": "00000000-0000-4000-8000-000000000080",
    "termsAccepted": true,
    "privacyNoticeVersionId": "00000000-0000-4000-8000-000000000090",
    "privacyNoticeAcknowledged": true,
    "optionalConsents": []
  }
}
```

**Respuesta de ejemplo:**

```json
{
  "id": "00000000-0000-4000-8000-000000000001",
  "name": "Usuario Ejemplo",
  "email": "persona@ejemplo.com",
  "age": 20,
  "accountStatus": "ACTIVE",
  "createdAt": "2026-11-28T19:15:00Z",
  "updatedAt": null
}
```

## 2. Iniciar sesión

`POST /api/v1/auth/login`

**Petición:**

```json
{
  "email": "persona@ejemplo.com",
  "password": "UnaContrasenaDePrueba2026!"
}
```

**Respuesta de ejemplo:**

```json
{
  "accessToken": "eyJ...token_de_ejemplo",
  "refreshToken": "TOKEN_OPACO_DE_EJEMPLO_NO_REAL_123456789",
  "tokenType": "Bearer",
  "expiresInSeconds": 900,
  "user": {
    "id": "00000000-0000-4000-8000-000000000001",
    "name": "Usuario Ejemplo",
    "email": "persona@ejemplo.com",
    "age": 20,
    "accountStatus": "ACTIVE",
    "createdAt": "2026-11-28T19:15:00Z",
    "updatedAt": null
  }
}
```

## 3. Mostrar lección vigente

`GET /api/v1/lessons/{lessonId}`

**Respuesta de ejemplo:**

```json
{
  "id": "00000000-0000-4000-8000-000000000020",
  "levelId": "00000000-0000-4000-8000-000000000010",
  "title": "¿Qué es la ética en el desarrollo de software?",
  "position": 1,
  "status": "AVAILABLE",
  "estimatedMinutes": 5,
  "version": {
    "id": "00000000-0000-4000-8000-000000000030",
    "number": 1,
    "publishedAt": "2026-11-28T19:15:00Z"
  },
  "sections": [
    {
      "position": 1,
      "type": "CONCEPT",
      "title": "Concepto",
      "body": "La ética orienta las decisiones responsables."
    },
    {
      "position": 2,
      "type": "EXAMPLE",
      "title": "Ejemplo",
      "body": "Considerar la privacidad en una aplicación."
    },
    {
      "position": 3,
      "type": "KEY_POINTS",
      "title": "Puntos clave",
      "body": "Respeto, privacidad, responsabilidad.",
      "bullets": [
        "Respeto",
        "Privacidad",
        "Responsabilidad"
      ]
    }
  ],
  "assessmentAvailable": true,
  "activityType": "QUIZ"
}
```

## 4. Preparar actividad de una lección

`POST /api/v1/lessons/{lessonId}/assessment-session`

Cabecera: `Idempotency-Key: 00000000-0000-4000-8000-000000000111`

**Respuesta de ejemplo:**

```json
{
  "assessmentToken": "TOKEN_EVALUACION_FIRMADO_EJEMPLO",
  "variantId": "00000000-0000-4000-8000-000000000040",
  "scope": {
    "kind": "LESSON",
    "resourceId": "00000000-0000-4000-8000-000000000020"
  },
  "sourceVersions": [
    {
      "id": "00000000-0000-4000-8000-000000000030",
      "number": 1,
      "publishedAt": "2026-11-28T19:15:00Z"
    }
  ],
  "activity": {
    "type": "QUIZ",
    "questions": [
      {
        "id": "q1",
        "prompt": "Pregunta de ejemplo 1: ¿qué práctica es responsable?",
        "hint": null,
        "options": [
          {
            "id": "A",
            "text": "Una decisión ética"
          },
          {
            "id": "B",
            "text": "Ignorar el impacto"
          }
        ]
      },
      {
        "id": "q2",
        "prompt": "Pregunta de ejemplo 2: ¿qué práctica es responsable?",
        "hint": null,
        "options": [
          {
            "id": "A",
            "text": "Una decisión ética"
          },
          {
            "id": "B",
            "text": "Ignorar el impacto"
          }
        ]
      },
      {
        "id": "q3",
        "prompt": "Pregunta de ejemplo 3: ¿qué práctica es responsable?",
        "hint": null,
        "options": [
          {
            "id": "A",
            "text": "Una decisión ética"
          },
          {
            "id": "B",
            "text": "Ignorar el impacto"
          }
        ]
      },
      {
        "id": "q4",
        "prompt": "Pregunta de ejemplo 4: ¿qué práctica es responsable?",
        "hint": null,
        "options": [
          {
            "id": "A",
            "text": "Una decisión ética"
          },
          {
            "id": "B",
            "text": "Ignorar el impacto"
          }
        ]
      },
      {
        "id": "q5",
        "prompt": "Pregunta de ejemplo 5: ¿qué práctica es responsable?",
        "hint": null,
        "options": [
          {
            "id": "A",
            "text": "Una decisión ética"
          },
          {
            "id": "B",
            "text": "Ignorar el impacto"
          }
        ]
      }
    ]
  },
  "totalItems": 5,
  "minCorrect": 4,
  "firstPassXp": 100,
  "energyRequired": 1,
  "expiresAt": "2026-11-28T19:30:00Z"
}
```

## 5. Enviar evaluación y recibir calificación

`POST /api/v1/evaluations/submit`

Cabecera: `Idempotency-Key: 00000000-0000-4000-8000-000000000112`

**Petición:**

```json
{
  "assessmentToken": "TOKEN_EVALUACION_FIRMADO_EJEMPLO",
  "answers": [
    {
      "type": "QUIZ",
      "itemId": "q1",
      "optionId": "A"
    },
    {
      "type": "QUIZ",
      "itemId": "q2",
      "optionId": "A"
    },
    {
      "type": "QUIZ",
      "itemId": "q3",
      "optionId": "A"
    },
    {
      "type": "QUIZ",
      "itemId": "q4",
      "optionId": "A"
    },
    {
      "type": "QUIZ",
      "itemId": "q5",
      "optionId": "A"
    }
  ]
}
```

**Respuesta de ejemplo:**

```json
{
  "attemptId": "00000000-0000-4000-8000-000000000050",
  "scope": {
    "kind": "LESSON",
    "resourceId": "00000000-0000-4000-8000-000000000020"
  },
  "passed": true,
  "correctCount": 5,
  "totalItems": 5,
  "minimumRequired": 4,
  "energySpent": 0,
  "xpAwarded": 100,
  "newBadges": [
    {
      "id": "primer_paso",
      "name": "Primer paso"
    }
  ],
  "nextLessonUnlocked": true,
  "nextLevelUnlocked": false,
  "energy": {
    "current": 4,
    "maximum": 4,
    "nextRechargeAt": null,
    "regenerateOneEverySeconds": 21600,
    "serverTime": "2026-11-28T19:15:00Z"
  },
  "evaluatedAt": "2026-11-28T19:15:00Z"
}
```

## 6. Crear partida de repaso

`POST /api/v1/games/sessions`

Cabecera: `Idempotency-Key: 00000000-0000-4000-8000-000000000113`

**Petición:**

```json
{
  "gameType": "WORD_SEARCH",
  "mode": "GENERAL"
}
```

**Respuesta de ejemplo:**

```json
{
  "id": "00000000-0000-4000-8000-000000000100",
  "gameType": "WORD_SEARCH",
  "mode": "GENERAL",
  "levelId": null,
  "status": "ACTIVE",
  "activity": {
    "type": "WORD_SEARCH",
    "cells": [
      [
        "E",
        "T",
        "I",
        "C",
        "A"
      ],
      [
        "R",
        "S",
        "P",
        "T",
        "O"
      ]
    ],
    "targetWords": [
      {
        "id": "w1",
        "label": "ETICA"
      }
    ],
    "requiredWords": 1
  },
  "progress": {
    "completedItems": 0,
    "totalItems": 1,
    "mistakesRemaining": null,
    "currentItemId": null,
    "guessedLetters": [],
    "revealedMask": null,
    "foundWordIds": [],
    "quizAnswers": {}
  },
  "result": null,
  "startedAt": "2026-11-28T19:15:00Z",
  "expiresAt": "2026-11-28T19:30:00Z"
}
```

## 7. Registrar una acción de juego

`POST /api/v1/games/sessions/{sessionId}/actions`

Cabecera: `Idempotency-Key: 00000000-0000-4000-8000-000000000114`

**Petición:**

```json
{
  "action": {
    "type": "WORD_FOUND",
    "wordId": "w1",
    "startRow": 0,
    "startCol": 0,
    "endRow": 0,
    "endCol": 4
  }
}
```

**Respuesta:** objeto `GameSession` actualizado; el servidor valida la selección y termina la partida cuando corresponda.

## 8. Solicitar cancelación de cuenta

`POST /api/v1/users/me/deletion-request`

Cabecera: `Idempotency-Key: 00000000-0000-4000-8000-000000000115`

**Petición:**

```json
{
  "currentPassword": "UnaContrasenaDePrueba2026!",
  "acknowledgedConsequences": true
}
```

**Respuesta de ejemplo:**

```json
{
  "requestId": "00000000-0000-4000-8000-000000000060",
  "folio": "00000000-0000-4000-8000-000000000070",
  "status": "RECEIVED",
  "receivedAt": "2026-11-28T19:15:00Z",
  "message": "Solicitud de cancelación recibida.",
  "trackingInstructions": "Conserve el folio y contacte el canal oficial verificado si necesita seguimiento."
}
```

## Ejecución de la aplicación

- Android: `getLearningRules → login → home → getLevelDetail → getLesson → prepareLessonAssessment → submitAssessment`.
- Web: las mismas llamadas, hechas mediante el BFF de Next.js, conservando los datos del mismo usuario.
- Cuando el usuario completa el nivel: `prepareLevelChallenge → submitAssessment`, no se desbloquea el siguiente nivel antes de aprobar.
- Groq nunca es consumido directamente por Android/Web. El backend reutiliza preguntas validadas y preserva la versión original para cada intento.
- La sesión de evaluación firmada debe ser de **un solo uso**. Reintentos de red deben reusar `Idempotency-Key`, y un nuevo key no debe permitir duplicar la evaluación.
- En la cancelación se devuelve el folio antes de restringir las sesiones; el seguimiento posterior utiliza canal verificado.
