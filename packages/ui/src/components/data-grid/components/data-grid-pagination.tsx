import { cn } from "@workspace/ui/lib/utils";
import { usePagination } from "@workspace/ui/hooks/use-pagination";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Field,
  FieldLabel,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@workspace/ui";
import { useIsMobile } from "@workspace/ui/hooks/use-mobile";

type PaginationProps = {
  page: number;
  pageSize: number;
  total: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (perPage: number) => void;
  className?: string;
};

export function DataGridPagination(props: PaginationProps) {
  const { page, pageSize, total, onPageChange, onPageSizeChange, className } =
    props;

  const isMobile = useIsMobile();

  const pagination = usePagination({
    page: page,
    onChange: onPageChange,
    total: Math.ceil(total / pageSize),
    siblings: isMobile ? 1 : 2,
    boundaries: isMobile ? 1 : 2,
    initialPage: 1,
  });

  const pageCount = Math.ceil(total / pageSize);
  const isFirstPage = page === 1;
  const isLastPage = page >= pageCount;

  return (
    <div
      className={cn("flex flex-wrap justify-end items-center gap-2", className)}
    >
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="select-rows-per-page" className="max-sm:hidden">
          Rows per page
        </FieldLabel>
        <Select
          value={pageSize.toString()}
          onValueChange={(value) => onPageSizeChange?.(Number(value))}
        >
          <SelectTrigger className="w-20" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Pagination className="flex-1 justify-end">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={pagination.previous}
              aria-disabled={isFirstPage}
              className={cn(isFirstPage && "pointer-events-none opacity-50")}
            />
          </PaginationItem>

          {pagination.range.map((pageItem, index) => {
            if (pageItem === "dots") {
              return (
                <PaginationItem key={index}>
                  <PaginationEllipsis />
                </PaginationItem>
              );
            }
            return (
              <PaginationItem key={index}>
                <PaginationLink
                  onClick={() => pagination.setPage(pageItem)}
                  isActive={page === pageItem}
                >
                  {pageItem}
                </PaginationLink>
              </PaginationItem>
            );
          })}

          <PaginationItem>
            <PaginationNext
              onClick={pagination.next}
              aria-disabled={isLastPage}
              className={cn(isLastPage && "pointer-events-none opacity-50")}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
