import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { getAllPuzzles, getAvailableMonths } from "@/lib/connections-data";
import {
  formatPatternLabel,
  getGroupPattern,
  getPrimaryPuzzlePattern,
  getPuzzleDifficultyScore,
  type PuzzlePattern,
} from "@/lib/connections-insights";
import {
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import type { ConnectionsPuzzle } from "@/types/connections";
import dayjs from "dayjs";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  Flame,
  Hash,
  Lightbulb,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

/* ------------------------------------------------------------------ */
/*  Stat builders                                                      */
/* ------------------------------------------------------------------ */

function buildOverallStats(puzzles: ConnectionsPuzzle[]) {
  const totalWords = puzzles.length * 16;
  const totalGroups = puzzles.length * 4;

  // Unique words
  const wordSet = new Set<string>();
  for (const p of puzzles) {
    for (const g of p.answers) {
      for (const m of g.members) {
        wordSet.add(m.toUpperCase());
      }
    }
  }

  // Unique group names
  const groupNameSet = new Set<string>();
  for (const p of puzzles) {
    for (const g of p.answers) {
      groupNameSet.add(g.group);
    }
  }

  return {
    totalPuzzles: puzzles.length,
    totalWords,
    uniqueWords: wordSet.size,
    totalGroups,
    uniqueGroupNames: groupNameSet.size,
    firstDate: puzzles[puzzles.length - 1]?.date,
    latestDate: puzzles[0]?.date,
  };
}

function buildHardestPuzzles(puzzles: ConnectionsPuzzle[], count: number) {
  return puzzles
    .map((p) => ({
      puzzle: p,
      score: getPuzzleDifficultyScore(p),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count);
}

function buildEasiestPuzzles(puzzles: ConnectionsPuzzle[], count: number) {
  return puzzles
    .map((p) => ({
      puzzle: p,
      score: getPuzzleDifficultyScore(p),
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, count);
}

function buildMonthlyDifficulty(puzzles: ConnectionsPuzzle[]) {
  const monthMap = new Map<string, { total: number; count: number }>();

  for (const p of puzzles) {
    const month = p.date.slice(0, 7);
    const score = getPuzzleDifficultyScore(p);
    const existing = monthMap.get(month) || { total: 0, count: 0 };
    existing.total += score;
    existing.count += 1;
    monthMap.set(month, existing);
  }

  return Array.from(monthMap.entries())
    .map(([month, { total, count }]) => ({
      month,
      label: dayjs(`${month}-01`).format("MMM YYYY"),
      avg: Number((total / count).toFixed(2)),
      count,
    }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

function buildPatternDistribution(puzzles: ConnectionsPuzzle[]) {
  const counts: Record<PuzzlePattern, number> = {
    category: 0,
    "fill-in-the-blank": 0,
    wordplay: 0,
    "structured-set": 0,
  };

  for (const p of puzzles) {
    for (const g of p.answers) {
      counts[getGroupPattern(g)]++;
    }
  }

  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return Object.entries(counts)
    .map(([pattern, count]) => ({
      pattern: pattern as PuzzlePattern,
      label: formatPatternLabel(pattern as PuzzlePattern),
      count,
      pct: total > 0 ? Math.round((count / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);
}

function buildWordFrequency(puzzles: ConnectionsPuzzle[], topN: number) {
  const freq = new Map<string, number>();

  for (const p of puzzles) {
    for (const g of p.answers) {
      for (const m of g.members) {
        const word = m.toUpperCase();
        freq.set(word, (freq.get(word) || 0) + 1);
      }
    }
  }

  return Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([word, count]) => ({ word, count }));
}

function buildLongestGroupNames(puzzles: ConnectionsPuzzle[], topN: number) {
  const names = new Set<string>();
  for (const p of puzzles) {
    for (const g of p.answers) {
      names.add(g.group);
    }
  }
  return Array.from(names)
    .sort((a, b) => b.length - a.length)
    .slice(0, topN);
}

function buildShortestGroupNames(puzzles: ConnectionsPuzzle[], topN: number) {
  const names = new Set<string>();
  for (const p of puzzles) {
    for (const g of p.answers) {
      names.add(g.group);
    }
  }
  return Array.from(names)
    .filter((n) => n.length > 0)
    .sort((a, b) => a.length - b.length)
    .slice(0, topN);
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

const FAQ_ITEMS = [
  {
    question: "How are difficulty scores calculated in these daily NYT Connections stats?",
    answer:
      "Our daily NYT Connections stats score every puzzle by analyzing its four category labels for structural complexity. Fill-in-the-blank phrases, wordplay rules, and named sets score higher than direct category matches, with extra weight placed on the purple tier.",
  },
  {
    question: "Why do some months show harder NYT Connections stats than others?",
    answer:
      "NYT editors periodically cluster more abstract wordplay and fill-in-the-blank boards inside specific weeks. Reviewing monthly Connections stats highlights those spikes and shows how overall puzzle complexity has evolved since June 2023.",
  },
  {
    question: "What does word reuse rate mean in Connections stats?",
    answer:
      "Word reuse rate tracks what share of all 16-tile slots are filled by versatile words that have appeared on multiple boards. In our daily NYT Connections stats, frequently reused words are prime red herring candidates because they carry several meanings.",
  },
  {
    question: "How often do these daily NYT Connections stats update?",
    answer:
      "These daily NYT Connections stats are computed directly from the full puzzle archive and refresh automatically as new daily boards are published, covering every classic edition since launch.",
  },
  {
    question: "What is the most common group type in NYT Connections stats?",
    answer:
      "Direct Category Match groups make up the largest share of all categories in NYT Connections stats—typically anchoring yellow and green—while fill-in-the-blank phrases and wordplay dominate blue and purple.",
  },
  {
    question: "Are Sports Edition or custom boards included in these Connections stats?",
    answer:
      "No. To keep historical comparisons consistent, these Connections stats measure only the classic daily NYT Connections archive. Sports Edition puzzles and user-made boards are tracked separately.",
  },
  {
    question: "How can I use NYT Connections stats to win more daily games?",
    answer:
      "Combine the hardest puzzle list, pattern distribution, and top reused words in our daily NYT Connections stats to anticipate when a board is likely hiding a structural purple group or a five-word overlap trap.",
  },
  {
    question: "Where can I inspect individual word counts beyond the top 20?",
    answer:
      "Open our Most Common Connections Words page to filter every repeated tile in the Connections stats database by calendar year, difficulty color, or partial spelling.",
  },
];

/* ------------------------------------------------------------------ */
/*  Metadata                                                           */
/* ------------------------------------------------------------------ */

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  return constructMetadata({
    page: "Stats",
    title: "NYT Connections Stats – Difficulty Trends & Word Data",
    exactTitle: true,
    description:
      "Explore daily NYT Connections stats across every puzzle since launch. Track Connections stats, difficulty trends, pattern shares, hardest boards, and word reuse data.",
    keywords: [
      "daily NYT Connections stats",
      "NYT Connections stats",
      "connections stats",
      "connections statistics",
      "connections puzzle stats",
      "nyt connections difficulty trends",
      "connections word frequency",
    ],
    locale: locale as Locale,
    path: `/connections-stats`,
    canonicalUrl: `/connections-stats`,
  });
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default async function ConnectionsStatsPage({
  params,
}: {
  params: Params;
}) {
  await params;
  const allPuzzles = await getAllPuzzles();

  const overall = buildOverallStats(allPuzzles);
  const hardest = buildHardestPuzzles(allPuzzles, 10);
  const easiest = buildEasiestPuzzles(allPuzzles, 5);
  const monthlyDifficulty = buildMonthlyDifficulty(allPuzzles);
  const patternDist = buildPatternDistribution(allPuzzles);
  const topWords = buildWordFrequency(allPuzzles, 20);
  const longestNames = buildLongestGroupNames(allPuzzles, 5);
  const shortestNames = buildShortestGroupNames(allPuzzles, 5);

  // Compute max avg for bar chart scaling
  const maxAvg = Math.max(...monthlyDifficulty.map((m) => m.avg), 1);
  // Hardest and easiest months
  const hardestMonth = [...monthlyDifficulty].sort((a, b) => b.avg - a.avg)[0];
  const easiestMonth = [...monthlyDifficulty].sort((a, b) => a.avg - b.avg)[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "Statistics",
            url: `${BASE_URL}/connections-stats`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Header */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
          <BarChart3 className="h-4 w-4" />
          <span>Daily NYT Connections Stats</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Daily NYT Connections Stats &amp; Puzzle Trends
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Live Connections stats computed from every NYT Connections puzzle
          since launch. Explore daily NYT Connections stats covering monthly
          difficulty trends, pattern shares, word reuse, and the hardest boards
          of all time.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-hint-today"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Today&apos;s Puzzle
          </Link>
          <Link
            href="/connections-difficulty"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Difficulty Guide
          </Link>
          <Link
            href="/connections-practice"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Practice Mode
          </Link>
        </div>
      </header>

      {/* Overview Cards */}
      <section className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 mb-8">
        {[
          { label: "Total Puzzles", value: overall.totalPuzzles.toLocaleString(), icon: Hash },
          { label: "Total Words Used", value: overall.totalWords.toLocaleString(), icon: Zap },
          { label: "Unique Words", value: overall.uniqueWords.toLocaleString(), icon: Sparkles },
          { label: "Total Groups", value: overall.totalGroups.toLocaleString(), icon: Target },
          { label: "Unique Group Names", value: overall.uniqueGroupNames.toLocaleString(), icon: Star },
          { label: "Days of Puzzles", value: overall.totalPuzzles.toLocaleString(), icon: Calendar },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card p-4 text-center"
          >
            <stat.icon className="h-5 w-5 text-blue-500 mx-auto mb-2" />
            <p className="text-lg font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Monthly Difficulty Trend */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm mb-8">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-blue-500" />
          <h2 className="font-heading text-xl font-bold text-foreground">
            Monthly NYT Connections Stats &amp; Difficulty Trends
          </h2>
        </div>
        <p className="mb-5 text-sm text-muted-foreground">
          Average difficulty score by month across our daily NYT Connections
          stats. Higher bars mark months with more wordplay, fill-in-the-blank
          phrases, and structural purple groups.
        </p>

        {/* Bar chart */}
        <div className="overflow-x-auto">
          <div className="flex items-end gap-1 min-w-[600px] h-48">
            {monthlyDifficulty.map((m) => {
              const heightPct = (m.avg / maxAvg) * 100;
              const isHardest = m.month === hardestMonth?.month;
              const isEasiest = m.month === easiestMonth?.month;
              return (
                <div
                  key={m.month}
                  className="flex flex-col items-center flex-1 gap-1"
                >
                  <span className="text-[10px] font-medium text-muted-foreground">
                    {m.avg}
                  </span>
                  <div
                    className={`w-full rounded-t transition-colors ${
                      isHardest
                        ? "bg-red-400 dark:bg-red-500"
                        : isEasiest
                          ? "bg-emerald-400 dark:bg-emerald-500"
                          : "bg-blue-400 dark:bg-blue-500"
                    }`}
                    style={{ height: `${heightPct}%`, minHeight: "4px" }}
                  />
                  <span className="text-[9px] text-muted-foreground -rotate-45 origin-top-left whitespace-nowrap">
                    {dayjs(`${m.month}-01`).format("MMM 'YY")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Month highlights */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {hardestMonth && (
            <div className="rounded-xl border border-red-100 bg-card p-4 dark:border-red-900/30">
              <p className="text-xs font-bold uppercase tracking-wide text-red-600 dark:text-red-400">
                Hardest Month
              </p>
              <p className="mt-1 text-lg font-bold text-foreground">
                {hardestMonth.label}
              </p>
              <p className="text-sm text-muted-foreground">
                Average difficulty score of {hardestMonth.avg} across{" "}
                {hardestMonth.count} puzzles
              </p>
            </div>
          )}
          {easiestMonth && (
            <div className="rounded-xl border border-emerald-100 bg-card p-4 dark:border-emerald-900/30">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                Easiest Month
              </p>
              <p className="mt-1 text-lg font-bold text-foreground">
                {easiestMonth.label}
              </p>
              <p className="text-sm text-muted-foreground">
                Average difficulty score of {easiestMonth.avg} across{" "}
                {easiestMonth.count} puzzles
              </p>
            </div>
          )}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-8">
          {/* Hardest Puzzles */}
          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Flame className="h-5 w-5 text-red-500" />
              <h2 className="font-heading text-xl font-bold text-foreground">
                Top 10 Hardest Puzzles of All Time
              </h2>
            </div>
            <div className="space-y-3">
              {hardest.map(({ puzzle, score }, i) => (
                <Link
                  key={puzzle.id}
                  href={`/connections-hint/${puzzle.date}`}
                  className="flex items-center gap-4 rounded-xl border border-border p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/40 dark:hover:border-blue-700 dark:hover:bg-blue-950/10"
                >
                  <span className="text-lg font-bold text-muted-foreground w-6 text-center">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground">
                      Puzzle #{puzzle.id}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {dayjs(puzzle.date).format("MMMM D, YYYY")}
                    </p>
                  </div>
                  <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700 dark:bg-red-900/30 dark:text-red-300">
                    {score}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Pattern Distribution */}
          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Target className="h-5 w-5 text-purple-500" />
              <h2 className="font-heading text-xl font-bold text-foreground">
                Group Pattern Breakdown in Connections Stats
              </h2>
            </div>
            <p className="mb-5 text-sm text-muted-foreground">
              How all {overall.totalGroups.toLocaleString()} archived groups
              divide by pattern type in our NYT Connections stats database.
            </p>
            <div className="space-y-4">
              {patternDist.map((item) => (
                <div key={item.pattern}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      {item.count.toLocaleString()}{" "}
                      <span className="font-normal text-muted-foreground">
                        ({item.pct}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.pattern === "category"
                          ? "bg-emerald-400"
                          : item.pattern === "structured-set"
                            ? "bg-blue-400"
                            : item.pattern === "fill-in-the-blank"
                              ? "bg-amber-400"
                              : "bg-purple-400"
                      }`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Word Frequency */}
          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Hash className="h-5 w-5 text-amber-500" />
              <h2 className="font-heading text-xl font-bold text-foreground">
                Most Reused Words in Connections
              </h2>
            </div>
            <p className="mb-5 text-sm text-muted-foreground">
              For dates and group colors, explore the{" "}
              <Link href="/most-common-connections-words" className="font-semibold text-primary underline underline-offset-4">
                full ranking of the most common Connections words
              </Link>.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {topWords.map((item, i) => (
                <div
                  key={item.word}
                  className="flex items-center gap-3 rounded-lg border border-border p-3"
                >
                  <span className="text-xs font-bold text-muted-foreground w-5 text-center">
                    {i + 1}
                  </span>
                  <span className="text-sm font-bold text-foreground flex-1">
                    {item.word}
                  </span>
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                    {item.count}×
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Easiest Puzzles */}
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
            <h3 className="font-heading text-sm font-bold text-foreground mb-3">
              Easiest Puzzles
            </h3>
            <div className="space-y-1">
              {easiest.map(({ puzzle, score }) => (
                <Link
                  key={puzzle.id}
                  href={`/connections-hint/${puzzle.date}`}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
                >
                  <span className="font-medium text-foreground">
                    #{puzzle.id}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                    {score}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Fun Facts */}
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
            <h3 className="font-heading text-sm font-bold text-foreground mb-3">
              Fun Facts
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Longest Group Name
                </p>
                <p className="mt-1 font-medium text-foreground">
                  &ldquo;{longestNames[0]}&rdquo;
                </p>
                <p className="text-xs text-muted-foreground">
                  {longestNames[0]?.length} characters
                </p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Shortest Group Name
                </p>
                <p className="mt-1 font-medium text-foreground">
                  &ldquo;{shortestNames[0]}&rdquo;
                </p>
                <p className="text-xs text-muted-foreground">
                  {shortestNames[0]?.length} characters
                </p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Archive Span
                </p>
                <p className="mt-1 font-medium text-foreground">
                  {dayjs(overall.firstDate).format("MMM D, YYYY")} —{" "}
                  {dayjs(overall.latestDate).format("MMM D, YYYY")}
                </p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Word Reuse Rate
                </p>
                <p className="mt-1 font-medium text-foreground">
                  {overall.uniqueWords.toLocaleString()} unique out of{" "}
                  {overall.totalWords.toLocaleString()} total
                </p>
                <p className="text-xs text-muted-foreground">
                  {Math.round(
                    (1 - overall.uniqueWords / overall.totalWords) * 100
                  )}
                  % of words have appeared more than once
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
            <h3 className="font-heading text-sm font-bold text-foreground mb-3">
              Explore More
            </h3>
            <div className="space-y-1">
              {[
                { href: "/connections-practice", label: "Practice Mode" },
                { href: "/connections-categories", label: "Category Explorer" },
                { href: "/connections-patterns", label: "Pattern Library" },
                { href: "/connections-hint", label: "Full Archive" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
                >
                  <span className="font-medium text-foreground">
                    {link.label}
                  </span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* ── SEO Content ── */}

      {/* Understanding the Data */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Understanding Daily NYT Connections Stats &amp; Archive Data
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            NYT Connections has published a fresh board every day since June
            2023, creating a structured archive that reveals clear patterns in
            how puzzles are constructed. Tracking daily NYT Connections stats
            across every published edition shows which category structures appear
            most often, how monthly difficulty shifts over time, and which
            versatile tiles editors reuse repeatedly.
          </p>
          <p>
            Every metric in these NYT Connections stats is computed directly
            from historical puzzle data rather than subjective guesses.
            Difficulty scores evaluate the structural traits of all four group
            labels: grids featuring fill-in-the-blank phrases, homophones, and
            hidden-word wordplay score higher than direct topic matches because
            non-literal structures drive the highest mistake rates.
          </p>
          <p>
            Following Connections stats also gives practical context before you
            solve today&apos;s grid. When recent months show elevated
            Connections stats scores, you know to slow down, check for five-word
            decoys, and test purple phrase logic earlier instead of forcing
            borderline semantic guesses.
          </p>
        </div>
      </section>

      {/* What the Trends Tell Us */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          What Monthly NYT Connections Stats Tell Us
        </h2>
        <p className="mt-2 text-muted-foreground">
          Long-term Connections stats reveal how the puzzle&apos;s editorial
          balance has matured across thousands of categories.
        </p>
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border-l-4 border-l-blue-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Early Months Recorded Lower Connections Stats Scores
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The opening months of the archive leaned heavily toward
              straightforward category matches, giving new players room to learn
              the four-color format. Daily NYT Connections stats from mid-2023
              show a higher share of direct topic sets and fewer overlapping
              wordplay traps.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-amber-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Structural Complexity Gradually Climbed
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              As the audience grew, editors introduced tighter red herrings,
              multi-sense words, and more abstract purple sets. Reading daily
              NYT Connections stats month by month captures this shift toward
              compound phrases, hidden words, and pop culture crossovers.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-purple-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Purple Wordplay Drives Peak NYT Connections Stats
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Months at the top of our Connections stats chart almost always
              coincide with clusters of wordplay and fill-in-the-blank purple
              categories. Because yellow and green rarely derail experienced
              solvers, the purple group remains the primary lever behind
              overall puzzle difficulty.
            </p>
          </div>
        </div>
      </section>

      {/* How to Use Stats */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Use Daily NYT Connections Stats to Improve Your Solve Rate
        </h2>
        <p className="mt-2 text-muted-foreground">
          Turn raw NYT Connections stats into concrete solving habits with these
          four data-backed takeaways.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <Lightbulb className="h-5 w-5 text-blue-500 mb-2" />
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Study the Top 10 Hardest Boards
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Open any high-scoring edition from these daily NYT Connections
              stats to inspect its progressive clues and final categories.
              Seeing what pushed a board to the top trains you to spot tough
              overlaps before losing mistakes.
            </p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <BookOpen className="h-5 w-5 text-blue-500 mb-2" />
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Track Word Reuse in Connections Stats
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The word reuse rate in our Connections stats proves that versatile
              tiles return again and again under fresh definitions. Whenever a
              top-20 repeat appears on your grid, immediately brainstorm at
              least two alternate meanings.
            </p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <Target className="h-5 w-5 text-blue-500 mb-2" />
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Use Pattern Ratios to Pivot Faster
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              NYT Connections stats show that literal category matches represent
              the bulk of all groups, while structural rules concentrate in the
              hardest tier. Once two obvious categories are gone, pivot to
              phrasing and wordplay right away.
            </p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <Trophy className="h-5 w-5 text-blue-500 mb-2" />
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Watch Month-over-Month Shifts
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Checking daily NYT Connections stats alongside our Pattern Library
              and Difficulty Guide helps calibrate your pace—knowing when to
              shuffle early, test blanks, and guard your final two guesses.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground text-center">
          Daily NYT Connections Stats FAQ
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Common questions about how our Connections stats, difficulty scores,
          and word reuse rates are calculated.
        </p>
        <div className="mt-6 space-y-4 max-w-3xl mx-auto">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.question}
              className="rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <h3 className="font-heading text-sm font-bold text-blue-600 dark:text-blue-400 mb-2">
                {item.question}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="mt-10 border-t border-border pt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Keep Exploring
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/connections-practice", title: "Practice Mode", desc: "Play unlimited puzzles", icon: Sparkles },
            { href: "/connections-categories", title: "Category Explorer", desc: "Browse by theme", icon: Target },
            { href: "/connections-difficulty", title: "Difficulty Guide", desc: "What makes puzzles hard", icon: Flame },
            { href: "/connections-hint", title: "Full Archive", desc: "Every past puzzle", icon: BookOpen },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center gap-3 rounded-xl border border-blue-100 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-blue-900/40 dark:hover:border-blue-700/60"
            >
              <link.icon className="h-5 w-5 text-blue-500 shrink-0" />
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {link.title}
                </span>
                <span className="text-xs text-muted-foreground">{link.desc}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
