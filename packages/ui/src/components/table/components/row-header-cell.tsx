import { ComponentPropsWithRef } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { cva } from "cva";
import { useTableContext } from "../context";
import { TableSpacing, TableVariant } from "../types";

const rowHeaderCell = cva({
  base: "text-start",
  variants: {
    variant: {
      [TableVariant.None]: "",
      [TableVariant.Striped]: "border-t",
      [TableVariant.Bordered]: "border-e border-t",
    },
    spacing: {
      [TableSpacing.None]: "",
      [TableSpacing.Compact]: "p-1",
      [TableSpacing.Normal]: "px-4 py-3",
    },
  },
});

type RowHeaderCellProps = ComponentPropsWithRef<"th">;

export function RowHeaderCell(props: RowHeaderCellProps) {
  const { className, ...otherProps } = props;

  const { variant, spacing } = useTableContext();

  return (
    <th
      scope="row"
      className={cn(rowHeaderCell({ variant, spacing }), className)}
      {...otherProps}
    />
  );
}
