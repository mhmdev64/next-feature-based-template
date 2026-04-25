import { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { cva } from "cva";
import { useTableContext } from "../context";
import { TableSpacing, TableVariant } from "../types";

const cell = cva({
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
      [TableSpacing.Normal]: "px-4 py-2",
    },
  },
});

export type CellProps = ComponentPropsWithRef<"td"> & {
  as?: "td" | "div";
};

export function Cell(props: CellProps) {
  const { className, as = "td", ...otherProps } = props;

  const { variant, spacing } = useTableContext();

  const Component = as as ElementType;

  return (
    <Component
      className={cn(cell({ variant, spacing }), className)}
      {...otherProps}
    />
  );
}
