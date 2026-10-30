const chunks = [
  { id: 1, embedding: [0.2, 0.5, 0.8] },
  { id: 2, embedding: [0.1, 0.4] },
  { id: 3, embedding: [0.6, 0.7, 0.9] }
];

const dimensionesEsperadas = 3;

for (const chunk of chunks) {
  if (chunk.embedding.length === dimensionesEsperadas) {
    console.log(`Chunk ${chunk.id}: válido`);
  } else {
    console.log(`Chunk ${chunk.id}: dimensiones incorrectas`);
  }
}
