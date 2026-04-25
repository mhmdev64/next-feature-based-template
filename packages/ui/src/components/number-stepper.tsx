"use client";

import { cn } from "@workspace/ui/lib/utils/cn";
import { MinusIcon, PlusIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePrevious } from "@workspace/ui/hooks/use-previous";
import * as React from "react";
import { NumberField } from "@base-ui/react/number-field";
import { Button } from "./button";

type NumberStepperProps = Omit<
  NumberField.Root.Props,
  "value" | "onValueChange"
> & {
  value: number;
  onValueChange?: (value: number) => void;
};

export function NumberStepper(props: NumberStepperProps) {
  const { value, onValueChange, min, max, className, ...otherProps } = props;

  const [isEditing, setIsEditing] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const prevValue = usePrevious(value);
  const swipeDirection =
    prevValue !== undefined ? value > (prevValue || 0) : true;

  const handleDisplayClick = () => {
    setIsEditing(true);
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
  };

  return (
    <NumberField.Root
      className={cn("flex items-center gap-1", className)}
      value={value}
      onValueChange={(value) => onValueChange?.(value || 0)}
      min={min}
      max={max}
      {...otherProps}
    >
      <NumberField.Group className="flex items-center gap-1">
        <NumberField.Decrement
          render={
            <Button variant="outline" size="icon-sm">
              <MinusIcon data-slot="icon" />
            </Button>
          }
        />

        <div className="relative overflow-hidden">
          <NumberField.Input
            ref={inputRef}
            className={cn(
              "text-on-surface relative min-w-10 w-12 shrink-0 justify-start p-1 text-center text-base leading-tight font-medium sm:text-sm",
              "bg-transparent border-none focus:outline-none",
              !isEditing && "sr-only hidden",
            )}
            onBlur={() => setIsEditing(false)}
          />
          {!isEditing && (
            <div
              className={cn(
                "text-on-surface relative min-w-10 w-12 cursor-text shrink-0 justify-start p-1 text-center text-base leading-tight font-medium select-none sm:text-sm",
                "focus-within:after:border-primary has-data-invalid:after:border-error focus-within:has-data-invalid:after:border-error after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:border-0 after:transition focus-within:after:border-2",
              )}
              onClick={handleDisplayClick}
            >
              <AnimatePresence
                initial={false}
                mode="popLayout"
                custom={swipeDirection}
              >
                {value
                  .toString()
                  .split("")
                  .map((digit, index) => {
                    return (
                      <motion.span
                        key={index + digit}
                        custom={swipeDirection}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        variants={variants}
                        transition={{
                          type: "spring",
                          damping: 40,
                          stiffness: 1000,
                          mass: 1,
                        }}
                        className="inline-block"
                      >
                        {digit}
                      </motion.span>
                    );
                  })}
              </AnimatePresence>
            </div>
          )}
        </div>

        <NumberField.Increment
          render={
            <Button variant="outline" size="icon-sm">
              <PlusIcon data-slot="icon" />
            </Button>
          }
        />
      </NumberField.Group>
    </NumberField.Root>
  );
}

const variants = {
  enter: (direction: boolean) => {
    return {
      y: direction ? "-50%" : "50%",
      opacity: 0,
    };
  },
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (direction: boolean) => {
    return {
      y: direction ? "50%" : "-50%",
      opacity: 0,
    };
  },
};
