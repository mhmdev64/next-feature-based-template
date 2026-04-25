import { ComponentProps, forwardRef } from "react";
import { cn } from "@workspace/ui/lib/utils";
import { cva } from "cva";
import { useTableContext } from "../context";
import { TableVariant } from "../types";

const footer = cva({
  base: "",
  variants: {
    variant: {
      [TableVariant.None]: "",
      [TableVariant.Striped]: "[&>tr:first-child>*]:border-t-0",
      [TableVariant.Bordered]: "[&>tr:first-child>*]:border-t-0",
    },
  },
});

type FooterProps = ComponentProps<"tfoot">;

const Footer = forwardRef<HTMLTableSectionElement, FooterProps>(
  (props, ref) => {
    const { className, ...otherProps } = props;

    const { variant } = useTableContext();

    return (
      <tfoot
        ref={ref}
        className={cn(footer({ variant }), className)}
        {...otherProps}
      />
    );
  },
);

Footer.displayName = "Footer";

export { Footer };
