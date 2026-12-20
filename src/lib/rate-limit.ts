/** In-memory limits. They reset on restart and apply per server process. */
const store = globalThis as typeof globalThis & { nblLimits?: Map<string, number[]> };
const hits: Map<string, number[]> = (store.nblLimits ??= new Map());

function recent(key: string, windowMs: number) {
  const now = Date.now();
  return (hits.get(key) ?? []).filter((time) => now - time < windowMs);
}

/** Counts this attempt and returns false once the limit is passed. */
export function allow(key: string, limit: number, windowMs: number) {
  const times = recent(key, windowMs);
  if (times.length >= limit) return false;
  hits.set(key, [...times, Date.now()]);
  if (hits.size > 5000) {
    const day = Date.now() - 86_400_000;
    for (const [name, values] of hits) if (!values.some((time) => time > day)) hits.delete(name);
  }
  return true;
}

export function blocked(key: string, limit: number, windowMs: number) {
  return recent(key, windowMs).length >= limit;
}

export function clearLimit(key: string) {
  hits.delete(key);
}

export function clientKey(headers: Headers) {
  return (headers.get("cf-connecting-ip") ?? headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown").trim().slice(0, 64);
}

export const minutes = (count: number) => count * 60_000;
export const day = minutes(24 * 60);
