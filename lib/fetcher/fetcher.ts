import { ApiResponse, FetchOptions } from './types';

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com';

export default async function fetcher<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T | null> {
  const { params, revalidate, headers: customHeaders, ...rest } = options;

  const baseUrl = API_BASE_URL;

  // 1. Construct URL with parameters
  const url = new URL(
    endpoint.startsWith('http') ? endpoint : `${baseUrl}${endpoint}`
  );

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
    const response = await fetch(url.toString(), fetchOptions);

    // Handle HTTP errors
    if (!response.ok) {
      let errorMsg = `Fetch failed: ${response.status} ${response.statusText}`;

      try {
        const errorJson = await response.json();
        errorMsg = errorJson.error?.message || errorJson.message || errorMsg;
      } catch {
        console.error(`[FETCHER] Response type is not a JSON`);
      }

      console.error(`[FETCHER] API Error ${url.pathname}:`, errorMsg);
      return null;
    }

    // Parse JSON response
    const json = await response.json();

    if (
      json &&
      typeof json === 'object' &&
      !Array.isArray(json) &&
      'success' in json &&
      'data' in json
    ) {
      return (json as ApiResponse<T>).data ?? null;
    }

    return json as T;
  } catch (e) {
    console.error(
      `[FETCHER] Network Error ${endpoint}:`,
      e instanceof Error ? e.message : e
    );
    return null;
  }
}
