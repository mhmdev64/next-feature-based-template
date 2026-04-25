import { createContext, use } from "react";
import { TableSpacing, TableVariant } from "./types";

export const TableStateContext = createContext<{
  variant: TableVariant;
  spacing: TableSpacing;
} | null>(null);

export function useTableContext() {
  const context = use(TableStateContext);
  if (!context) {
    const err = new Error(
      "useTableContext is missing in parent TableStateContext",
    );
    if (Error.captureStackTrace) Error.captureStackTrace(err, useTableContext);
    throw err;
  }
  return context;
}
