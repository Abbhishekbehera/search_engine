import { pipeline } from '@xenova/transformers';

let extractor = null;

async function loadModel() {
  if (!extractor) {
    extractor = await pipeline(
      'feature-extraction',
      'Xenova/all-MiniLM-L6-v2'
    );
  }
  return extractor;
}

export async function generateEmbedding(text) {
  const model = await loadModel();

  const output = await model(text, {
    pooling: 'mean',
    normalize: true,
  });

  const vector = Array.from(output.data).map(Number);

  if (
    !Array.isArray(vector) ||
    vector.length !== 384 ||
    vector.some(v => typeof v !== 'number' || isNaN(v))
  ) {
    throw new Error('Invalid embedding vector');
  }

  return vector;
}