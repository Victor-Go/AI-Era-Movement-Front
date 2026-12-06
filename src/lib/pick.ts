/** Pick top-level namespaces so client components only receive what they need. */
export function pick<T extends Record<string, unknown>, K extends keyof T>(obj: T, keys: readonly K[]) {
  const out = {} as Pick<T, K>;
  for (const k of keys) out[k] = obj[k];
  return out;
}
