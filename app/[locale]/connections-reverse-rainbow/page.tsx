import { notFound, redirect } from "next/navigation";
import { LessonPage } from "@/components/connections/lessons/LessonPage";
import RainbowRound from "@/components/connections/rainbow/RainbowRound";
import RainbowGuide, { RAINBOW_FAQ } from "@/components/connections/rainbow/RainbowGuide";
import { getPuzzleById } from "@/lib/connections-data";
import { JsonLd, faqPageSchema } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/connections-reverse-rainbow";
const boardIds = [9, 13, 32, 50, 73, 90, 200, 555];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return constructMetadata({
    page: "Reverse rainbow practice",
    locale: (await params).locale,
    path,
    canonicalUrl: path,
    title: "Connections Reverse Rainbow – Free Order Practice Game",
    exactTitle: true,
    description: "Practice Connections reverse rainbow on eight archive boards. Solve purple, blue, green, and yellow in order in our free NYT Connections reverse rainbow challenge.",
    keywords: ["Connections reverse rainbow", "NYT Connections reverse rainbow", "reverse rainbow", "Connections reverse rainbow order"],
    images: ["/images/reverse-rainbow-cricket.webp"],
  });
}

export default async function RainbowPage({ searchParams }: { searchParams: Promise<{ board?: string | string[] }> }) {
  const { board } = await searchParams;
  const id = board === undefined ? 73 : boardIds.find(number => String(number) === board);
  if (!id) redirect(path);
  const puzzle = await getPuzzleById(id);
  if (!puzzle) notFound();
  return <LessonPage parent={{ label: "Puzzle practice", path: "/connections-practice" }}
    path={path} tone="purple" title="Connections Reverse Rainbow" intro="Play the NYT Connections reverse rainbow challenge: solve purple, blue, green and yellow in four clean guesses."
    guidePreview={{ file: "/images/reverse-rainbow-cricket.webp", label: "The cricket puzzle", anchor: "cricket" }}
    guide={<RainbowGuide/>}>
    <JsonLd data={faqPageSchema(RAINBOW_FAQ)} />
    <RainbowRound key={id} puzzle={puzzle} boardIds={boardIds}/>
  </LessonPage>;
}
