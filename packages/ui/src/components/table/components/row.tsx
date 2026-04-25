import { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { cva } from "cva";
import { useTableContext } from "../context";
import { TableVariant } from "../types";

const row = cva({
  base: "",
  variants: {
    variant: {
      [TableVariant.None]: "",
      [TableVariant.Striped]: "",
      [TableVariant.Bordered]:
        "[&>*:first-child]:border-s-0 [&>*:last-child]:border-e-0",
    },
  },
});

export type RowProps = ComponentPropsWithRef<"tr"> & {
  as?: "tr" | "div";
};

export function Row(props: RowProps) {
  const { className, as = "tr", ...otherProps } = props;

  const { variant } = useTableContext();

  const Component = as as ElementType;

  return (
    <Component className={cn(row({ variant }), className)} {...otherProps} />
  );
}
