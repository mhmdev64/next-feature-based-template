export type PaginationParams = {
  page?: string | number | null;
  per_page?: string | number | null;
};

export type Pagination = {
  current_page: number;
  per_page: number;
  total: number;
};

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface PaginatedResponse<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
  prev_cursor: string;
  next_cursor: string;
}
