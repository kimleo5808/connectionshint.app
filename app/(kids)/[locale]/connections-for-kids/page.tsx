import { redirect } from "next/navigation";
import { LessonPage } from "@/components/connections/lessons/LessonPage";
import KidsGame from "@/components/connections/kids/KidsGame";
import KidsGuide, { KIDS_FAQ } from "@/components/connections/kids/KidsGuide";
import { kidsBoards } from "@/data/kids-boards";
import { JsonLd, faqPageSchema } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/connections-for-kids";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return constructMetadata({ locale: (await params).locale, page: "Connections for Kids", path, canonicalUrl: path,
    title: "Connections for Kids Puzzles — 12 Free Ad-Free Word Boards",
    exactTitle: true,
    description: "Play 12 free Connections for Kids puzzles made for families and classrooms. Pick a Connections for Kids level, use gentle two-step hints, and learn each group.",
    keywords: ["connections for kids", "connections for kids puzzles", "kids word grouping game", "easy connections puzzles for kids"],
    images: ["/images/kids-connections-bat.webp"] });
}

export default async function KidsPage({ searchParams }: { searchParams: Promise<{ board?: string | string[] }> }) {
  const { board } = await searchParams;
  const index = board === undefined ? 0 : typeof board === "string" && /^\d{1,2}$/.test(board) ? Number(board) - 1 : -1;
  if (index < 0 || index >= kidsBoards.length) redirect(path);
  return <LessonPage path={path} title="Connections for Kids Puzzles" tone="archive"
    parent={{ label: "Puzzle practice", path: "/connections-practice" }}
    intro="Play ad-free Connections for Kids puzzles: pick four words that belong together, take a gentle hint anytime, and try as often as you like."
    guidePreview={{ file: "/images/kids-connections-bat.webp", label: "Two ways to read BAT", anchor: "bat" }}
    guide={<KidsGuide />}>
    <JsonLd data={faqPageSchema(KIDS_FAQ)} />
    <KidsGame key={index} board={kidsBoards[index]} index={index}
      choices={kidsBoards.map(({ title, difficulty }) => ({ title, difficulty }))} />
  </LessonPage>;
}
