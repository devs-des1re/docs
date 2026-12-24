export function fill(template: string, values: Record<string, string>) {
  return template.replace(
    /\{(\w+)\}/g,
    (match, name: string) => values[name] ?? match,
  );
}
