import type { PriceRange } from '../types';

/** Chart data derived from the price ranges delivered with the item (no exact prices are available). */
export interface PriceStats {
  /** Ranges sorted by price. */
  ranges: PriceRange[];
  totalOffers: number;
  /** Lower bound of the cheapest range that has offers. */
  minPln: number;
  /** Upper bound of the most expensive range that has offers. */
  maxPln: number;
  /** Index (in `ranges`) of the range that contains the median offer – the typical price. */
  medianIndex: number;
}

/** Returns null when there are no offers. */
export function getPriceStats(input: PriceRange[]): PriceStats | null {
  const ranges = [...input].sort((a, b) => a.fromPln - b.fromPln);
  const totalOffers = ranges.reduce((sum, r) => sum + r.count, 0);
  if (totalOffers === 0) return null;

  const withOffers = ranges.filter((r) => r.count > 0);
  let cumulative = 0;
  const medianIndex = ranges.findIndex((r) => (cumulative += r.count) >= totalOffers / 2);

  return {
    ranges,
    totalOffers,
    minPln: withOffers[0].fromPln,
    maxPln: withOffers[withOffers.length - 1].toPln,
    medianIndex,
  };
}

const groupThousands = (value: number) =>
  Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export function formatPln(value: number): string {
  return `${groupThousands(value)} zł`;
}

/** "175–200 zł" */
export function formatPriceRange(range: PriceRange): string {
  return `${groupThousands(range.fromPln)}–${formatPln(range.toPln)}`;
}
