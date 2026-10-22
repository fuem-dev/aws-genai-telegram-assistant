
import { createServer } from "node:http2";
import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";

let attempts = 0;

// Creamos un servidor local que simula Amazon Bedrock.
const server = createServer((_request, response) => {
  attempts++;

  console.log(`Intento ${attempts}`);

  response.setHeader("Content-Type", "application/json");

  if (attempts < 3) {
    response.writeHead(503, {
      "x-amzn-errortype": "ServiceUnavailableException",
    });

    response.end(
      JSON.stringify({ message: "Servicio temporalmente no disponible" })
    );
    return;
  }

  response.writeHead(200);
  response.end(
    JSON.stringify({
      output: {
        message: {
          role: "assistant",
          content: [{ text: "Respuesta simulada exitosa" }],
        },
      },
      stopReason: "end_turn",
      usage: {
        inputTokens: 5,
        outputTokens: 5,
        totalTokens: 10,
      },
      metrics: { latencyMs: 10 },
    })
  );
});

async function main() {
  // Usamos un puerto libre del equipo.
  server.listen(0, "127.0.0.1");

  await new Promise<void>((resolve) => {
    server.once("listening", resolve);
  });

  const address = server.address();

  if (!address || typeof address === "string") {
    throw new Error("No se pudo obtener el puerto local");
  }

  const client = new BedrockRuntimeClient({
    region: "us-east-2",
    endpoint: `http://127.0.0.1:${address.port}`,
    credentials: {
      accessKeyId: "TEST",
      secretAccessKey: "TEST",
    },
    maxAttempts: 3,
  });

  try {
    const result = await client.send(
      new ConverseCommand({
        modelId: "test-model",
        messages: [
          {
            role: "user",
            content: [{ text: "Hola" }],
          },
        ],
      })
    );

    console.log("Total de intentos:", attempts);
    console.log("Intentos reportados por SDK:", result.$metadata.attempts);
    console.log("Respuesta:", result.output?.message?.content?.[0]?.text);
  } finally {
    client.destroy();
    server.close();
  }
}

main().catch((error: unknown) => {
  console.error("Error de la prueba:", error);
  server.close();
  process.exitCode = 1;
});
