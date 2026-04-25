import { ComponentProps, ReactNode } from "react";

export type Option = {
  value: unknown;
  label: ReactNode;
  icon?: (props: ComponentProps<"svg">) => ReactNode;
  description?: string;
  disabled?: boolean;
};
