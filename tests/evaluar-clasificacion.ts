
import { readFileSync } from "node:fs";

const contenido = readFileSync(
  "tests/datasets/clasificacion.jsonl",
  "utf8"
);

const registros = contenido
  .trim()
  .split("\n")
  .map((linea) => JSON.parse(linea));

for (const registro of registros) {
  if (!registro.prompt || !registro.referenceResponse) {
    throw new Error("Registro incompleto");
  }
}

console.log("Registros verificados:", registros.length);
console.log("Todos contienen prompt y referenceResponse.");

const respuestasSimuladas = [
  "AWS",
  "JavaScript",
  "Bases de Datos",
  "JavaScript",
  "JavaScript",
  "Bases de Datos"
];

let aciertos = 0;

for (let i = 0; i < registros.length; i++) {
  const esperada = registros[i].referenceResponse;
  const obtenida = respuestasSimuladas[i];

  if (esperada === obtenida) {
    aciertos++;
  }
}

const accuracy = (aciertos / registros.length) * 100;

console.log("Aciertos:", aciertos);
console.log("Accuracy:", accuracy.toFixed(2) + "%");
