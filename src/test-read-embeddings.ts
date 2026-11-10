import { readFileSync } from "node:fs";

const contenido = readFileSync(
  "data/embeddings.json",
  "utf-8"
);

const documentos = JSON.parse(contenido);

console.log("Documentos cargados:", documentos.length);
console.log("Primer documento:", documentos[0].text);
