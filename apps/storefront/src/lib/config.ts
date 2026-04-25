export interface Config {
  BASE_API_URL: string;
  OUTPUT?: "standalone";
  DEFAULT_PAGE_SIZE: number;
}

export const getMissingConfig = (): string[] => {
  const missing: string[] = [];

  if (!process.env.NEXT_PUBLIC_BASE_API_URL)
    missing.push("NEXT_PUBLIC_BASE_API_URL");

  return missing;
};

export const config: Config = {
  BASE_API_URL: process.env.NEXT_PUBLIC_BASE_API_URL || "",
  OUTPUT: process.env.OUTPUT as "standalone" | undefined,
  DEFAULT_PAGE_SIZE: 40,
};
