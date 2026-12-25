import { siteConfig } from '../config/siteConfig';

const TOKEN_STORAGE_KEY = 'learngrid_auth_token';

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setAuthToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function isApiConfigured() {
  return Boolean(siteConfig.apiBaseUrl && siteConfig.apiBaseUrl.trim());
}

/**
 * REST client configured for NestJS + MongoDB backend integration.
 *
 * Expected NestJS endpoints (relative to VITE_API_BASE_URL):
 *   GET    /tuitions              ?q=&subject=&classLevel=&location=&mode=&status=
 *   GET    /tuitions/featured     ?limit=4
 *   GET    /tuitions/:id          (returns restricted fields when Bearer JWT is valid)
 *   POST   /auth/register
 *   POST   /auth/login
 *   GET    /auth/me
 *   POST   /auth/forgot-password
 *   POST   /contact
 */
export async function apiRequest(endpoint, options = {}) {
  if (!isApiConfigured()) {
    const error = new Error(
      'Database API is not connected yet. Set VITE_API_BASE_URL in your .env file to connect your backend.'
    );
    error.code = 'API_NOT_CONFIGURED';
    throw error;
  }

  const base = siteConfig.apiBaseUrl.replace(/\/+$/, '');
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const token = getAuthToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(`${base}${path}`, {
      ...options,
      headers,
    });
  } catch {
    const error = new Error(
      `Unable to reach the backend server at ${base}. Confirm your API server is running and CORS is enabled.`
    );
    error.code = 'NETWORK_ERROR';
    throw error;
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const payload = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    const message =
      (payload && (Array.isArray(payload.message) ? payload.message.join(' ') : payload.message)) ||
      `Request failed with status ${response.status}.`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return payload;
}
