
import {
  ConverseCommand,
  type ConverseCommandOutput,
} from "@aws-sdk/client-bedrock-runtime";

import { invokeModel } from "./bedrock-service.js";

// Simulamos una respuesta de Amazon Bedrock.
const mockSend = async (
  command: ConverseCommand
): Promise<ConverseCommandOutput> => {
  console.log("Modelo utilizado:", command.input.modelId);

  return {
    $metadata: {
      httpStatusCode: 200,
    },

    output: {
      message: {
        role: "assistant",
        content: [
          {
            text: "AWS Lambda es un servicio de computación sin servidores.",
          },
        ],
      },
    },

    stopReason: "end_turn",

    usage: {
      inputTokens: 10,
      outputTokens: 15,
      totalTokens: 25,
    },

    metrics: {
      latencyMs: 120,
    },
  };
};

// Ejecutamos la prueba usando la respuesta simulada.
async function main() {
  const response = await invokeModel(undefined, mockSend);

  console.log("HTTP Status:", response.$metadata.httpStatusCode);
  console.log("Respuesta:", response.output?.message?.content?.[0]?.text);
  console.log("Tokens de entrada:", response.usage?.inputTokens);
  console.log("Tokens de salida:", response.usage?.outputTokens);
  console.log("Tokens totales:", response.usage?.totalTokens);
  console.log("Latencia:", response.metrics?.latencyMs, "ms");
}

main().catch(console.error);
