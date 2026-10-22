import { bedrockClient } from "./bedrock.js";
import { createConverseCommand } from "./converse.js";

async function main() {
  const region = await bedrockClient.config.region();
  const maxAttempts = await bedrockClient.config.maxAttempts();
  console.log("Máximo de intentos:", maxAttempts);

  const command = createConverseCommand("test-model-id");

  console.log("AWS Region:", region);
  console.log("Model ID:", command.input.modelId);
  console.log("Messages:", JSON.stringify(command.input.messages));
  console.log("Inference config:", command.input.inferenceConfig);
}

main().catch(console.error);