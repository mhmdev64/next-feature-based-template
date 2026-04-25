import { FieldValues, UseFormReturn } from "react-hook-form";

export function isFormHasError<T extends FieldValues = FieldValues>(
  form: UseFormReturn<T, unknown, undefined>,
): boolean {
  return Object.keys(form.formState.errors).length > 0;
}
