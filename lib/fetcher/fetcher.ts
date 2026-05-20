import { FetchOptions } from './types';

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
      const errorMsg = `Fetch failed: ${response.status} ${response.statusText}`;

      console.error(
        `[FETCHER] API Error ${url.pathname}:`,
        errorMsg
      );

      throw new Error('Request failed');
    }

    return response.json();
  } catch (e) {
    console.error(
      `[FETCHER] Network Error ${endpoint}:`,
      e instanceof Error ? e.message : e
    );

    throw new Error('Request failed');
  }
}
