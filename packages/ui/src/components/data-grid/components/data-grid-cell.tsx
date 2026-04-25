import { TableCell } from "@workspace/ui";
import { getColumnPinningStyles } from "../utils";
import React from "react";
import { cn } from "@workspace/ui/lib/utils";
import { Cell, flexRender } from "@tanstack/react-table";
import { useRowData } from "../context";

type DataGridCellProps<T> = {
  cell: Cell<T, unknown>;
  rowSpan?: number;
  className?: string;
};

export function DataGridCell<T>(props: DataGridCellProps<T>) {
  const { cell, rowSpan, className } = props;

  const { isInOverlay } = useRowData();
  const columnPiningStyles = getColumnPinningStyles(cell.column);

  return (
    <TableCell
      as={isInOverlay ? "div" : "td"}
      key={cell.id}
      className={cn(
        "relative",
        columnPiningStyles[1],
        {
          // When is in drag and drop overlay
          "w-auto! border-t-transparent": isInOverlay,
        },
        className,
      )}
      style={{
        ...columnPiningStyles[0],
      }}
      {...(!isInOverlay && { rowSpan })}
    >
      <span
        className={cn("line-clamp-1 min-h-full w-full min-w-max", {
          "flex items-center": isInOverlay,
        })}
      >
        {flexRender(cell.column.columnDef.cell, cell.getContext())}
      </span>
    </TableCell>
  );
}
