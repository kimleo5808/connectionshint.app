import { LessonPage } from "@/components/connections/lessons/LessonPage";
import PuzzleMaker from "@/components/connections/maker/PuzzleMaker";
import MakerGuide, { MAKER_FAQ } from "@/components/connections/maker/MakerGuide";
import { faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/connections-maker";
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return constructMetadata({
    locale,
    page: "Puzzle Maker",
    path,
    canonicalUrl: path,
    title: "NYT Connections Puzzle Maker – Create & Share Games",
    exactTitle: true,
    description:
      "Use our free NYT Connections puzzle maker to build a custom Connections puzzle with four groups of four words. Playtest a shuffled grid and share a playable link with this Connections puzzle maker.",
    images: ["/images/connections-maker-bass.webp"],
    keywords: [
      "NYT Connections puzzle maker",
      "Connections puzzle maker",
      "create your own Connections puzzle",
      "custom Connections game",
    ],
  });
}

export default function MakerPage() {
  return (
    <LessonPage
      path={path}
      tone="purple"
      parent={{ label: "Puzzle practice", path: "/connections-practice" }}
      title="NYT Connections Puzzle Maker"
      intro="Use this free NYT Connections puzzle maker to write four groups of four words, playtest the shuffled board, and share a playable link with friends."
      guidePreview={{
        file: "/images/connections-maker-bass.webp",
        label: "The BASS example",
        anchor: "red-herring",
      }}
      guide={<MakerGuide />}
    >
      <JsonLd data={faqPageSchema(MAKER_FAQ)} />
      <PuzzleMaker />
    </LessonPage>
  );
}
