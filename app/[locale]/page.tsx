import HomeComponent from "@/components/home";
import { Locale, LOCALES } from "@/i18n/routing";
import { getLatestPuzzle, getTodayPuzzle } from "@/lib/connections-data";
import { constructMetadata } from "@/lib/metadata";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string }>;

function generateHomeTitle() {
  return "Connections Hint – Daily NYT Hints, Practice & Archive";
}

function generateHomeDescription(latestDate?: string) {
  const dateNote = latestDate
    ? ` Updated ${latestDate}.`
    : "";

  return `Spoiler-free NYT Connections hints, free practice mode, and 1,200+ playable archive boards. Reveal clues one color at a time or train unlimited puzzles.${dateNote}`;
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const latestPuzzle = (await getTodayPuzzle()) ?? (await getLatestPuzzle());

  return constructMetadata({
    page: "Home",
    title: generateHomeTitle(),
    exactTitle: true,
    description: generateHomeDescription(latestPuzzle?.date),
    keywords: [
      "connections hint today",
      "nyt connections hints",
      "connections puzzle archive",
      "connections answers by date",
      "connections strategy guide",
      "connections helper",
    ],
    locale: locale as Locale,
    path: `/`,
    canonicalUrl: `/`,
  });
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function Home() {
  return <HomeComponent />;
}
