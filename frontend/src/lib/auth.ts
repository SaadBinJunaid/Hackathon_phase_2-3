/**
 * Authentication helper functions
 * Feature: 003-nextjs-frontend-integration
 */

/**
 * Get JWT token from cookies
 */
export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  const cookies = document.cookie.split(';');
  const authCookie = cookies.find(c => c.trim().startsWith('auth_token='));
  return authCookie ? authCookie.split('=')[1] : null;
}

/**
 * Set JWT token in cookies
 */
export function setToken(token: string): void {
  if (typeof window === 'undefined') return;
  // Set cookie with 7 days expiry
  const maxAge = 7 * 24 * 60 * 60; // 7 days in seconds
  document.cookie = `auth_token=${token}; path=/; max-age=${maxAge}; SameSite=Lax${
    window.location.protocol === 'https:' ? '; Secure' : ''
  }`;
}

/**
 * Clear JWT token from cookies
 */
export function clearToken(): void {
  if (typeof window === 'undefined') return;
  document.cookie = 'auth_token=; path=/; max-age=0';
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getToken() !== null;
}
