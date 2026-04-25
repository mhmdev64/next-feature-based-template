import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { ResultError } from "@/types/result";

export function setFormErrors<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
>(
  form: UseFormReturn<TFieldValues, TContext, TTransformedValues>,
  error: ResultError<TFieldValues>,
) {
  if (!error?.meta?.errors) {
    form.setError("root", {
      message: error.message,
    });
    return;
  }

  Object.entries(error.meta.errors).forEach(([key, value]) => {
    if (value?.[0])
      form.setError(key as Path<TFieldValues>, {
        message: value[0],
      });
  });
}
