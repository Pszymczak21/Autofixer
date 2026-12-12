// Manual grouping keeps output identical on Hermes/Android regardless of Intl support.
export function formatKm(km: number): string {
  const sign = km < 0 ? '-' : '';
  const digits = Math.abs(Math.round(km)).toString();
  return `${sign}${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} km`;
}

/** "2025-09-14" -> "14.09.2025" */
export function formatDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-');
  return y && m && d ? `${d}.${m}.${y}` : isoDate;
}

export const MAX_MILEAGE_KM = 2_000_000;

/** Parses user input like "148 500" or "148500"; returns null when invalid. */
export function parseMileage(input: string): number | null {
  const cleaned = input.replace(/[\s .]/g, '');
  if (!/^\d+$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return value <= MAX_MILEAGE_KM ? value : null;
}
