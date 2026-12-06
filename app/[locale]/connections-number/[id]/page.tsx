import { getPuzzleById } from "@/lib/connections-data";
import { notFound, permanentRedirect } from "next/navigation";

type Params = Promise<{ locale: string; id: string }>;

/**
 * Consolidate numbered puzzle URLs onto the canonical dated puzzle page.
 * Users looking up a board by puzzle number land on the full dated review
 * (which displays both puzzle #id and date), while search engines no longer
 * split signals across duplicate /connections-number/[id] and /connections-hint/[date] URLs.
 */
export default async function ConnectionsNumberRedirectPage({
  params,
}: {
  params: Params;
}) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const puzzleId = Number(id);
  const puzzle = await getPuzzleById(puzzleId);

  if (!puzzle) {
    notFound();
  }

  permanentRedirect(`/connections-hint/${puzzle.date}`);
}
