
import { invokeModel } from "./bedrock-service.js";

async function main() {
  console.log("Invocando Amazon Bedrock...");

  const response = await invokeModel();

  console.log(
    "Respuesta:",
    response.output?.message?.content?.[0]?.text
  );

console.log("Motivo de finalización:", response.stopReason);
  console.log("Tokens de entrada:", response.usage?.inputTokens);
  console.log("Tokens de salida:", response.usage?.outputTokens);
  console.log("Latencia:", response.metrics?.latencyMs, "ms");
}

main().catch((error: unknown) => {
  console.error(
    "La inferencia no se pudo completar:",
    error instanceof Error ? error.message : error
  );

  process.exitCode = 1;
});
