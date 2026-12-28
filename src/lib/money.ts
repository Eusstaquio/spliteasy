// All amounts are stored as integers in cents (1250 = 12.50).

/**
 * Converts the text typed by the user ("12.5", "12,50") to cents.
 * Returns null if it is not a valid, positive amount.
 */
export function parseAmountToCents(input: string): number | null {
  const normalized = input.trim().replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;

  const cents = Math.round(Number(normalized) * 100);
  return cents > 0 ? cents : null;
}

/** Formats cents as text: formatMoney(1250, "$") -> "$12.50" */
export function formatMoney(cents: number, currency: string): string {
  const sign = cents < 0 ? "-" : "";
  const value = (Math.abs(cents) / 100).toFixed(2);
  return `${sign}${currency}${value}`;
}
