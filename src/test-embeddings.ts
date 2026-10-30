const chunk = {
  id: 1,
  text: "Amazon S3 permite cifrar archivos",
  source: "seguridad-s3.txt",
  embedding: [0.2, 0.5, 0.8]
};

const dimensionesEsperadas = 3;

console.log("Documento:", chunk.source);
console.log("Dimensiones:", chunk.embedding.length);

if (chunk.embedding.length === dimensionesEsperadas) {
  console.log("Embedding válido");
} else {
  console.log("Dimensiones incorrectas");
}
