"use client";

import { ThemeProvider as BaseThemeProvider } from "next-themes";
import { ReactNode } from "react";
import { useTheme } from "@workspace/ui/hooks/use-theme";

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider(props: ThemeProviderProps) {
  const { children } = props;

  return (
    <BaseThemeProvider
      attribute="class"
      enableSystem
      themes={["light", "dark"]}
      storageKey="theme"
      defaultTheme="system"
    >
      <ThemeMetaProvider>{children}</ThemeMetaProvider>
    </BaseThemeProvider>
  );
}

type ThemeMetaProviderProps = {
  children: ReactNode;
};

export function ThemeMetaProvider(props: ThemeMetaProviderProps) {
  const { children } = props;

  const { resolvedTheme } = useTheme();

  return (
    <>
      <meta
        name="theme-color"
        content={resolvedTheme == "light" ? "hsl(0 0% 100%)" : "hsl(0 0% 12%)"}
      />
      {children}
    </>
  );
}
