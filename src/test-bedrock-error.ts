import type {
  ConverseCommandOutput,
} from "@aws-sdk/client-bedrock-runtime";

import { invokeModel } from "./bedrock-service.js";

// Simulamos un error de acceso a Amazon Bedrock.
const mockSendError = async (): Promise<ConverseCommandOutput> => {
  throw new Error(
    "ValidationException: Access to Bedrock models is not allowed"
  );
};

async function main() {
  try {
    await invokeModel("test-model-id", mockSendError);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error capturado:", error.message);
    } else {
      console.error("Error desconocido:", error);
    }
  }
}

main().catch(console.error);
