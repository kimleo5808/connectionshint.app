import { BASE_URL } from "@/config/site";
import { LessonPage } from "@/components/connections/lessons/LessonPage";
import UnlimitedGame from "@/components/connections/UnlimitedGame";
import UnlimitedGuide, { UNLIMITED_FAQ } from "@/components/connections/unlimited/UnlimitedGuide";
import { getAllPuzzles, getPuzzleCount } from "@/lib/connections-data";
import { getPuzzleDifficultyTier } from "@/lib/connections-insights";
import { faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/connections-unlimited";
const heroImage = "/images/connections-unlimited-hero-board.webp";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ puzzle?: string | string[] }>;
}) {
  const [{ locale }, query, count] = await Promise.all([
    params,
    searchParams,
    getPuzzleCount(),
  ]);
  const rawPuzzle = Array.isArray(query.puzzle) ? query.puzzle[0] : query.puzzle;
  const formattedCount = count.toLocaleString("en-US");
  return constructMetadata({
    locale,
    page: "Connections Unlimited",
    path,
    canonicalUrl: path,
    title: `NYT Connections Unlimited – Play ${formattedCount}+ Free Boards`,
    exactTitle: true,
    noIndex: Boolean(rawPuzzle),
    description: `Play NYT Connections Unlimited free across ${formattedCount}+ real past puzzles with unplayed-only tracking and standard or unlimited lives. Start playing instantly.`,
    keywords: [
      "connections unlimited",
      "nyt connections unlimited",
      "play connections unlimited",
      "unlimited connections",
      "connections nyt unlimited",
      "past connections nyt",
    ],
    images: [heroImage],
  });
}

function formatMonthYear(date: string) {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function ConnectionsUnlimitedPage({
  searchParams,
}: {
  searchParams: Promise<{ puzzle?: string | string[] }>;
}) {
  const [allPuzzles, query] = await Promise.all([getAllPuzzles(), searchParams]);
  const playable = allPuzzles.filter((p) => !p.imageTiles && p.answers.length === 4);

  let easyCount = 0;
  let mediumCount = 0;
  let hardCount = 0;
  for (const puzzle of playable) {
    const tier = getPuzzleDifficultyTier(puzzle).tier;
    if (tier === "Easy") easyCount++;
    else if (tier === "Hard") hardCount++;
    else mediumCount++;
  }

  const rawPuzzle = Array.isArray(query.puzzle) ? query.puzzle[0] : query.puzzle;
  const parsedId = rawPuzzle && /^\d{1,6}$/.test(rawPuzzle) ? Number(rawPuzzle) : undefined;
  const latestDate = playable[0]?.date ?? "2026-12-06";
  const firstDate = playable.at(-1)?.date ?? "2023-06-12";

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ConnectionsHint Connections Unlimited",
    url: `${BASE_URL}${path}`,
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: `Play NYT Connections Unlimited free across ${playable.length.toLocaleString("en-US")} archived 4x4 word puzzles with unplayed-only filtering and optional unlimited lives.`,
    datePublished: "2026-12-07",
    dateModified: latestDate,
    publisher: {
      "@type": "Organization",
      name: "ConnectionsHint",
      url: BASE_URL,
    },
  };

  return (
    <LessonPage
      parent={{ label: "Connections Practice", path: "/connections-practice" }}
      title="Play NYT Connections Unlimited"
      path={path}
      tone="archive"
      intro={`Play ${playable.length.toLocaleString("en-US")} real Connections boards back-to-back with zero daily lockouts, no sign-up, and optional relaxed lives.`}
      guidePreview={{
        file: heroImage,
        label: "Modes, rules & strategy",
        anchor: "guide-section",
      }}
      guide={
        <UnlimitedGuide
          totalBoards={playable.length}
          easyCount={easyCount}
          mediumCount={mediumCount}
          hardCount={hardCount}
          firstDateLabel={formatMonthYear(firstDate)}
          latestDateLabel={formatMonthYear(latestDate)}
        />
      }
    >
      <JsonLd data={webAppSchema} />
      <JsonLd data={faqPageSchema(UNLIMITED_FAQ)} />
      <UnlimitedGame puzzles={playable} initialPuzzleId={parsedId} />
    </LessonPage>
  );
}
