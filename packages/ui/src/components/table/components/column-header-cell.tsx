import { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { cva } from "cva";
import { useTableContext } from "../context";
import { TableSpacing, TableVariant } from "../types";

const columnHeaderCell = cva({
  base: "text-start font-normal text-(--muted-foreground)",
  variants: {
    variant: {
      [TableVariant.None]: "",
      [TableVariant.Striped]: "border-t",
      [TableVariant.Bordered]: "border-e border-t",
    },
    spacing: {
      [TableSpacing.None]: "",
      [TableSpacing.Compact]: "p-1",
      [TableSpacing.Normal]: "px-4 py-2",
    },
  },
});

export type ColumnHeaderCellProps = ComponentPropsWithRef<"th"> & {
  as?: "th" | "div";
};

export function ColumnHeaderCell(props: ColumnHeaderCellProps) {
  const { className, as = "th", ...otherProps } = props;

  const { variant, spacing } = useTableContext();

  const Component = as as ElementType;

  return (
    <Component
      className={cn(columnHeaderCell({ variant, spacing }), className)}
      {...otherProps}
    />
  );
}
