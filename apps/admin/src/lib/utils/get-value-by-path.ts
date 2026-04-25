export function getValueByPath<T>(
  object: T | null | undefined,
  path: string[],
): unknown {
  return path.reduce((previousValue, currentValue) => {
    return previousValue && typeof previousValue === "object"
      ? (previousValue as Record<string, unknown>)[currentValue]
      : undefined;
  }, object as unknown);
}
