import { redirect } from "next/navigation";
import { LessonPage } from "@/components/connections/lessons/LessonPage";
import MiniRound from "@/components/connections/mini/MiniRound";
import MiniGuide, { MINI_FAQ } from "@/components/connections/mini/MiniGuide";
import { miniBoards } from "@/data/mini-boards";
import { JsonLd, faqPageSchema } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/mini-connections";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return constructMetadata({ locale:(await params).locale, page:"Mini Connections", path, canonicalUrl:path,
    title: "Mini Connections – Play 12 Free 3×3 Word Puzzles",
    exactTitle: true,
    description:"Play Mini Connections puzzles with nine words and three groups of three. Try 12 free Mini Connections puzzles, take a hint, and master 3×3 word grouping.",
    images:["/images/mini-connections-apple.webp"], keywords:["Mini Connections", "Mini Connections puzzles", "play Mini Connections", "3x3 Connections game"] });
}

export default async function MiniPage({ searchParams }: { searchParams: Promise<{ board?: string | string[] }> }) {
  const { board } = await searchParams;
  const number = board === undefined ? 1 : typeof board === "string" && /^\d{1,2}$/.test(board) ? Number(board) : 0;
  if (number < 1 || number > miniBoards.length) redirect(path);
  return <LessonPage path={path} tone="purple" parent={{label:"Puzzle practice",path:"/connections-practice"}}
    title="Play Mini Connections Puzzles" intro="Play free Mini Connections puzzles: group nine words into three trios across twelve original 3×3 boards."
    guidePreview={{file:"/images/mini-connections-apple.webp",label:"The APPLE puzzle",anchor:"apple"}}
    guide={<MiniGuide/>}>
    <JsonLd data={faqPageSchema(MINI_FAQ)} />
    <MiniRound key={number} board={miniBoards[number-1]} number={number} total={miniBoards.length}/>
  </LessonPage>;
}
