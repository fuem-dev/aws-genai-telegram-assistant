import { ConverseCommand } from "@aws-sdk/client-bedrock-runtime";

export function createConverseCommand(modelId: string) {
  return new ConverseCommand({
    modelId,

    messages: [
      {
        role: "user",
        content: [
          {
            text: "Explica en una frase qué es AWS Lambda.",
          },
        ],
      },
    ],

    inferenceConfig: {
      maxTokens: 200,
      temperature: 0,
    },
  });
}