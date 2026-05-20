import { FetchOptions } from './types';

export class FetchError extends Error {
  status: number;
  info: unknown;

  constructor(message: string, status: number, info: unknown) {
    super(message);
    this.name = 'FetchError';
    this.status = status;
    this.info = info;
  }
}

const API_BASE_URL =
  process.env.API_BASE_URL ||
  'https://jsonplaceholder.typicode.com';

export default async function fetcher<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T | null> {
  const {
    params,
    revalidate,
    headers: customHeaders,
    ...rest
  } = options;

  const baseUrl = API_BASE_URL;

  // 1. Construct URL with parameters
  const url = new URL(
    endpoint.startsWith('http')
      ? endpoint
      : `${baseUrl}${endpoint}`
  );

  if (params) {
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined) {
        if (Array.isArray(val)) {
          val.forEach((v) => url.searchParams.append(key, String(v)));
        } else {
          url.searchParams.append(key, String(val));
        }
      }
    });
  }

  // 2. Prepare Headers
  const headers = new Headers(customHeaders);

  if (
    !headers.has('Content-Type') &&
    rest.body &&
    !(rest.body instanceof FormData)
  ) {
    headers.set('Content-Type', 'application/json');
  }

  // 3. Prepare Fetch Options
  const fetchOptions: RequestInit = {
    ...rest,
    headers,
  };

  // Next.js specific caching options
  if (revalidate !== undefined) {
    fetchOptions.next = {
      ...(revalidate !== undefined ? { revalidate } : {}),
    };
  }

  try {
    const response = await fetch(
      url.toString(),
      fetchOptions
    );

    // Handle HTTP errors
    if (!response.ok) {
      let info: unknown = null;
      try {
        info = await response.json();
      } catch {
        try {
          info = await response.text();
        } catch {
          // ignore
        }
      }

      let errorMsg = `Fetch failed: ${response.status} ${response.statusText}`;
      if (info && typeof info === 'object') {
        const infoObj = info as Record<string, unknown>;
        if (typeof infoObj.message === 'string') {
          errorMsg = infoObj.message;
        } else if (typeof infoObj.error === 'string') {
          errorMsg = infoObj.error;
        }
      } else if (typeof info === 'string' && info.trim() !== '') {
        errorMsg = info;
      }

      console.error(
        `[FETCHER] API Error ${url.pathname}:`,
        errorMsg
      );

      throw new FetchError(errorMsg, response.status, info);
    }

    return response.json();
  } catch (e) {
    if (e instanceof FetchError) {
      throw e;
    }

    const message = e instanceof Error ? e.message : 'Request failed';
    console.error(
      `[FETCHER] Network Error ${endpoint}:`,
      message
    );

    throw new FetchError(message, 0, e);
  }
}
