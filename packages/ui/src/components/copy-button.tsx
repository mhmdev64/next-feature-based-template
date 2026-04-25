"use client";

import { Button } from "./button";
import { CheckIcon, CopyIcon } from "lucide-react";
import { ComponentProps, useRef, useState } from "react";

type CopyButtonProps = ComponentProps<typeof Button> & {
  value: string;
  onCopy?: () => void;
};

export function CopyButton(props: CopyButtonProps) {
  const { value, onCopy, size, variant, ...otherProps } = props;

  const refId = useRef<NodeJS.Timeout | undefined>(undefined);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    clearTimeout(refId.current);
    navigator.clipboard.writeText(value).then(() => {
      setIsCopied(true);
      onCopy?.();
      refId.current = setTimeout(() => {
        setIsCopied(false);
      }, 1000);
    });
  };

  return (
    <Button
      size={size || "icon-xs"}
      onClick={handleCopy}
      variant={variant || "outline"}
      {...otherProps}
    >
      {!isCopied && <CopyIcon />}
      {isCopied && <CheckIcon />}
    </Button>
  );
}
