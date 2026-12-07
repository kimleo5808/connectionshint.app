import { LessonPage } from "@/components/connections/lessons/LessonPage";
import WordleUnlimitedGame from "@/components/wordle/WordleUnlimitedGame";
import WordleUnlimitedGuide, {
  WORDLE_UNLIMITED_FAQ,
} from "@/components/wordle/WordleUnlimitedGuide";
import { BASE_URL } from "@/config/site";
import { faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import { getWordleUnlimitedCounts } from "@/lib/wordle-unlimited-pool";

const path = "/wordle-unlimited";
const heroImage = "/images/wordle-unlimited-hero-grid.webp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return constructMetadata({
    locale,
    page: "Wordle Unlimited",
    path,
    canonicalUrl: path,
    title: "Wordle Unlimited Free – Play Endless 4 to 11-Letter Wordle",
    exactTitle: true,
    description:
      "Play Wordle Unlimited free with endless 4 to 11-letter puzzles, Hard Mode, high-contrast tiles, live guess stats, and custom friend challenges. Zero sign-up.",
    keywords: [
      "wordle unlimited",
      "wordle unlimited free",
      "play wordle unlimited",
      "unlimited wordle",
      "wordle unlimited unblocked",
      "endless wordle",
      "custom wordle",
    ],
    images: [heroImage],
  });
}

export default async function WordleUnlimitedPage({
  searchParams,
}: {
  searchParams: Promise<{ challenge?: string | string[] }>;
}) {
  const query = await searchParams;
  const rawChallenge = Array.isArray(query.challenge)
    ? query.challenge[0]
    : query.challenge;

  const { byLength, totalWords } = getWordleUnlimitedCounts();

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ConnectionsHint Wordle Unlimited Free",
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
    description: `Play Wordle Unlimited free across ${totalWords.toLocaleString("en-US")} curated 4 to 11-letter English words with Hard Mode, High-Contrast Mode, private browser stats, and shareable friend challenge links.`,
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    publisher: {
      "@type": "Organization",
      name: "ConnectionsHint",
      url: BASE_URL,
    },
  };

  return (
    <LessonPage
      parent={{ label: "Connections vs Wordle", path: "/connections-vs-wordle" }}
      title="Play Wordle Unlimited Free"
      path={path}
      tone="archive"
      intro={`Play endless 4 to 11-letter Wordle Unlimited puzzles across ${totalWords.toLocaleString("en-US")} curated words—with Hard Mode, high-contrast tiles, and friend challenge links.`}
      guidePreview={{
        file: heroImage,
        label: "Rules, starting words & modes",
        anchor: "guide-section",
      }}
      guide={
        <WordleUnlimitedGuide
          totalWords={totalWords}
          countsByLength={byLength}
        />
      }
    >
      <JsonLd data={webAppSchema} />
      <JsonLd data={faqPageSchema(WORDLE_UNLIMITED_FAQ)} />
      <WordleUnlimitedGame initialChallenge={rawChallenge} />
    </LessonPage>
  );
}
