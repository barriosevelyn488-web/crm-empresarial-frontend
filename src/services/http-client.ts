const DEFAULT_API_BASE_URL = '/api/v1';
const CSRF_HEADER_NAME = 'X-CSRF-Token';
const CSRF_COOKIE_CANDIDATES = ['csrf_token', 'XSRF-TOKEN'] as const;
const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

let inMemoryCsrfToken: string | null = null;

export interface ApiErrorPayload {
  readonly code?: string;
  readonly message?: string;
  readonly details?: unknown;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details: unknown;

  public constructor(status: number, message: string, code = 'API_ERROR', details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function setCsrfToken(token: string | null): void {
  inMemoryCsrfToken = token && token.trim().length > 0 ? token.trim() : null;
}

function readCookieValue(cookieName: string): string | null {
  if (typeof document === 'undefined' || !document.cookie) {
    return null;
  }

  const segments = document.cookie.split(';');
  for (const rawSegment of segments) {
    const trimmed = rawSegment.trim();
    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex <= 0) {
      continue;
    }
    const key = trimmed.slice(0, separatorIndex);
    if (key === cookieName) {
      const value = trimmed.slice(separatorIndex + 1);
      return decodeURIComponent(value);
    }
  }

  return null;
}

export function resolveCsrfToken(): string | null {
  if (inMemoryCsrfToken) {
    return inMemoryCsrfToken;
  }

  for (const cookieName of CSRF_COOKIE_CANDIDATES) {
    const cookieToken = readCookieValue(cookieName);
    if (cookieToken) {
      return cookieToken;
    }
  }

  return null;
}

export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim();
  if (!configured) {
    return DEFAULT_API_BASE_URL;
  }
  return configured.endsWith('/') ? configured.slice(0, -1) : configured;
}

function buildRequestUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getApiBaseUrl()}${normalizedPath}`;
}

export interface HttpRequestOptions<TBody = unknown> {
  readonly method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  readonly body?: TBody;
  readonly headers?: Readonly<Record<string, string>>;
  readonly signal?: AbortSignal;
}

function isErrorPayload(value: unknown): value is ApiErrorPayload {
  return typeof value === 'object' && value !== null;
}

export async function requestJson<TResponse, TBody = unknown>(
  path: string,
  options: HttpRequestOptions<TBody> = {},
): Promise<TResponse> {
  const method = options.method ?? 'GET';
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');

  const hasBody = options.body !== undefined;
  if (hasBody && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const csrfToken = resolveCsrfToken();
  if (csrfToken && (MUTATING_METHODS.has(method) || !headers.has(CSRF_HEADER_NAME))) {
    headers.set(CSRF_HEADER_NAME, csrfToken);
  }

  const response = await fetch(buildRequestUrl(path), {
    method,
    headers,
    credentials: 'include',
    body: hasBody ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  const responseCsrf = response.headers.get(CSRF_HEADER_NAME);
  if (responseCsrf) {
    setCsrfToken(responseCsrf);
  }

  const contentType = response.headers.get('content-type') ?? '';
  const isJson = contentType.includes('application/json');
  const parsedBody: unknown =
    response.status === 204 ? undefined : isJson ? await response.json() : await response.text();

  if (!response.ok) {
    if (isErrorPayload(parsedBody)) {
      throw new ApiError(
        response.status,
        parsedBody.message ?? `Error HTTP ${response.status}`,
        parsedBody.code ?? `HTTP_${response.status}`,
        parsedBody.details,
      );
    }

    throw new ApiError(
      response.status,
      typeof parsedBody === 'string' && parsedBody.length > 0
        ? parsedBody
        : `Error de comunicacion HTTP (${response.status})`,
      `HTTP_${response.status}`,
    );
  }

  return parsedBody as TResponse;
}

/**
 * Cliente HTTP tipado del Tier 1 (Presentacion).
 * Envia cookies HttpOnly mediante credentials: 'include' y adjunta X-CSRF-Token
 * automaticamente para proteger mutaciones contra ataques CSRF.
 */
export const httpClient = {
  get<TResponse>(
    path: string,
    options?: Omit<HttpRequestOptions<never>, 'method' | 'body'>,
  ): Promise<TResponse> {
    return requestJson<TResponse, never>(path, { ...options, method: 'GET' });
  },

  post<TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options?: Omit<HttpRequestOptions<TBody>, 'method' | 'body'>,
  ): Promise<TResponse> {
    return requestJson<TResponse, TBody>(path, { ...options, method: 'POST', body });
  },

  put<TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options?: Omit<HttpRequestOptions<TBody>, 'method' | 'body'>,
  ): Promise<TResponse> {
    return requestJson<TResponse, TBody>(path, { ...options, method: 'PUT', body });
  },

  patch<TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options?: Omit<HttpRequestOptions<TBody>, 'method' | 'body'>,
  ): Promise<TResponse> {
    return requestJson<TResponse, TBody>(path, { ...options, method: 'PATCH', body });
  },

  delete<TResponse>(
    path: string,
    options?: Omit<HttpRequestOptions<never>, 'method' | 'body'>,
  ): Promise<TResponse> {
    return requestJson<TResponse, never>(path, { ...options, method: 'DELETE' });
  },
} as const;
