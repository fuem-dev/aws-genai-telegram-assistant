import {
  ConverseCommand,
  type ConverseCommandOutput,
} from "@aws-sdk/client-bedrock-runtime";
import { classifyBedrockError } from "./bedrock-errors.js";
import { BEDROCK_MODEL_ID } from "./bedrock-config.js";

import { bedrockClient } from "./bedrock.js";
import { createConverseCommand } from "./converse.js";

type SendConverse = (
  command: ConverseCommand
) => Promise<ConverseCommandOutput>;

export async function invokeModel(
  modelId: string = BEDROCK_MODEL_ID,
  send: SendConverse = (command) => bedrockClient.send(command)
): Promise<ConverseCommandOutput> {
  try {
    const command = createConverseCommand(modelId);

    return await send(command);
  } catch (error: unknown) {
    const category = classifyBedrockError(error);
    console.error("Categoría del error:", category);
    if (error instanceof Error) {
      console.error("Error al invocar Amazon Bedrock:", error.message);
    } else {
      console.error("Error desconocido al invocar Amazon Bedrock");
    }

    throw error;
  }
}