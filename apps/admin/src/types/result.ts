export type Result<T> = {
  data: T;
};

export type ResultPaginated<T> = Result<T> & {
  current_page: number;
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
  prev_cursor: string;
  next_cursor: string;
};

export type ResultError<T> = {
  id: string;
  message: string;
  meta?: {
    errors: Record<keyof T, string[]>;
  };
};
