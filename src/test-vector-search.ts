type Vector2D = [number, number];

const documents: {
  id: number;
  title: string;
  embedding: Vector2D;
}[] = [
  { id: 1, title: "Seguridad S3", embedding: [1, 0] },
  { id: 2, title: "Permisos IAM", embedding: [0.8, 0.6] },
  { id: 3, title: "Precios EC2", embedding: [0, 1] }
];

const query: Vector2D = [1, 0];

console.log("Documentos:", documents.length);
console.log("Consulta:", query);

function dotProduct(a: Vector2D, b: Vector2D): number {
  return a[0] * b[0] + a[1] * b[1];
}

for (const document of documents) {
  const score = dotProduct(query, document.embedding);

  console.log(`${document.title}: ${score.toFixed(2)}`);
}

const topK = documents
  .map((document) => ({
    title: document.title,
    score: dotProduct(query, document.embedding)
  }))
  .sort((a, b) => b.score - a.score)
  .slice(0, 2);

console.log("Top-K:", topK);

const umbral = 0.85;

const documentosFiltrados = topK.filter(
  (document) => document.score >= umbral
);

console.log("Documentos filtrados:", documentosFiltrados);