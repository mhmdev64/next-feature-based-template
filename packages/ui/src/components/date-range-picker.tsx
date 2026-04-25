"use client";

import { FocusEvent, useRef, useState, KeyboardEvent } from "react";
import { syncRefs } from "@workspace/ui/lib/utils/sync-refs";
import {
  DateRangePicker as RacDateRangePicker,
  DateInput as RacDateInput,
  I18nProvider,
  DateSegment as RacDateSegment,
  DateSegmentProps,
  Group,
} from "react-aria-components";
import { cn } from "@workspace/ui/lib/utils";
import { InputGroup, InputGroupAddon, InputGroupButton } from "@workspace/ui";
import { InputProps } from "@base-ui/react";
import { parseAbsoluteToLocal } from "@internationalized/date";
import { CalendarIcon } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Calendar } from "@workspace/ui/components/calendar";

type Granularity = "day" | "hour" | "minute" | "second";

export type DateRangePickerProps = {
  ref?: React.Ref<HTMLInputElement>;
  className?: string;
  /**
   * Determines the smallest unit that is displayed in the date picker.
   * @default "day"
   */
  granularity?: Granularity;
  value: [Date, Date] | null;
  onChange: (value: [Date, Date] | null) => void;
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

export function DateRangePicker(props: DateRangePickerProps) {
  const {
    ref,
    className,
    value,
    onChange,
    id,
    invalid,
    disabled,
    onBlur,
    granularity = "day",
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
        <RacDateRangePicker
          data-slot="input-group-control"
          id={id}
          ref={syncRefs(inputRef, ref)}
          value={
            value?.[0] && value?.[1]
              ? {
                  start: parseAbsoluteToLocal(value[0].toISOString()),
                  end: parseAbsoluteToLocal(value[1].toISOString()),
                }
              : null
          }
          onChange={(value) => {
            if (value) {
              const startDate = value.start.toDate();
              const endDate = value.end.toDate();
              onChange?.([startDate, endDate] as any);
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
          <Group className="flex">
            <RacDateInput className="flex" slot="start">
              {(segment) => <DateSegment segment={segment} />}
            </RacDateInput>
            <span className="px-2" aria-hidden="true">
              -
            </span>
            <RacDateInput className="flex" slot="end">
              {(segment) => <DateSegment segment={segment} />}
            </RacDateInput>
          </Group>
        </RacDateRangePicker>
        <InputGroupAddon align="inline-end">
          <Popover
            open={open}
            onOpenChange={(newOpen) => {
              setOpen(newOpen);
              if (!newOpen) {
                popover?.onClose?.();
              }
            }}
          >
            <PopoverTrigger
              render={
                <InputGroupButton
                  id="date-picker"
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Select date range"
                  disabled={disabled}
                >
                  <CalendarIcon />
                  <span className="sr-only">Select date range</span>
                </InputGroupButton>
              }
            />
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="end"
              alignOffset={-2}
              sideOffset={10}
            >
              <Calendar
                mode="range"
                selected={value ? { from: value[0], to: value[1] } : undefined}
                onSelect={(dateRange) => {
                  if (dateRange?.from && dateRange?.to) {
                    onChange?.([dateRange.from, dateRange.to]);
                  } else if (!dateRange) {
                    onChange?.(null);
                  }
                }}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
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
