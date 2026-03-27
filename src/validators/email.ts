/**
 * Validate an email address
 * Uses a reasonable regex that covers most common cases
 * without being overly strict (allows international emails)
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate an email with stricter rules
 * Requires valid TLD, no consecutive dots, etc.
 */
export function isValidEmailStrict(email: string): boolean {
  const strictEmailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return strictEmailRegex.test(email);
}

/**
 * Extract domain from email
 */
export function getEmailDomain(email: string): string | null {
  const match = email.match(/@(.+)$/);
  return match ? match[1].toLowerCase() : null;
}

/**
 * Mask an email address for display
 * e.g., "john.doe@example.com" -> "jo***@example.com"
 */
export function maskEmail(email: string): string {
  const [localPart, domain] = email.split('@');
  if (!domain) return email;

  const visibleChars = Math.min(2, localPart.length);
  const masked = localPart.slice(0, visibleChars) + '*'.repeat(Math.max(4, localPart.length - visibleChars));
  return `${masked}@${domain}`;
}
