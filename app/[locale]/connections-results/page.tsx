import { LessonPage } from "@/components/connections/lessons/LessonPage";
import ResultAnalyzer from "@/components/connections/results/ResultAnalyzer";
import ResultsGuide, { RESULTS_FAQ } from "@/components/connections/results/ResultsGuide";
import { JsonLd, faqPageSchema } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";

const path = "/connections-results";
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return constructMetadata({ locale:(await params).locale, page:"Result grid", path, canonicalUrl:path,
    title: "NYT Connections Results Analyzer – Emoji Grid Decoder",
    exactTitle: true,
    description:"Paste your NYT Connections results to see solved groups, mistakes, and one-away guesses. Read Connections results emoji grids clearly without puzzle spoilers.",
    images:["/images/result-grid-loupe.webp"], keywords:["Connections results", "NYT Connections results", "Connections results explained", "Connections emoji grid meaning"] });
}

export default function ResultsPage() {
  return <LessonPage path={path} parent={{ label:"Streak tracker", path:"/connections-streak" }} tone="archive"
    title="NYT Connections Results Explained" intro="Paste your NYT Connections results emoji grid to inspect solved groups, mistakes, and one-away guesses without spoilers."
    guidePreview={{ file:"/images/result-grid-loupe.webp", label:"Read a one-away row", anchor:"near-miss" }}
    guide={<ResultsGuide/>}>
    <JsonLd data={faqPageSchema(RESULTS_FAQ)} />
    <ResultAnalyzer/>
  </LessonPage>;
}
