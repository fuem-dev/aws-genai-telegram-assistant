
import type {
  ConverseCommandOutput,
} from "@aws-sdk/client-bedrock-runtime";

import { invokeModel } from "./bedrock-service.js";
import { classifyBedrockError } from "./bedrock-errors.js";

// ==================================================
// PRUEBA 1: Clasificación de errores
// ==================================================

function testErrorClassification() {
  const throttlingError = new Error("Too many requests");
  throttlingError.name = "ThrottlingException";

  const validationError = new Error("Invalid request");
  validationError.name = "ValidationException";

  console.log(
    "ThrottlingException:",
    classifyBedrockError(throttlingError)
  );

  console.log(
    "ValidationException:",
    classifyBedrockError(validationError)
  );

  // Casos adicionales para completar la cobertura.
  const additionalCases = [
    ["InternalServerException", "retryable"],
    ["ServiceUnavailableException", "retryable"],
    ["AccessDeniedException", "non-retryable"],
    ["ResourceNotFoundException", "non-retryable"],
    ["UnknownException", "review-required"],
  ] as const;

  for (const [name, expected] of additionalCases) {
    const error = new Error("Simulated error");
    error.name = name;

    const actual = classifyBedrockError(error);

    if (actual !== expected) {
      throw new Error(
        `${name}: expected ${expected}, received ${actual}`
      );
    }

    console.log(`${name}: ${actual} — OK`);
  }
}

// ==================================================
// PRUEBA 2: Captura y propagación de errores
// ==================================================

const mockSendError = async (): Promise<ConverseCommandOutput> => {
  const error = new Error(
    "Access to Bedrock models is not allowed"
  );

  error.name = "ValidationException";

  throw error;
};

async function testErrorPropagation() {
  try {
    await invokeModel("test-model-id", mockSendError);

    // Si no se lanza un error, la prueba debe fallar.
    throw new Error("La prueba esperaba una excepción");
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      error.name === "ValidationException"
    ) {
      console.log("Error capturado:", error.message);
      console.log("Propagación del error: OK");
    } else {
      throw error;
    }
  }
}

// ==================================================
// Ejecutar ambas pruebas
// ==================================================

async function main() {
  console.log("=== Clasificación de errores ===");
  testErrorClassification();

  console.log("\n=== Captura y propagación ===");
  await testErrorPropagation();

  console.log("\nTodas las pruebas finalizaron correctamente.");
}

main().catch((error: unknown) => {
  console.error("Prueba fallida:", error);
  process.exitCode = 1;
});
