function getCsrfToken(): string | null {
  const match = document.cookie.match(/(?:^|;\s*)e14_csrf=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface ApiFetchOptions extends RequestInit {
  /** Skip the automatic redirect to /login on 401. Used by auth checks. */
  skipAuthRedirect?: boolean;
}

export async function apiFetch<T>(
  url: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { skipAuthRedirect, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(fetchOptions.headers as Record<string, string>),
  };

  // Attach CSRF token for non-GET requests
  if (fetchOptions.method && !['GET', 'HEAD'].includes(fetchOptions.method.toUpperCase())) {
    const csrf = getCsrfToken();
    if (csrf) {
      headers['X-CSRF-Token'] = csrf;
    }
  }

  const response = await fetch(url, {
    ...fetchOptions,
    headers,
    credentials: 'same-origin',
  });

  if (response.status === 401) {
    if (!skipAuthRedirect) {
      window.location.href = '/login';
    }
    throw new ApiError(401, 'Sesion expirada');
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(
      response.status,
      (body as Record<string, string>).detail ??
        (body as Record<string, string>).error ??
        'Error en la solicitud',
    );
  }

  return response.json() as Promise<T>;
}
