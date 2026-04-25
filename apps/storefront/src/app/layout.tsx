import { cn } from "@/lib/utils/cn";
import Providers from "@/app/providers/providers";
import { Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { getLocale } from "next-intl/server";
import { getLangDir } from "rtl-detect";
import "./globals.css";

const interFont = Inter({ subsets: ["latin"], variable: "--font-sans" });

const jetbrainsMonoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "white",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const dir = getLangDir(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={cn(
        "font-sans",
        interFont.variable,
        jetbrainsMonoFont.variable,
      )}
    >
      <body className={cn("antialiased")}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
