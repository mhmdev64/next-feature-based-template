import "@tanstack/react-table";
import { Row, RowData } from "@tanstack/react-table";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData> {
    header?: {
      hidden?: boolean;
      colSpan?: number;
      className?: string;
    };
    /**
     * Get the row span for a given cell. Return zero to hide it.
     * @param row
     * @param rows
     */
    getRowSpan?: (row: Row<TData>, rows: Row<TData>[]) => number | undefined;
  }
}

