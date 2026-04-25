import { ComponentPropsWithRef } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { TableStateContext } from "../context";
import { TableSpacing, TableVariant } from "../types";
import { cva } from "cva";

const DEFAULT_VARIANT = TableVariant.Striped;

const table = cva({
  base: "text-sm",
  variants: {
    variant: {
      [TableVariant.None]: "",
      [TableVariant.Striped]: "border-separate border-spacing-0",
      [TableVariant.Bordered]: "border-separate border-spacing-0",
    },
  },
  defaultVariants: {
    variant: DEFAULT_VARIANT,
  },
});

type TableProps = ComponentPropsWithRef<"table"> & {
  /**
   * @default TableVariant.Striped
   */
  variant?: TableVariant;
  spacing?: TableSpacing;
};

export function Table(props: TableProps) {
  const {
    className,
    variant = DEFAULT_VARIANT,
    spacing = TableSpacing.Normal,
    ...otherProps
  } = props;

  return (
    <TableStateContext.Provider
      value={{
        variant,
        spacing,
      }}
    >
      <table className={cn(table({ variant }), className)} {...otherProps} />
    </TableStateContext.Provider>
  );
}
