"use client";

import { FocusEvent, useRef, useState, KeyboardEvent } from "react";
import { syncRefs } from "@workspace/ui/lib/utils/sync-refs";
import {
  TimeField,
  DateInput as RacDateInput,
  I18nProvider,
  DateSegment as RacDateSegment,
  DateSegmentProps,
} from "react-aria-components";
import { cn } from "@workspace/ui/lib/utils";
import { InputGroup, InputGroupAddon, InputGroupButton } from "@workspace/ui";
import { InputProps } from "@base-ui/react";
import { Time } from "@internationalized/date";
import { Clock8Icon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";

type Granularity = "hour" | "minute" | "second";

export type TimePickerProps = {
  ref?: React.Ref<HTMLInputElement>;
  className?: string;
  /**
   * Determines the smallest unit that is displayed in the time picker.
   * @default "minute"
   */
  granularity?: Granularity;
  /**
   * The step in minutes between time options in the dropdown.
   * @default 15
   */
  step?: number;
  value: Date | null;
  onChange: (value: Date | null) => void;
  popover?: {
    onClose?: () => void;
  };
  name?: InputProps["name"];
  onBlur?: InputProps["onBlur"];
  id?: InputProps["id"];
  disabled?: InputProps["disabled"];
  onKeyUp?: InputProps["onKeyUp"];
  invalid?: boolean;
};

export function TimePicker(props: TimePickerProps) {
  const {
    ref,
    className,
    value,
    onChange,
    id,
    invalid,
    disabled,
    onBlur,
    granularity = "minute",
    step = 15,
    popover,
    onKeyUp,
    ...otherProps
  } = props;

  const inputRef = useRef<HTMLInputElement | null>(null);

  const [open, setOpen] = useState(false);

  return (
    <I18nProvider locale="en-US">
      <InputGroup
        className={cn(
          "has-disabled:cursor-not-allowed",
          "has-[[data-slot=input-group-control]:focus-within]:border-ring",
          "has-[[data-slot=input-group-control]:focus-within]:ring-ring/50",
          "has-[[data-slot=input-group-control]:focus-within]:ring-3",
          className,
        )}
      >
        <TimeField
          data-slot="input-group-control"
          id={id}
          ref={syncRefs(inputRef, ref)}
          value={
            value
              ? new Time(
                  value.getHours(),
                  value.getMinutes(),
                  value.getSeconds(),
                )
              : null
          }
          onChange={(newValue) => {
            if (newValue) {
              const date = value ? new Date(value) : new Date();
              date.setHours(newValue.hour);
              date.setMinutes(newValue.minute);
              date.setSeconds(newValue.second);
              onChange?.(date);
              return;
            }
            onChange?.(null);
          }}
          className="flex grow p-0.75 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent flex-1"
          granularity={granularity}
          onBlur={onBlur as (e: FocusEvent<Element>) => void}
          isInvalid={invalid}
          hourCycle={24}
          hideTimeZone
          isDisabled={disabled}
          onKeyUp={onKeyUp as (e: KeyboardEvent) => void}
          {...otherProps}
        >
          <RacDateInput className="flex">
            {(segment) => <DateSegment segment={segment} />}
          </RacDateInput>
        </TimeField>
        <InputGroupAddon align="inline-end">
          <DropdownMenu
            open={open}
            onOpenChange={(newOpen) => {
              setOpen(newOpen);
              if (!newOpen) {
                popover?.onClose?.();
              }
            }}
          >
            <DropdownMenuTrigger
              render={
                <InputGroupButton
                  id="time-picker-dropdown"
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Select time"
                  disabled={disabled}
                >
                  <Clock8Icon />
                </InputGroupButton>
              }
            />
            <DropdownMenuContent
              className="w-32 max-h-60 overflow-y-auto"
              align="end"
              alignOffset={-2}
              sideOffset={10}
            >
              <DropdownMenuGroup>
                {generateTimeOptions(granularity, step).map((timeOption) => (
                  <DropdownMenuItem
                    key={timeOption.value}
                    onClick={() => {
                      const date = value ? new Date(value) : new Date();
                      date.setHours(timeOption.date.getHours());
                      date.setMinutes(timeOption.date.getMinutes());
                      date.setSeconds(timeOption.date.getSeconds());
                      onChange?.(date);
                      setOpen(false);
                      popover?.onClose?.();
                    }}
                  >
                    {timeOption.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
    </I18nProvider>
  );
}

export function DateSegment(props: DateSegmentProps) {
  const { className, ...otherProps } = props;

  return (
    <RacDateSegment
      className={cn(
        "flex items-center justify-center caret-transparent",
        "min-w-5 px-1.5 py-0.5 select-none",
        "text-sm",
        "data-focused:bg-primary data-focused:text-primary-foreground rounded-md uppercase",
        "data-[type=literal]:min-w-0 data-[type=literal]:px-px",
        "data-focused:data-invalid:bg-destructive data-focused:data-invalid:text-destructive-foreground",
        "data-placeholder:text-muted-foreground data-focused:data-placeholder:text-primary-foreground",
        "data-disabled:text-fg-disabled",
        "data-[type=literal]:first:hidden",
        "data-[type=literal]:last:hidden",
        className,
      )}
      {...otherProps}
    />
  );
}

function generateTimeOptions(granularity: Granularity, step: number) {
  const options = [];
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date();
  end.setHours(23, 59, 59, 999);

  const current = new Date(start);

  while (current <= end) {
    const label = current.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: granularity === "second" ? "2-digit" : undefined,
      hour12: false,
    });

    options.push({
      label,
      value: label,
      date: new Date(current),
    });

    if (granularity === "hour") {
      current.setHours(current.getHours() + 1);
    } else if (granularity === "minute") {
      current.setMinutes(current.getMinutes() + step);
    } else if (granularity === "second") {
      current.setSeconds(current.getSeconds() + step);
    }

    if (current.getDate() !== start.getDate()) break;
  }

  return options;
}
