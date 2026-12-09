// Fills {placeholders} in a string, e.g. fill("Show card {n}", { n: 2 }).
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}
