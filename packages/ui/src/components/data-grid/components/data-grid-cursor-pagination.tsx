import { cn } from "@workspace/ui/lib/utils";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@workspace/ui";

type CursorPaginationProps = {
  nextCursor?: string | null;
  prevCursor?: string | null;
  onCursorChange?: (cursor: string | null) => void;
  className?: string;
};

export function DataGridCursorPagination(props: CursorPaginationProps) {
  const { nextCursor, prevCursor, onCursorChange, className } = props;

  return (
    <div
      className={cn("flex flex-wrap justify-end items-center gap-2", className)}
    >
      <Pagination className="flex-1 justify-end">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => onCursorChange?.(prevCursor || null)}
              aria-disabled={!prevCursor}
              className={cn(!prevCursor && "pointer-events-none opacity-50")}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              onClick={() => onCursorChange?.(nextCursor || null)}
              aria-disabled={!nextCursor}
              className={cn(!nextCursor && "pointer-events-none opacity-50")}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
