/**
 * Archive indexing policy shared by sitemap generation and dated puzzle pages.
 *
 * Keeping only recent dated puzzles (plus any historically linked editions) in
 * the search index prevents 1,200+ older templated archive pages from diluting
 * crawl budget and sitewide quality signals, while every archived board stays
 * browsable via monthly archive hubs and keeps `follow` enabled.
 */
export const INDEXED_ARCHIVE_DAYS = 90;

// Historical dated pages with verified external backlinks in GSC
export const INDEXED_ARCHIVE_ALLOWLIST = new Set<string>([
  "2024-02-09",
  "2024-04-22",
]);

const DAY_MS = 86_400_000;

function parseIsoDateUtc(date: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const ts = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(ts) ? ts : null;
}

export function isIndexablePuzzleDate(
  puzzleDate: string,
  referenceDate?: string
): boolean {
  if (INDEXED_ARCHIVE_ALLOWLIST.has(puzzleDate)) return true;

  const targetTs = parseIsoDateUtc(puzzleDate);
  if (targetTs === null) return false;

  const refDateStr =
    referenceDate && /^\d{4}-\d{2}-\d{2}$/.test(referenceDate)
      ? referenceDate
      : new Date().toISOString().slice(0, 10);
  const refTs = parseIsoDateUtc(refDateStr);
  if (refTs === null) return false;

  const ageDays = Math.floor((refTs - targetTs) / DAY_MS);
  return ageDays <= INDEXED_ARCHIVE_DAYS;
}
