/**
 * Encode a string to Base64
 * Works in both Node.js and browser environments
 */
export function base64Encode(str: string): string {
  if (typeof window !== 'undefined') {
    // Browser environment
    return btoa(str);
  }
  // Node.js environment
  return Buffer.from(str).toString('base64');
}

/**
 * Decode a Base64 string
 * Works in both Node.js and browser environments
 */
export function base64Decode(str: string): string {
  if (typeof window !== 'undefined') {
    // Browser environment
    return atob(str);
  }
  // Node.js environment
  return Buffer.from(str, 'base64').toString('utf-8');
}

/**
 * Encode a string to Base64 URL safe format
 * Replaces + with -, / with _, and removes = padding
 */
export function base64UrlEncode(str: string): string {
  return base64Encode(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

/**
 * Decode a Base64 URL safe string
 */
export function base64UrlDecode(str: string): string {
  // Restore padding
  const padding = '='.repeat((4 - (str.length % 4)) % 4);
  const base64 = str.replace(/-/g, '+').replace(/_/g, '/') + padding;
  return base64Decode(base64);
}
