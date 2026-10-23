# AWS GenAI Telegram Assistant

Proyecto de aprendizaje y portafolio desarrollado como parte de la preparación para **AWS Certified Generative AI Developer – Professional (AIP-C01)**.

## Objetivo

Construir progresivamente un asistente de Telegram utilizando Node.js, TypeScript y servicios de AWS, incorporando capacidades de inteligencia artificial generativa.

## Tecnologías

- Node.js 22
- TypeScript
- AWS SDK for JavaScript v3
- Amazon Bedrock
- Amazon Nova 2 Lite
- AWS IAM Identity Center

## Arquitectura actual

- `src/bedrock.ts`: configuración del cliente Amazon Bedrock Runtime.
- `src/bedrock-config.ts`: identificador del modelo predeterminado.
- `src/converse.ts`: construcción de solicitudes Converse.
- `src/bedrock-service.ts`: invocación del modelo y manejo de errores.
- `src/bedrock-errors.ts`: clasificación de excepciones.
- `src/run-bedrock.ts`: ejecución de inferencias reales.
- `src/test-bedrock-service.ts`: prueba de respuesta simulada.
- `src/test-bedrock-error.ts`: pruebas de clasificación y propagación de errores.
- `src/test-bedrock-retries.ts`: prueba de reintentos automáticos mediante servidor HTTP/2 local.

## Pruebas realizadas

**Completadas:**

- Autenticación con AWS mediante IAM Identity Center y STS.
- Configuración del perfil GLOBAL de Amazon Nova 2 Lite.
- Validación de respuestas simuladas.
- Clasificación de siete casos de error.
- Verificación de captura y propagación de excepciones.
- Verificación de tres intentos automáticos del AWS SDK.

**Pendientes:**

- Inferencia exitosa con Amazon Nova 2 Lite.
- Análisis de una respuesta real y su consumo de tokens.
- Integración del asistente con Telegram.

## Ejecutar las pruebas locales

```bash
npx tsc --noEmit
npx tsx src/test-bedrock-service.ts
npx tsx src/test-bedrock-error.ts
npx tsx src/test-bedrock-retries.ts
```

Las pruebas simuladas no requieren invocar modelos de AWS.

## Inferencia real

Modelo configurado:

`global.amazon.nova-2-lite-v1:0`

Región de entrada: `us-east-2`.

Para ejecutar utilizando el perfil de AWS configurado:

```bash
AWS_PROFILE=aip-c01 npx tsx src/run-bedrock.ts
```

Esta operación realiza una solicitud real a Amazon Bedrock y puede generar cargos si el modelo está habilitado.

### Limitación conocida

Al 22 de octubre de 2026, la cuenta de desarrollo presenta el siguiente error:

`Error 002: Access to Bedrock models is not allowed for this account`

AWS Support está revisando el caso `179190750600189`.

Las pruebas simuladas han sido satisfactorias, pero la inferencia real permanece pendiente. No debe considerarse completada hasta obtener una respuesta del modelo.

## Estado del proyecto

**Semana 3 — Amazon Bedrock: en desarrollo.**

Las siguientes etapas incorporarán progresivamente técnicas de prompt engineering, embeddings, RAG (Retrieval-Augmented Generation), Knowledge Bases, Agents y la integración con Telegram.

## Cierre de Semana 3 — Amazon Bedrock

Estado: trabajo local y conceptual completado.

### Verificaciones satisfactorias
- Cliente Bedrock Runtime y operación Converse.
- Autenticación con AWS IAM Identity Center.
- Configuración de Amazon Nova 2 Lite.
- Pruebas simuladas de inferencia.
- Clasificación y propagación de errores.
- Reintentos automáticos del AWS SDK.
- Diseño conceptual para integración con Telegram.
- Refuerzo de selección de modelos, RAG y fine-tuning.

### Prácticas pendientes por bloqueo de AWS
- Obtener una inferencia exitosa con Amazon Nova 2 Lite.
- Analizar una respuesta real: tokens, latencia y stopReason.

Caso AWS Support: 179190750600189.

### Seguimiento del aprendizaje
Los conceptos se seguirán evaluando mediante recuperación espaciada.
Una respuesta correcta inicial no implica dominio definitivo.