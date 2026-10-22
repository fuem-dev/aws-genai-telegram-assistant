import {
  ConverseCommand,
  type ConverseCommandOutput,
} from "@aws-sdk/client-bedrock-runtime";

import { bedrockClient } from "./bedrock.js";
import { createConverseCommand } from "./converse.js";
import { classifyBedrockError } from "./bedrock-errors.js";

type SendConverse = (
  command: ConverseCommand
) => Promise<ConverseCommandOutput>;

export async function invokeModel(
  modelId: string,
  send: SendConverse = (command) => bedrockClient.send(command)
): Promise<ConverseCommandOutput> {
  try {
    const command = createConverseCommand(modelId);

    return await send(command);
  } catch (error: unknown) {
    const category = classifyBedrockError(error);

    if (error instanceof Error) {
      console.error("Error al invocar Amazon Bedrock:", error.message);
      console.error("Categoría del error:", category);
    } else {
      console.error("Error desconocido al invocar Amazon Bedrock");
      console.error("Categoría del error:", category);
    }

    throw error;
  }
}