
export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type ApiRequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  /**
   * Application JWT to send as `Authorization: Bearer <token>`.
   * Omit it for endpoints that only need the Better Auth session cookie.
   */
  token?: string;
};

type ApiErrorPayload = {
  error?: unknown;
  message?: unknown;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ?? "";

async function readErrorMessage(response: Response): Promise<string> {
  const fallback = `API request failed with status ${response.status}`;
  const contentType = response.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return fallback;
  }

  try {
    const payload: unknown = await response.json();

    if (typeof payload === "object" && payload !== null) {
      const { error, message } = payload as ApiErrorPayload;
      const code = typeof error === "string" ? error.trim() : "";
      const text = typeof message === "string" ? message.trim() : "";

      if (text && code && code !== "APP_ERROR" && code !== text) {
        return `${text} (${code})`;
      }

      if (text) {
        return text;
      }

      if (code) {
        return code;
      }
    }
  } catch {
    // Keep the generic message when the error body is not valid JSON.
  }

  return fallback;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { body, headers, token, ...rest } = options;
  const requestHeaders = new Headers(headers);

  if (body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (token && !requestHeaders.has("Authorization")) {
    requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  // Temporary debug: never log the actual JWT.
  console.log("API Request Debug:", {
    path,
    hasToken: Boolean(token),
    hasAuthorizationHeader: requestHeaders.has("Authorization"),
  });

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  const response = await fetch(`${apiUrl}${normalizedPath}`, {
    ...rest,
    credentials: rest.credentials ?? "include",
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    throw new ApiError(await readErrorMessage(response), response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
