import { getRequestConfig } from "next-intl/server";
import { getUserLocale } from "@/modules/i18n/server";

/**
 * Is used by Next-Intl package to get the locale and messages for the current request.
 */
export default getRequestConfig(async () => {
  const locale = await getUserLocale();

  return {
    locale,
    messages: (await import(`../../../messages/${locale}.json`)).default,
  };
});
