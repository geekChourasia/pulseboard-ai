let cache: number[] | null = null;

function latencies(count = 1_000_000) {
  if (cache) return cache;
  let seed = 42; // same data on every run
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return (cache = Array.from({ length: count }, () => Math.round(random() ** 3 * 2000)));
}

export function stats() {
  const sorted = [...latencies()].sort((a, b) => a - b);
  const p = (q: number) => sorted[Math.ceil(q * sorted.length) - 1];
  return { p50: p(0.5), p95: p(0.95), p99: p(0.99) };
}
