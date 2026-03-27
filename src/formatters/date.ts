export type DateInput = Date | string | number;

/**
 * Format a date with Intl.DateTimeFormat
 */
export function formatDate(
  date: DateInput,
  options: Intl.DateTimeFormatOptions = {},
  locale: string = 'es-CL'
): string {
  const d = normalizeDate(date);
  if (!d) return '';

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  };

  return new Intl.DateTimeFormat(locale, defaultOptions).format(d);
}

/**
 * Format a date as short format (DD/MM/YYYY)
 */
export function formatDateShort(date: DateInput, locale: string = 'es-CL'): string {
  return formatDate(date, { year: 'numeric', month: '2-digit', day: '2-digit' }, locale);
}

/**
 * Format a date with time
 */
export function formatDateTime(date: DateInput, locale: string = 'es-CL'): string {
  return formatDate(
    date,
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    },
    locale
  );
}

/**
 * Format a relative time (e.g., "hace 5 minutos", "en 2 días")
 */
export function formatRelativeTime(
  date: DateInput,
  locale: string = 'es-CL'
): string {
  const d = normalizeDate(date);
  if (!d) return '';

  const now = new Date();
  const diffInSeconds = Math.floor((d.getTime() - now.getTime()) / 1000);
  const absDiff = Math.abs(diffInSeconds);

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  if (absDiff < 60) {
    return rtf.format(Math.round(diffInSeconds / 60), 'minute');
  } else if (absDiff < 3600) {
    return rtf.format(Math.round(diffInSeconds / 60), 'minute');
  } else if (absDiff < 86400) {
    return rtf.format(Math.round(diffInSeconds / 3600), 'hour');
  } else if (absDiff < 2592000) {
    return rtf.format(Math.round(diffInSeconds / 86400), 'day');
  } else if (absDiff < 31536000) {
    return rtf.format(Math.round(diffInSeconds / 2592000), 'month');
  } else {
    return rtf.format(Math.round(diffInSeconds / 31536000), 'year');
  }
}

/**
 * Format a date as ISO string (YYYY-MM-DD)
 */
export function formatISODate(date: DateInput): string {
  const d = normalizeDate(date);
  if (!d) return '';
  return d.toISOString().split('T')[0];
}

/**
 * Parse various date inputs into a Date object
 */
function normalizeDate(date: DateInput): Date | null {
  if (!date) return null;

  if (date instanceof Date) {
    return isNaN(date.getTime()) ? null : date;
  }

  if (typeof date === 'number') {
    const d = new Date(date);
    return isNaN(d.getTime()) ? null : d;
  }

  if (typeof date === 'string') {
    // Try parsing as ISO string first
    const parsed = new Date(date);
    if (!isNaN(parsed.getTime())) {
      return parsed;
    }

    // Try DD/MM/YYYY format
    const parts = date.split(/[\/\-\.]/);
    if (parts.length === 3) {
      const [day, month, year] = parts.map(Number);
      const d = new Date(year, month - 1, day);
      if (!isNaN(d.getTime())) {
        return d;
      }
    }
  }

  return null;
}

export { normalizeDate };
