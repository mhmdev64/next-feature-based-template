"use server";

import { Locale } from "@/modules/i18n";
import { cookies } from "next/headers";
import { defaultLocale } from "@/modules/i18n";

const localeKey = "local";

export async function getUserLocale() {
  const cookieStore = await cookies();
  return (cookieStore.get(localeKey)?.value as Locale) || defaultLocale;
}

export async function setUserLocale(locale: Locale) {
  const cookieStore = await cookies();
  cookieStore.set(localeKey, locale);
}
