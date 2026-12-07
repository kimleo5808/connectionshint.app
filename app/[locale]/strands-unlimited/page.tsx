import { LessonPage } from "@/components/connections/lessons/LessonPage";
import StrandsUnlimitedGame from "@/components/strands/StrandsUnlimitedGame";
import StrandsUnlimitedGuide, {
  STRANDS_UNLIMITED_FAQ,
} from "@/components/strands/StrandsUnlimitedGuide";
import { BASE_URL } from "@/config/site";
import { STRANDS_PUZZLES } from "@/data/strands-puzzles";
import { faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/strands-unlimited";
const heroImage = "/images/strands-unlimited-hero-grid.webp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return constructMetadata({
    locale,
    page: "Strands Unlimited",
    path,
    canonicalUrl: path,
    title: "Strands Unlimited – Play Free Endless 6×8 NYT-Style Strands",
    exactTitle: true,
    description:
      "Play Strands Unlimited free on a classic 6×8 grid with 36 handcrafted themed boards, golden Spangrams, 3-word hint charging, and zero daily lockouts.",
    keywords: [
      "strands unlimited",
      "unlimited strands",
      "strands unlimited nyt",
      "strand unlimited",
      "play strands unlimited",
      "spangram",
      "nyt strands archive",
    ],
    images: [heroImage],
  });
}

export default async function StrandsUnlimitedPage() {
  const categoryCounts: Record<string, number> = {};
  for (const p of STRANDS_PUZZLES) {
    categoryCounts[p.category] = (categoryCounts[p.category] ?? 0) + 1;
  }

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ConnectionsHint Strands Unlimited",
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
    description: `Play Strands Unlimited free across ${STRANDS_PUZZLES.length} verified 6x8 (48-letter) themed word-search boards with edge-to-edge golden Spangrams, drag-and-tap tracing, and 3-word hint charging.`,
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
      parent={{ label: "Unlimited Games", path: "/connections-unlimited" }}
      title="Play Strands Unlimited Free"
      path={path}
      tone="archive"
      intro={`Trace 8-way words across ${STRANDS_PUZZLES.length} handcrafted 6×8 Strands Unlimited boards—find every blue theme word and the golden edge-to-edge Spangram with zero daily lockout.`}
      guidePreview={{
        file: heroImage,
        label: "Rules, Spangram strategy & FAQ",
        anchor: "guide-section",
      }}
      guide={
        <StrandsUnlimitedGuide
          totalBoards={STRANDS_PUZZLES.length}
          categoryCounts={categoryCounts}
        />
      }
    >
      <JsonLd data={webAppSchema} />
      <JsonLd data={faqPageSchema(STRANDS_UNLIMITED_FAQ)} />
      <StrandsUnlimitedGame />
    </LessonPage>
  );
}
