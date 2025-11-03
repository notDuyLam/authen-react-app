const REFRESH_TOKEN_KEY = 'refresh_token';

// Access token stored in memory (module-level variable)
let accessToken: string | null = null;

/**
 * Set both access and refresh tokens
 * Access token is stored in memory, refresh token in localStorage
 */
export function setTokens(access: string, refresh: string): void {
  accessToken = access;
  localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
}

/**
 * Get the access token from memory
 */
export function getAccessToken(): string | null {
  return accessToken;
}

/**
 * Get the refresh token from localStorage
 */
export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

/**
 * Check if access token exists
 */
export function hasAccessToken(): boolean {
  return accessToken !== null;
}

/**
 * Clear both tokens
 */
export function clearTokens(): void {
  accessToken = null;
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

