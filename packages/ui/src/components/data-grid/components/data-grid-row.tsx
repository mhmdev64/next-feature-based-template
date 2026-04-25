import { TableRow } from "@workspace/ui";
import { Row } from "@tanstack/react-table";
import React, {
  CSSProperties,
  MouseEventHandler,
  ReactNode,
  Ref,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { useSortable } from "@dnd-kit/sortable";
import { syncRefs } from "@workspace/ui/lib/utils/sync-refs";
import { cn } from "@workspace/ui/lib/utils";
import { RowContext, useDataGridActions, useDataGridState } from "../context";

type DataGridRowProps<T> = {
  ref?: Ref<HTMLTableRowElement>;
  enable?: boolean;
  row: Row<T>;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLTableRowElement>;
  className?: string;
  style?: CSSProperties;
  getIsDraggingClassName?: (row: Row<T>) => string;
};

export function DataGridRow<T>(props: DataGridRowProps<T>) {
  const {
    ref,
    enable,
    row,
    children,
    className,
    style,
    getIsDraggingClassName,
    ...otherProps
  } = props;

  const rowRef = useRef<HTMLTableRowElement | null>(null);
  const { setOverlay } = useDataGridActions();
  const { rowOrder } = useDataGridState();
  const canSort = enable && rowOrder?.includes(row.id);

  const {
    active,
    isOver,
    activeIndex,
    overIndex,
    isDragging,
    transition,
    setNodeRef,
    attributes,
    listeners,
  } = useSortable({
    id: row.id,
    disabled: !canSort,
  });

  const isValidActive = useMemo(() => {
    return active?.id ? !!rowOrder?.includes(active.id as string) : false;
  }, [active, rowOrder]);

  useEffect(() => {
    if (!isDragging) return;
    setOverlay(
      <RowContext
        value={{
          dragHandlerProps: {},
          isInOverlay: true,
        }}
      >
        <TableRow
          as="div"
          className={cn(
            "flex text-sm",
            "bg-bg relative z-999 flex size-full shrink-0 cursor-grabbing border-transparent",
            "shadow-[0_0px_1px_var(--color-fg-disabled)]",
          )}
        >
          {children}
        </TableRow>
      </RowContext>,
    );
  }, [isDragging]);

  const ourStyle: CSSProperties = {
    transition,
    opacity: isDragging ? 0.25 : 1,
  };

  return (
    <RowContext
      value={{
        dragHandlerProps: {
          listeners,
          attributes,
        },
        isInOverlay: false,
      }}
    >
      <TableRow
        ref={syncRefs(ref, rowRef, setNodeRef)}
        className={cn(
          "relative shrink-0 whitespace-nowrap transition-opacity",
          className,
          {
            "after:border-primary after:absolute after:inset-0 after:border-b-2":
              canSort && isValidActive && isOver && activeIndex < overIndex,
            "after:border-primary after:absolute after:inset-0 after:border-t-2":
              canSort && isValidActive && isOver && activeIndex > overIndex,
          },
          isDragging && getIsDraggingClassName?.(row),
        )}
        style={{ ...ourStyle, ...style }}
        {...otherProps}
      >
        {children}
      </TableRow>
    </RowContext>
  );
}
