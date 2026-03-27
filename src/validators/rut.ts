/**
 * Validate a Chilean RUT (Rol Único Tributario)
 * @param rut RUT with or without dots and dash (e.g., "12.345.678-9" or "123456789")
 * @returns boolean indicating if the RUT is valid
 */
export function isValidRut(rut: string): boolean {
  if (!rut) return false;

  // Clean the RUT (remove dots, spaces, and convert to uppercase)
  const cleanRut = rut.replace(/\./g, '').replace(/\s/g, '').toUpperCase();

  // Check format: numbers followed by digit or K
  const rutRegex = /^[0-9]{7,8}[0-9K]$/;
  if (!rutRegex.test(cleanRut)) return false;

  // Separate body and verifier digit
  const body = cleanRut.slice(0, -1);
  const verifier = cleanRut.slice(-1);

  // Calculate expected verifier digit
  let sum = 0;
  let multiplier = 2;

  for (let i = body.length - 1; i >= 0; i--) {
    sum += parseInt(body.charAt(i)) * multiplier;
    multiplier = multiplier === 7 ? 2 : multiplier + 1;
  }

  const expectedVerifier = 11 - (sum % 11);
  let calculatedVerifier: string;

  if (expectedVerifier === 11) {
    calculatedVerifier = '0';
  } else if (expectedVerifier === 10) {
    calculatedVerifier = 'K';
  } else {
    calculatedVerifier = expectedVerifier.toString();
  }

  return verifier === calculatedVerifier;
}

/**
 * Format a RUT with dots and dash
 * e.g., "123456789" -> "12.345.678-9"
 */
export function formatRut(rut: string): string {
  const cleanRut = rut.replace(/\./g, '').replace(/-/g, '').replace(/\s/g, '');

  if (cleanRut.length < 2) return cleanRut;

  const body = cleanRut.slice(0, -1);
  const verifier = cleanRut.slice(-1);

  // Add dots to body
  const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return `${formattedBody}-${verifier}`;
}

/**
 * Clean a RUT (remove all formatting)
 * e.g., "12.345.678-9" -> "123456789"
 */
export function cleanRut(rut: string): string {
  return rut.replace(/[^0-9Kk]/g, '').toUpperCase();
}
