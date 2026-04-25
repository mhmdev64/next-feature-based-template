import { ComponentPropsWithRef } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { cva } from "cva";
import { useTableContext } from "../context";
import { TableVariant } from "../types";

const header = cva({
  base: "",
  variants: {
    variant: {
      [TableVariant.None]: "",
      [TableVariant.Striped]: "[&>tr:first-child>*]:border-t-0",
      [TableVariant.Bordered]: "[&>tr:first-child>*]:border-t-0",
    },
  },
});

type HeaderProps = ComponentPropsWithRef<"thead">;

export function Header(props: HeaderProps) {
  const { className, ...otherProps } = props;

  const { variant } = useTableContext();

  return (
    <thead className={cn(header({ variant }), className)} {...otherProps} />
  );
}
