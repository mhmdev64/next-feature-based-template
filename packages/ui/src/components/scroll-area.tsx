"use client";

import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "@workspace/ui/lib/utils";

function ScrollArea(props: BaseScrollArea.Root.Props) {
  const { className, children, ...otherProps } = props;

  return (
    <BaseScrollArea.Root
      data-slot="scroll-area"
      className={cn("relative flex flex-col overflow-hidden", className)}
      {...otherProps}
    >
      <BaseScrollArea.Viewport
        data-slot="scroll-area-viewport"
        className={cn(
          "focus-visible:ring-fg/50 flex size-full grow flex-col",
          "rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1",
          "translate-0",
        )}
      >
        {children}
      </BaseScrollArea.Viewport>
      <ScrollBar />
      <ScrollBar orientation="horizontal" />
    </BaseScrollArea.Root>
  );
}

function ScrollBar(props: BaseScrollArea.Scrollbar.Props) {
  const { className, orientation = "vertical", ...otherProps } = props;

  return (
    <BaseScrollArea.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "z-50 flex touch-none transition-colors select-none sm:p-0.75 print:hidden",
        "data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t sm:data-[orientation=horizontal]:h-2.5",
        "data-[orientation=horizontal]:h-1",
        "data-[orientation=horizontal]:border-t-transparent data-[orientation=vertical]:h-full",
        "data-[orientation=vertical]:border-l data-[orientation=vertical]:border-l-transparent sm:data-[orientation=vertical]:w-2.5",
        "data-[orientation=vertical]:w-1",
        "data-[orientation=horizontal]:px-3 data-[orientation=vertical]:py-3",
        "pointer-events-none opacity-0 transition-opacity duration-150 data-hovering:pointer-events-auto data-hovering:opacity-100",
        "data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[hovering=true]:pointer-events-auto data-[hovering=true]:opacity-100",
        "data-[scrolling=true]:pointer-events-auto data-[scrolling=true]:opacity-100 data-[scrolling=true]:duration-0",
        className,
      )}
      {...otherProps}
    >
      <BaseScrollArea.Thumb
        data-slot="scroll-area-thumb"
        className="bg-foreground/50 flex-1 rounded-full"
      />
    </BaseScrollArea.Scrollbar>
  );
}

export { ScrollArea, ScrollBar };
