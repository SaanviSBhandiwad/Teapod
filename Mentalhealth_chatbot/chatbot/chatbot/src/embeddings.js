const VOCAB_DIMENSIONS = 128;
const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for",
  "from", "has", "he", "in", "is", "it", "its", "of", "on",
  "that", "the", "to", "was", "were", "will", "with"
]);

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .filter((token) => !STOP_WORDS.has(token));
}

function hashToken(token) {
  let hash = 2166136261;
  for (let i = 0; i < token.length; i += 1) {
    hash ^= token.charCodeAt(i);
    hash = (hash * 16777619) >>> 0;
  }
  return hash;
}

export async function getEmbedding(text) {
  const tokens = normalizeText(text);
  const vector = new Array(VOCAB_DIMENSIONS).fill(0);

  tokens.forEach((token) => {
    const index = hashToken(token) % VOCAB_DIMENSIONS;
    vector[index] += 1;
  });

  const norm = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
  if (norm === 0) return vector;

  return vector.map((value) => value / norm);
}
