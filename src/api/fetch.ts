export interface RequestConfig extends RequestInit {
  retries?: number;
  retryDelay?: number;
  timeout?: number;
}

export interface ApiClientConfig {
  baseURL?: string;
  headers?: Record<string, string>;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export class TimeoutError extends Error {
  constructor(message: string = 'Request timeout') {
    super(message);
    this.name = 'TimeoutError';
  }
}

/**
 * Typed fetch wrapper with error handling
 * @param url - URL to fetch
 * @param config - Request configuration
 * @returns Typed response
 */
export async function fetchJSON<T>(
  url: string,
  config: RequestConfig = {}
): Promise<T> {
  const response = await fetchWithConfig(url, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new ApiError(
      errorData?.message || `HTTP ${response.status}`,
      response.status,
      errorData
    );
  }

  return response.json() as Promise<T>;
}

/**
 * Fetch with timeout and retry logic
 */
async function fetchWithConfig(
  url: string,
  config: RequestConfig
): Promise<Response> {
  const { timeout = 10000, retries = 0, retryDelay = 1000, ...fetchConfig } = config;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  const attempt = async (attemptNumber: number): Promise<Response> => {
    try {
      const response = await fetch(url, {
        ...fetchConfig,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);

      if (attemptNumber < retries) {
        await sleep(retryDelay * Math.pow(2, attemptNumber));
        return attempt(attemptNumber + 1);
      }

      if (error instanceof Error && error.name === 'AbortError') {
        throw new TimeoutError();
      }

      throw error;
    }
  };

  return attempt(0);
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Create a reusable API client
 */
export function createApiClient(config: ApiClientConfig = {}) {
  const {
    baseURL = '',
    headers = {},
    timeout = 10000,
    retries = 0,
    retryDelay = 1000,
  } = config;

  return {
    async get<T>(endpoint: string, options: RequestConfig = {}): Promise<T> {
      return fetchJSON<T>(`${baseURL}${endpoint}`, {
        method: 'GET',
        headers: { ...headers, ...options.headers },
        timeout,
        retries,
        retryDelay,
        ...options,
      });
    },

    async post<T>(
      endpoint: string,
      body: unknown,
      options: RequestConfig = {}
    ): Promise<T> {
      return fetchJSON<T>(`${baseURL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
          ...options.headers,
        },
        body: JSON.stringify(body),
        timeout,
        retries,
        retryDelay,
        ...options,
      });
    },

    async put<T>(
      endpoint: string,
      body: unknown,
      options: RequestConfig = {}
    ): Promise<T> {
      return fetchJSON<T>(`${baseURL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
          ...options.headers,
        },
        body: JSON.stringify(body),
        timeout,
        retries,
        retryDelay,
        ...options,
      });
    },

    async patch<T>(
      endpoint: string,
      body: unknown,
      options: RequestConfig = {}
    ): Promise<T> {
      return fetchJSON<T>(`${baseURL}${endpoint}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
          ...options.headers,
        },
        body: JSON.stringify(body),
        timeout,
        retries,
        retryDelay,
        ...options,
      });
    },

    async delete<T>(endpoint: string, options: RequestConfig = {}): Promise<T> {
      return fetchJSON<T>(`${baseURL}${endpoint}`, {
        method: 'DELETE',
        headers: { ...headers, ...options.headers },
        timeout,
        retries,
        retryDelay,
        ...options,
      });
    },
  };
}

/**
 * Simple GET request with JSON parsing
 */
export async function getJSON<T>(url: string, config?: RequestConfig): Promise<T> {
  return fetchJSON<T>(url, { method: 'GET', ...config });
}

/**
 * Simple POST request with JSON body
 */
export async function postJSON<T>(
  url: string,
  body: unknown,
  config?: RequestConfig
): Promise<T> {
  return fetchJSON<T>(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    ...config,
  });
}
