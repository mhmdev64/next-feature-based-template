import { z } from "zod";
import { REGEX_PHONE } from "@/lib/constants/regex";
import { useTranslations } from "next-intl";

export function createAuthSignInInputSchema(
  t?: ReturnType<typeof useTranslations<never>>,
) {
  return z.object({
    username: z
      .string({
        error: t?.("authSignInInputSchema.username.required"),
      })
      .min(1, t?.("authSignInInputSchema.username.min"))
      .regex(REGEX_PHONE, t?.("authSignInInputSchema.username.invalid"))
      .or(z.email(t?.("authSignInInputSchema.username.invalid"))),
    password: z.string({
      error: t?.("authSignInInputSchema.password.required"),
    }),
  });
}

export const authSignInOutputSchema = z.object({
  resend_time: z.number().transform((value) => {
    return new Date(value * 1000);
  }),
});
