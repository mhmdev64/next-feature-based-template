import { ReactNode } from "react";
import ProgressBarProvider from "@/app/providers/progress-bar-provider";
import { Toaster, AlertDialogManagerProvider } from "@workspace/ui";
import ReactQueryProvider from "./react-query-provider";
import { ThemeProvider } from "./theme-probider";
import { NextIntlClientProvider } from "next-intl";
import { AuthGuardProvider } from "@/modules/auth";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ReactQueryProvider>
      <NextIntlClientProvider>
        <ThemeProvider>
          <ProgressBarProvider>
            <Toaster />
            <AlertDialogManagerProvider />
            <AuthGuardProvider>{children}</AuthGuardProvider>
          </ProgressBarProvider>
        </ThemeProvider>
      </NextIntlClientProvider>
    </ReactQueryProvider>
  );
}
