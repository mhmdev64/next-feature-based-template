export const extractErrorMessages = (error: unknown): string[] => {
  if (!error) return [];
  if (typeof error === "string") return [error];
  if (Array.isArray(error)) return error.flatMap(extractErrorMessages);
  if (typeof error === "object") {
    if ("message" in error) return [error.message as string];
    return Object.values(error as Record<string, unknown>).flatMap(
      extractErrorMessages,
    );
  }
  return [];
};
