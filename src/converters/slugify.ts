/**
 * Convert a string to a URL-friendly slug
 * Removes special characters, converts to lowercase, replaces spaces with dashes
 */
export function slugify(str: string): string {
  return str
    .toString()
    .normalize('NFD') // split an accented letter in the base letter and the accent
    .replace(/[\u0300-\u036F]/g, '') // remove all previously split accents
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // remove non-word characters
    .replace(/[\s_-]+/g, '-') // replace spaces, underscores, and multiple dashes with single dash
    .replace(/^-+|-+$/g, ''); // remove leading and trailing dashes
}

/**
 * Convert a slug back to a readable string
 * Replaces dashes with spaces and capitalizes first letter of each word
 */
export function unslugify(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase());
}
