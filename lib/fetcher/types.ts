export type FetchOptions = RequestInit & {
  params?: Record<string, string | number | boolean | undefined | string[]>;
  revalidate?: number | false;
};

export type ApiResponse<T> = {
  success: boolean;
  data: T | null;
  meta?: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
  error?: {
    code: string;
    message: string;
    details?: unknown[];
  };
};
