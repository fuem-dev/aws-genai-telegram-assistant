import type {
  ConverseCommandOutput,
} from "@aws-sdk/client-bedrock-runtime";

import { invokeModel } from "./bedrock-service.js";
import { classifyBedrockError } from "./bedrock-errors.js";

// ==================================================
// PRUEBA 1: Clasificación de errores
// Código de nuestra versión actual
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
}

// ==================================================
// PRUEBA 2: Captura y propagación de errores
// Código recuperado del commit a17f98c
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
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Error capturado:", error.message);
    } else {
      console.error("Error desconocido:", error);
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
}

main().catch(console.error);