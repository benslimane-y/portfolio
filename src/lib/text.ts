/** Lower-cases and strips diacritics so "é" matches "e" in searches. */
export function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

/** True when every whitespace-separated term of `query` appears in `haystack`. */
export function matches(haystack: string, query: string): boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const target = normalize(haystack);
  return terms.every((term) => target.includes(term));
}
