import { createContext, ReactNode, RefObject, use } from "react";
import { DraggableAttributes } from "@dnd-kit/core";
import { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";

export const DataGridDataContext = createContext<{
  columnOrder?: string[];
  rowOrder?: string[];
  overlay?: ReactNode;
  tableRef: RefObject<HTMLTableElement | null>;
} | null>(null);

export function useDataGridState() {
  const context = use(DataGridDataContext);
  if (!context) {
    const err = new Error(
      "useDataGridState is missing in parent DataGridDataContext",
    );
    if (Error.captureStackTrace) Error.captureStackTrace(err, useDataGridState);
    throw err;
  }
  return context;
}

export const DataGridActionsContext = createContext<{
  setOverlay: (overlay: ReactNode) => void;
} | null>(null);

export function useDataGridActions() {
  const context = use(DataGridActionsContext);
  if (!context) {
    const err = new Error(
      "useDataGridActions is missing in parent DataGridActionsContext",
    );
    if (Error.captureStackTrace)
      Error.captureStackTrace(err, useDataGridActions);
    throw err;
  }
  return context;
}

export const RowContext = createContext<{
  dragHandlerProps: {
    attributes?: DraggableAttributes;
    listeners?: SyntheticListenerMap;
  };
  isInOverlay: boolean;
} | null>(null);

export function useRowData() {
  const context = use(RowContext);
  if (!context) {
    const err = new Error("useRowData is missing in parent RowContext");
    if (Error.captureStackTrace) Error.captureStackTrace(err, useDataGridState);
    throw err;
  }
  return context;
}
