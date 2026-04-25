import {
  TableColumnHeaderCell,
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@workspace/ui";
import { Header } from "@tanstack/react-table";
import { CSSProperties, ReactNode, Ref, useEffect, useRef } from "react";
import { getColumnPinningStyles, getRootColumn } from "../utils";
import { useDataGridActions, useDataGridState } from "../context";
import { useSortable } from "@dnd-kit/sortable";
import { syncRefs } from "@workspace/ui/lib/utils/sync-refs";
import { cn } from "@workspace/ui/lib/utils";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  EllipsisVerticalIcon,
  PinIcon,
} from "lucide-react";

type DataGridColumnHeaderCellProps<T> = {
  ref?: Ref<HTMLTableCellElement>;
  enable?: boolean;
  header: Header<T, unknown>;
  children?: ReactNode;
  className?: string;
};

export function DataGridColumnHeaderCell<T>(
  props: DataGridColumnHeaderCellProps<T>,
) {
  const { ref, enable, header, children, className, ...otherProps } = props;

  const { setOverlay } = useDataGridActions();
  const cellRef = useRef<HTMLTableCellElement | null>(null);
  const rootColumn = getRootColumn(header.column);
  const { columnOrder } = useDataGridState();
  const id = header.column.id;

  const canSort = enable && columnOrder?.includes(id);

  const {
    isOver,
    activeIndex,
    overIndex,
    attributes,
    isDragging,
    transition,
    listeners,
    setNodeRef,
  } = useSortable({
    id,
    disabled: !canSort,
  });

  useEffect(() => {
    if (!isDragging) return;
    setOverlay(
      <TableColumnHeaderCell
        as="div"
        className={cn(
          "bg-bg z-999 size-full cursor-grabbing border-transparent text-sm opacity-50",
          "shadow-[0_0px_1px_var(--color-fg-disabled)]",
        )}
      >
        <Content header={header}>{children}</Content>
      </TableColumnHeaderCell>,
    );
  }, [isDragging]);

  const style: CSSProperties = {
    transition,
    opacity: isDragging ? 0.5 : 1,
    width: `${rootColumn?.columnDef.size || header.column.columnDef.size}px`,
    minWidth: `${header.column.columnDef.minSize}px`,
    maxWidth: `${header.column.columnDef.maxSize}px`,
  };

  const colSpan = header.column.columnDef.meta?.header?.colSpan;
  const isHidden = !!header.column.columnDef.meta?.header?.hidden;
  if (isHidden) return null;

  const columnPiningStyles = getColumnPinningStyles(header.column);

  return (
    <TableColumnHeaderCell
      ref={syncRefs(ref, cellRef, setNodeRef)}
      key={header.id}
      colSpan={colSpan || header.colSpan}
      className={cn(
        "relative shrink-0 whitespace-nowrap transition-opacity",
        {
          "cursor-grab": canSort,
          "after:border-primary after:absolute after:inset-0 after:border-e-2":
            canSort && isOver && activeIndex < overIndex,
          "after:border-primary after:absolute after:inset-0 after:border-s-2":
            canSort && isOver && activeIndex > overIndex,
        },
        columnPiningStyles[1],
        className,
      )}
      style={{
        ...style,
        ...columnPiningStyles[0],
      }}
      {...attributes}
      {...listeners}
      {...otherProps}
    >
      <Content header={header}>{children}</Content>
    </TableColumnHeaderCell>
  );
}

type ContentProps<T> = {
  children?: ReactNode;
  header: Header<T, unknown>;
  className?: string;
};

function Content<T>(props: ContentProps<T>) {
  const { children, header, className } = props;

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <span className="line-clamp-1 w-full min-w-max">{children}</span>
      {!header.isPlaceholder && (
        <ColumnHeaderCellOptions header={header} className="-me-2 shrink-0" />
      )}
    </div>
  );
}

type ColumnHeaderCellOptionsProps = {
  header: Header<any, any>;
  className?: string;
};

export function ColumnHeaderCellOptions(props: ColumnHeaderCellOptionsProps) {
  const { header, className } = props;

  const { column } = header;

  if (header.column.getIsGrouped() || !column.accessorFn) return null;
  if (!column.getCanSort() && !column.getCanPin()) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" className={className}>
            <EllipsisVerticalIcon data-slot="icon" />
          </Button>
        }
      />
      <DropdownMenuContent align="center" className="sm:min-w-44">
        {column.getCanSort() && (
          <>
            {(!column.getIsSorted() || column.getIsSorted() == "desc") && (
              <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
                <ChevronUpIcon data-slot="start-icon" />
                Ascending
              </DropdownMenuItem>
            )}
            {(!column.getIsSorted() || column.getIsSorted() == "asc") && (
              <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
                <ChevronDownIcon data-slot="start-icon" />
                Descending
              </DropdownMenuItem>
            )}
            {(column.getIsSorted() == "asc" ||
              column.getIsSorted() == "desc") && (
              <>
                <DropdownMenuItem onClick={() => column.clearSorting()}>
                  Unsort
                </DropdownMenuItem>
              </>
            )}
          </>
        )}
        {column.getCanSort() && column.getCanPin() && <DropdownMenuSeparator />}
        {column.getCanPin() && (
          <>
            {(!column.getIsPinned() || column.getIsPinned() == "right") && (
              <>
                <DropdownMenuItem onClick={() => column.pin("left")}>
                  <PinIcon data-slot="start-icon" />
                  Pin to left
                </DropdownMenuItem>
              </>
            )}
            {(!column.getIsPinned() || column.getIsPinned() == "left") && (
              <>
                <DropdownMenuItem onClick={() => column.pin("right")}>
                  <PinIcon data-slot="start-icon" />
                  Pin to right
                </DropdownMenuItem>
              </>
            )}
            {column.getIsPinned() && (
              <DropdownMenuItem onClick={() => column.pin(false)}>
                Unpin
              </DropdownMenuItem>
            )}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
