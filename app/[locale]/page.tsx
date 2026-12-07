import HomeComponent from "@/components/home";
import { Locale, LOCALES } from "@/i18n/routing";
import { getLatestPuzzle, getTodayPuzzle } from "@/lib/connections-data";
import { constructMetadata } from "@/lib/metadata";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string }>;

function generateHomeTitle() {
  return "Connections Hint Today – NYT Connections Hints & Archive";
}

function generateHomeDescription(latestDate?: string) {
  const dateNote = latestDate
    ? ` Updated through ${latestDate}.`
    : "";

  return `Get a spoiler-free Connections hint today and daily NYT Connections hints, play 1,200+ past boards free, build custom games, or try kids and sports variants.${dateNote}`;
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
