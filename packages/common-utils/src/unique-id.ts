/** Counter for each scope, stored by scope object. Weak keys let a scope (and its counter) be garbage collected. */
const idCounters = new WeakMap<object, number>();

/**
 * Generates a deterministic id, unique within a scope.
 * Safe for SSR/static output (no randomness, so no hydration or build diffs).
 *
 * Utils can't access `Astro` directly, so in components pass `Astro.locals`
 * (a fresh object per page render) to restart the counter on every page.
 *
 * Call it before any `await`. After an `await`, concurrently rendered
 * siblings get ids in completion order, which can change between builds.
 *
 * @param scope - Object that owns the counter, e.g. `Astro.locals`.
 * @param prefix - Id prefix. Defaults to `"id"`.
 *
 * @returns Id like `id-1`, `id-2`, ...
 *
 * @example
 * const id = uniqueId(Astro.locals, "id"); // "id-1"
 */
export default function uniqueId(scope: object, prefix = "id"): string {
  const next = (idCounters.get(scope) ?? 0) + 1;
  idCounters.set(scope, next);
  return `${prefix}-${String(next)}`;
}
