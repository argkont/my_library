/**
 * Format a number as currency
 * @param amount - The amount to format
 * @param currency - Currency code (default: 'CLP')
 * @param locale - Locale for formatting (default: 'es-CL')
 */
export function formatCurrency(
  amount: number,
  currency: string = 'CLP',
  locale: string = 'es-CL'
): string {
  if (!isFinite(amount)) return '';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

/**
 * Format a number as Chilean Peso (CLP)
 * CLP doesn't use decimal places
 */
export function formatCLP(amount: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format a number as US Dollar (USD)
 */
export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

/**
 * Parse a currency string back to a number
 * Removes currency symbols and thousands separators
 */
export function parseCurrency(value: string): number {
  // Remove all non-numeric characters except decimal point
  const numeric = value.replace(/[^\d.-]/g, '');
  return parseFloat(numeric) || 0;
}
