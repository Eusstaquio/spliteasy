// Utilidades para trabajar con dinero.
// Todos los importes se guardan como enteros en centavos (1250 = 12,50).

/**
 * Convierte el texto que escribe el usuario ("12.5", "12,50") a centavos.
 * Devuelve null si no es un importe válido y positivo.
 */
export function parseAmountToCents(input: string): number | null {
  const normalized = input.trim().replace(",", ".");
  // Solo dígitos, con un máximo de 2 decimales.
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;

  const cents = Math.round(Number(normalized) * 100);
  return cents > 0 ? cents : null;
}

/** Formatea centavos como texto: formatMoney(1250, "$") -> "$12.50" */
export function formatMoney(cents: number, currency: string): string {
  const sign = cents < 0 ? "-" : "";
  const value = (Math.abs(cents) / 100).toFixed(2);
  return `${sign}${currency}${value}`;
}
