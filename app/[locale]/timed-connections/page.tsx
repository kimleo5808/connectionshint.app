import { notFound, redirect } from "next/navigation";
import { LessonPage } from "@/components/connections/lessons/LessonPage";
import TimedRound from "@/components/connections/timed/TimedRound";
import TimedGuide, { TIMED_FAQ } from "@/components/connections/timed/TimedGuide";
import { getPuzzleById } from "@/lib/connections-data";
import { JsonLd, faqPageSchema } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/timed-connections";
const boardIds = [44, 68, 143, 224, 327, 545, 625, 826];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return constructMetadata({ locale: (await params).locale, page: "Timed Connections", path, canonicalUrl: path,
    title: "Timed Connections – Free Speedrun Mode With Stopwatch",
    exactTitle: true,
    description: "Play Timed Connections puzzles with a live stopwatch and group splits. Start the clock on eight archive Timed Connections boards and track your personal best.",
    images: ["/images/timed-connections-stopwatch.webp"], keywords: ["Timed Connections", "Timed Connections puzzles", "Connections speedrun", "Connections game with timer"] });
}

export default async function TimedPage({ searchParams }: { searchParams: Promise<{ board?: string | string[] }> }) {
  const { board } = await searchParams;
  const id = board === undefined ? 143 : boardIds.find(candidate => String(candidate) === board);
  if (!id) redirect(path);
  const puzzle = await getPuzzleById(id);
  if (!puzzle) notFound();
  return <LessonPage title="Timed Connections Puzzles" path={path} tone="swap"
    parent={{ label: "Puzzle practice", path: "/connections-practice" }}
    intro="Play Timed Connections puzzles with a stopwatch: find all four groups and see your split time for every solve."
    guidePreview={{ file: "/images/timed-connections-stopwatch.webp", label: "Read the split sheet", anchor: "splits" }}
    guide={<TimedGuide />}>
    <JsonLd data={faqPageSchema(TIMED_FAQ)} />
    <TimedRound key={id} puzzle={puzzle} boardIds={boardIds} />
  </LessonPage>;
}
