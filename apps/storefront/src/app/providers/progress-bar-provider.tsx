"use client";

import { ProgressProvider } from "@bprogress/next/app";
import { ReactNode } from "react";

type ProgressBarProviderProps = {
  children: ReactNode;
};

export default function ProgressBarProvider(props: ProgressBarProviderProps) {
  const { children } = props;

  return (
    <ProgressProvider
      height="3px"
      color="var(--color-primary)"
      options={{ showSpinner: false }}
      shallowRouting
    >
      {children}
    </ProgressProvider>
  );
}
