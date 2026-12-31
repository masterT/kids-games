/** Deterministic generator (Park-Miller), started far enough for neighbouring seeds to differ. */
export function seededRng(seed: number): () => number {
  let state = seed;
  const next = () => (state = (state * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 3; i++) next();
  return next;
}
