import { ComponentPropsWithRef } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { cva } from "cva";
import { TableSpacing, TableVariant } from "../types";
import { useTableContext } from "../context";

const body = cva({
  base: "",
  variants: {
    variant: {
      [TableVariant.None]: "",
      [TableVariant.Striped]: "[&:last-child>*:last-child>*]:border-b",
      [TableVariant.Bordered]: "[&:last-child>*:last-child>*]:border-b",
    },
    spacing: {
      [TableSpacing.None]: "",
      [TableSpacing.Compact]: "p-1",
      [TableSpacing.Normal]: "px-4 py-2",
    },
  },
});

export type BodyProps = ComponentPropsWithRef<"tbody">;

export function Body(props: BodyProps) {
  const { className, ...otherProps } = props;

  const { variant, spacing } = useTableContext();

  return (
    <tbody
      className={cn(body({ variant, spacing }), className)}
      {...otherProps}
    />
  );
}
