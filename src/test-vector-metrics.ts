function dotProduct(
  a: [number, number],
  b: [number, number]
): number {
  return a[0] * b[0] + a[1] * b[1];
}

const A: [number, number] = [2, 3];
const B: [number, number] = [4, 1];

console.log("Producto punto:", dotProduct(A, B));

function magnitude(v: [number, number]): number {
  return Math.sqrt(v[0] ** 2 + v[1] ** 2);
}
console.log("Magnitud:", magnitude([3, 4]));

function cosineSimilarity(
  a: [number, number],
  b: [number, number]
): number {
  return dotProduct(a, b) / (magnitude(a) * magnitude(b));
};
console.log(
  "Cosine Similarity:",
  cosineSimilarity([3, 4], [6, 8])
);

function euclideanDistance(
  a: [number, number],
  b: [number, number]
): number {
  return Math.sqrt(
    (a[0] - b[0]) ** 2 +
    (a[1] - b[1]) ** 2
  );
}

console.log(
  "Distancia euclidiana:",
  euclideanDistance([1, 1], [4, 5])
);