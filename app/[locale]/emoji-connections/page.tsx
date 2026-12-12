import { redirect } from "next/navigation";
import { LessonPage } from "@/components/connections/lessons/LessonPage";
import EmojiRound from "@/components/connections/emoji/EmojiRound";
import EmojiGuide, { EMOJI_FAQ } from "@/components/connections/emoji/EmojiGuide";
import { emojiBoards } from "@/data/emoji-boards";
import { JsonLd, faqPageSchema } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/emoji-connections";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return constructMetadata({
    page: "Emoji Connections", locale: (await params).locale, path, canonicalUrl: path,
    title: "Emoji Connections – Play 6 Free Emoji Word Puzzles",
    exactTitle: true,
    description: "Play Emoji Connections puzzles by sorting 16 emoji into four groups. Try six free Emoji Connections puzzles, switch on picture names, and spot every visual overlap.",
    keywords: ["Emoji Connections", "Emoji Connections puzzles", "play Emoji Connections", "emoji grouping game"],
    images: ["/images/emoji-connections-necks.webp"],
  });
}

export default async function EmojiPage({ searchParams }: { searchParams: Promise<{ board?: string | string[] }> }) {
  const { board } = await searchParams;
  const number = board === undefined ? 1 : Number(board);
  if (board !== undefined && (String(number) !== board || !Number.isInteger(number) || number < 1 || number > emojiBoards.length)) redirect(path);
  return <LessonPage title="Play Emoji Connections Puzzles" path={path} tone="swap"
    parent={{ label: "Puzzle practice", path: "/connections-practice" }}
    intro="Play free Emoji Connections puzzles: find four groups of four pictures across six original boards."
    guidePreview={{ file: "/images/emoji-connections-necks.webp", label: "Four kinds of neck", anchor: "necks" }}
    guide={<EmojiGuide/>}>
    <JsonLd data={faqPageSchema(EMOJI_FAQ)} />
    <EmojiRound key={number} board={emojiBoards[number - 1]} number={number} total={emojiBoards.length}/>
  </LessonPage>;
}
