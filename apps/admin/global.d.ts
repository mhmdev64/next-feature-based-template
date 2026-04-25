import en from "../../message/en.json";
import { formats } from "@/i18n/request";
import { Locale } from "@/i18n/config";

declare module "next-intl" {
  interface AppConfig {
    Messages: typeof en;
    Formats: typeof formats;
    Locale: Locale;
  }
}
