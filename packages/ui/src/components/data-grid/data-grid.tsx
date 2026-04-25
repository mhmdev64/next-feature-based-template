"use client";

import React, {
  CSSProperties,
  Fragment,
  ReactNode,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ColumnDef,
  createColumnHelper,
  ExpandedState,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getSortedRowModel,
  Row,
  RowData,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { cn } from "@workspace/ui/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableColumnHeaderCell,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { Skeleton, Button, Alert, ScrollArea } from "@workspace/ui";
import { ArrowLeftIcon } from "lucide-react";
import { TableSpacing, TableVariant } from "@workspace/ui";
import {
  arrayMove,
  horizontalListSortingStrategy,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { DataGridActionsContext, DataGridDataContext } from "./context";
import { DataGridColumnHeaderCell } from "./components/data-grid-column-header-cell";
import { DataGridCell } from "./components/data-grid-cell";
import { DataGridRow } from "./components/data-grid-row";
import { RowDragHandler } from "./components/row-drag-handler";
import { dropAnimationConfig } from "./utils";
import { createPortal } from "react-dom";
import { DataGridPagination } from "@workspace/ui/components/data-grid/components/data-grid-pagination";
import { DataGridCursorPagination } from "@workspace/ui/components/data-grid/components/data-grid-cursor-pagination";
import { AlertDescription } from "@workspace/ui/components/alert";

type DataGridProps<T extends RowData> = {
  header?: {
    onBack?: () => void;
    backClassName?: string;
    title: string | ReactNode;
    actions?: ReactNode;
    className?: string;
  };
  subHeader?: ReactNode;
  data: T[];
  columns: ColumnDef<T, any>[];
  renderSubComponent?: (row: Row<T>) => ReactNode;
  isLoading?: boolean;
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
  };
  onPageSizeChange?: (pageSize: number) => void;
  onPageChange?: (page: number) => void;
  cursorPagination?: {
    next_cursor: string | null;
    prev_cursor: string | null;
    onCursorChange: (cursor: string | null) => void;
  };
  onRowClick?: (row: Row<T>) => void;
  error?: string;
  className?: string;
  variant?: TableVariant;
  spacing?: TableSpacing;
  columnOrder?: string[];
  onColumnOrderChange?: (columnOrder: string[]) => void;
  rowOrder?: string[];
  onRowOrderChange?: (rowOrder: string[]) => void;
  onRowExpanded?: (row: Row<T>) => void;
  onRowCollapsed?: (row: Row<T>) => void;
  getRowId?: (originalRow: T) => string;
  hide?: {
    header?: boolean;
  };
  getRowClassName?: (row: Row<T>) => string;
  getRowStyle?: (row: Row<T>) => CSSProperties;
  getRowDraggingClassName?: (row: Row<T>) => string;
  skeleton?: ReactNode;
};

export function DataGrid<T extends RowData>(props: DataGridProps<T>) {
  const {
    header,
    subHeader,
    data,
    columns,
    renderSubComponent,
    className,
    isLoading,
    pagination,
    onPageSizeChange,
    onPageChange,
    cursorPagination,
    onRowClick,
    error,
    variant,
    spacing,
    columnOrder,
    onColumnOrderChange,
    rowOrder,
    onRowOrderChange,
    onRowExpanded,
    onRowCollapsed,
    getRowId,
    hide,
    getRowClassName,
    getRowStyle,
    getRowDraggingClassName,
    skeleton,
  } = props;

  const tableRef = useRef<HTMLTableElement | null>(null);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const headerColumnsRef = useRef<Record<string, HTMLElement | null>>({});
  const [overlay, setOverlay] = useState<ReactNode | null>(null);

  const id = useId();

  const rowDragHandlerId = "row-drag-handler" + id;

  const ourColumns = useMemo(() => {
    const columnHelper = createColumnHelper<T>();
    return [
      ...(rowOrder
        ? [
            columnHelper.display({
              id: rowDragHandlerId,
              header: "",
              size: 0,
              cell: () => (
                <div className="flex size-full items-center justify-center">
                  <RowDragHandler />
                </div>
              ),
            }),
          ]
        : []),
      ...columns,
    ];
  }, [columns, rowOrder, id]);

  const [expanded, setExpanded] = useState<ExpandedState>({});

  const table = useReactTable({
    data,
    columns: ourColumns,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onExpandedChange: (updater) => {
      const nextExpanded =
        typeof updater === "function" ? updater(expanded) : updater;

      if (typeof nextExpanded === "boolean") {
        setExpanded(nextExpanded);
        return;
      }

      const expandedRowId = Object.keys(nextExpanded).find(
        (id) =>
          nextExpanded[id] &&
          (typeof expanded === "boolean" ? !expanded : !expanded[id]),
      );

      if (expandedRowId) {
        const row = table.getRow(expandedRowId);
        if (row) {
          onRowExpanded?.(row);
        }
      }

      const collapsedRowId = Object.keys(expanded).find(
        (id) =>
          typeof expanded !== "boolean" && expanded[id] && !nextExpanded[id],
      );

      if (collapsedRowId) {
        const row = table.getRow(collapsedRowId);
        if (row) {
          onRowCollapsed?.(row);
        }
      }

      setExpanded(nextExpanded);
    },
    getRowCanExpand: () => true,
    getExpandedRowModel: getExpandedRowModel(),
    state: {
      sorting,
      expanded,
      columnOrder: useMemo(() => {
        return columnOrder ? [rowDragHandlerId, ...columnOrder] : undefined;
      }, [columnOrder]),
    },
  });

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 2,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        distance: 2,
      },
    }),
  );

  const isNotFound = !isLoading && !data?.length;

  const canSortColumns = !!columnOrder;
  const canSortRows = !!rowOrder;

  return (
    <DataGridDataContext
      value={{
        tableRef,
        columnOrder,
        rowOrder,
      }}
    >
      <DataGridActionsContext
        value={{
          setOverlay,
        }}
      >
        <DndContext onDragEnd={handleDragEnd} sensors={sensors}>
          <div
            className={cn(
              "flex max-w-full grow flex-col overflow-hidden",
              className,
            )}
          >
            {header && (
              <div
                className={cn(
                  "flex h-13 shrink-0 items-center gap-2 border-b p-2",
                  header.className,
                )}
              >
                {!!header.onBack && (
                  <Button
                    variant="ghost"
                    className={cn("-me-1.5", header.backClassName)}
                    onClick={header.onBack}
                  >
                    <ArrowLeftIcon data-slot="icon" />
                  </Button>
                )}
                {typeof header?.title == "string" ? (
                  <h2 className="ms-1 line-clamp-1 flex shrink-0 grow text-base font-semibold">
                    {header.title}
                  </h2>
                ) : (
                  header?.title
                )}
                {header.actions}
              </div>
            )}
            {subHeader}
            <ScrollArea className="group/data-grid-scroll-area w-0 min-w-full grow">
              <Table
                ref={tableRef}
                variant={variant}
                spacing={spacing}
                className={cn("z-1 w-full")}
              >
                <SortableContext
                  items={columnOrder || []}
                  strategy={horizontalListSortingStrategy}
                >
                  {!hide?.header && (
                    <TableHeader className="bg-background group-data-overflow-y-start/data-grid-scroll-area:shadow-b sticky top-0 z-50 transition">
                      {table.getHeaderGroups().map((headerGroup) => {
                        return (
                          <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                              const className =
                                header.column.columnDef.meta?.header?.className;
                              return (
                                <DataGridColumnHeaderCell<T>
                                  ref={(element) => {
                                    headerColumnsRef.current[header.column.id] =
                                      element;
                                  }}
                                  key={header.id}
                                  header={header}
                                  enable={canSortColumns}
                                  className={className}
                                >
                                  {header.isPlaceholder
                                    ? null
                                    : flexRender(
                                        header.column.columnDef.header,
                                        header.getContext(),
                                      )}
                                </DataGridColumnHeaderCell>
                              );
                            })}
                          </TableRow>
                        );
                      })}
                    </TableHeader>
                  )}
                </SortableContext>
                <TableBody>
                  <SortableContext
                    items={rowOrder || []}
                    strategy={verticalListSortingStrategy}
                  >
                    {(() => {
                      if (isLoading) {
                        return [...new Array(1)].map((_, index) => (
                          <TableRow key={index}>
                            {table.getAllLeafColumns().map((column) => (
                              <TableColumnHeaderCell
                                key={column.id}
                                className="group/cell"
                              >
                                {skeleton ? (
                                  skeleton
                                ) : (
                                  <span className="flex h-6 items-center">
                                    <Skeleton className="h-4 w-full min-w-4 rounded-full" />
                                  </span>
                                )}
                              </TableColumnHeaderCell>
                            ))}
                          </TableRow>
                        ));
                      }
                      if (!isLoading && !!table.getRowModel().rows.length) {
                        const rows = table.getRowModel().rows;
                        return rows.map((row) => (
                          <Fragment key={row.id}>
                            <DataGridRow
                              row={row}
                              enable={canSortRows}
                              className={cn(
                                "group/data-grid-row",
                                {
                                  "hover:bg-primary/5 cursor-pointer":
                                    !!onRowClick,
                                },
                                "even:bg-muted/50",
                                getRowClassName?.(row),
                              )}
                              onClick={(event) => {
                                const target = event.target as HTMLElement;
                                const currentElement =
                                  event.currentTarget as HTMLElement;
                                if (!currentElement.contains(target)) return;
                                onRowClick?.(row);
                              }}
                              getIsDraggingClassName={getRowDraggingClassName}
                              style={getRowStyle?.(row)}
                            >
                              {row.getVisibleCells().map((cell) => {
                                const rowSpan =
                                  cell.column.columnDef.meta?.getRowSpan?.(
                                    cell.row,
                                    rows,
                                  );
                                return (
                                  <DataGridCell
                                    key={cell.id}
                                    cell={cell}
                                    rowSpan={rowSpan}
                                    className={cn({
                                      /**
                                       * Hide cell if rowSpan be zero
                                       */
                                      hidden: rowSpan === 0,
                                      "bg-bg border-x first:border-s-0 last:border-e-0":
                                        rowSpan &&
                                        rowSpan > 0 &&
                                        (variant === TableVariant.Striped ||
                                          !variant),
                                    })}
                                  />
                                );
                              })}
                            </DataGridRow>
                            {row.getIsExpanded() && (
                              <TableRow>
                                <TableCell
                                  colSpan={row.getVisibleCells().length}
                                  className="p-0"
                                >
                                  {renderSubComponent?.(row)}
                                </TableCell>
                              </TableRow>
                            )}
                          </Fragment>
                        ));
                      }
                    })()}
                  </SortableContext>
                </TableBody>
                {typeof window !== "undefined" &&
                  createPortal(
                    <DragOverlay
                      dropAnimation={dropAnimationConfig}
                      zIndex={9999}
                    >
                      {overlay}
                    </DragOverlay>,
                    document.body,
                  )}
              </Table>
              {(() => {
                if (error) {
                  return (
                    <div className="border-t">
                      <Alert
                        variant="destructive"
                        className="max-w-md sticky inset-s-2 m-2"
                      >
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    </div>
                  );
                }
                if (isNotFound) {
                  return (
                    <div className="border-t">
                      <p className="sticky inset-s-0 py-8 text-center text-muted-foreground text-sm">
                        No results found
                      </p>
                    </div>
                  );
                }
                return null;
              })()}
            </ScrollArea>
            {pagination && (
              <div className="sticky bottom-px z-20 flex bg-background border-t p-2">
                <DataGridPagination
                  page={pagination.page || 1}
                  pageSize={pagination.pageSize || 1}
                  total={pagination.total || 0}
                  onPageSizeChange={onPageSizeChange}
                  onPageChange={onPageChange}
                  className="w-full"
                />
              </div>
            )}
            {cursorPagination && (
              <div className="sticky bottom-px z-20 flex bg-background border-t p-2">
                <DataGridCursorPagination
                  nextCursor={cursorPagination.next_cursor}
                  prevCursor={cursorPagination.prev_cursor}
                  onCursorChange={cursorPagination.onCursorChange}
                  className="w-full"
                />
              </div>
            )}
          </div>
        </DndContext>
      </DataGridActionsContext>
    </DataGridDataContext>
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    const isColumnOrdering =
      columnOrder &&
      columnOrder.length > 0 &&
      columnOrder?.some((item) => item == active.id) &&
      columnOrder?.some((item) => item == over?.id);
    if (isColumnOrdering && active && over && active.id !== over.id) {
      const oldIndex = columnOrder.indexOf(active.id as string);
      const newIndex = columnOrder.indexOf(over.id as string);
      // This is just a splice util
      const newColumnOrder = arrayMove(columnOrder, oldIndex, newIndex);
      onColumnOrderChange?.(newColumnOrder);
      return;
    }

    const isRowOrdering =
      rowOrder &&
      rowOrder.length > 0 &&
      rowOrder?.some((item) => item == active.id) &&
      rowOrder?.some((item) => item == over?.id);
    if (isRowOrdering && active && over && active.id !== over.id) {
      const oldIndex = rowOrder.indexOf(active.id as string);
      const newIndex = rowOrder.indexOf(over.id as string);
      // This is just a splice util
      const newRowOrder = arrayMove(rowOrder, oldIndex, newIndex);
      onRowOrderChange?.(newRowOrder);
      return;
    }
  }
}
