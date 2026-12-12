import { PuzzleCardCompact } from "@/components/connections/PuzzleCard";
import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { getAllPuzzles } from "@/lib/connections-data";
import {
  formatPatternLabel,
  getPrimaryPuzzlePattern,
  getPuzzleDifficultyNote,
  getPuzzleDifficultyScore,
} from "@/lib/connections-insights";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import dayjs from "dayjs";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  FolderOpen,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

type RankedPuzzle = {
  id: number;
  date: string;
  score: number;
  note: string;
  patternLabel: string;
};

const COLOR_TIERS = [
  {
    name: "Yellow · Straightforward",
    border: "border-yellow-300/70 dark:border-yellow-700/50",
    badge: "bg-yellow-100 text-yellow-900 dark:bg-yellow-900/40 dark:text-yellow-300",
    detail:
      "Direct, literal categories such as basic synonyms, everyday objects, or familiar foods. In this NYT Connections difficulty guide, yellow sets anchor the solve and clear four tiles early so harder overlaps stand out.",
  },
  {
    name: "Green · Moderate",
    border: "border-emerald-300/70 dark:border-emerald-700/50",
    badge: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-300",
    detail:
      "Narrower themes, everyday idioms, or specific domain terms. Green is where NYT Connections difficulty begins to rise because one or two tiles often double as plausible members of the yellow group.",
  },
  {
    name: "Blue · Tricky",
    border: "border-blue-300/70 dark:border-blue-700/50",
    badge: "bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-300",
    detail:
      "Pop culture trivia, lateral definitions, or secondary word senses. Blue frequently creates mid-game stalls when players lock onto a word's most common meaning instead of testing alternate roles.",
  },
  {
    name: "Purple · Challenging",
    border: "border-purple-300/70 dark:border-purple-700/50",
    badge: "bg-purple-100 text-purple-900 dark:bg-purple-900/40 dark:text-purple-300",
    detail:
      "Fill-in-the-blank phrases, homophones, hidden words, or spelling tricks. Purple is the largest driver of overall Connections difficulty and the tier responsible for most broken streaks.",
  },
];

const HARD_BOARD_TACTICS = [
  {
    title: "Spot Five-Word Red Herrings Before Submitting",
    body: "When five tiles seem to fit one theme, pause instead of guessing. Our NYT Connections difficulty guide highlights five-word decoys as the top cause of early lost lives—solve a cleaner group first to see which fifth word gets pulled away.",
    icon: AlertTriangle,
  },
  {
    title: "Shuffle Early to Break Spatial Anchoring",
    body: "Editors sometimes place tempting decoy quartets along the top row. Shuffling breaks visual proximity bias and helps lower perceived Connections difficulty by letting unrelated-looking phrases pair up naturally.",
    icon: RefreshCw,
  },
  {
    title: "Treat \"One Away\" as a Structural Warning",
    body: "A \"One away\" alert does not always mean you should swap one random tile. On high NYT Connections difficulty boards, check whether your category definition itself is slightly off before spending another guess.",
    icon: ShieldCheck,
  },
  {
    title: "Test Purple Wordplay When Eight Words Remain",
    body: "Once two literal categories are solved, stop searching strictly by meaning. Ask what word could precede or follow each remaining tile, check letter patterns, and read unusual spellings aloud to crack the hardest Connections puzzles.",
    icon: Target,
  },
];

const DIFFICULTY_FAQ = [
  {
    question: "How does this NYT Connections difficulty guide score each board?",
    answer:
      "This NYT Connections difficulty guide evaluates every puzzle's four category labels for structural complexity—giving higher weight to fill-in-the-blank phrases, wordplay rules, named sets, and purple-group traps that trigger failed solves.",
  },
  {
    question: "What causes the biggest spike in NYT Connections difficulty?",
    answer:
      "Overlapping red herrings combined with non-literal purple categories cause the sharpest jump in NYT Connections difficulty. When four tiles masquerade as a clean yellow category while actually splitting across two groups, players burn mistakes quickly.",
  },
  {
    question: "Are the hardest Connections puzzles always full of obscure words?",
    answer:
      "Rarely. Most of the hardest Connections puzzles use short, familiar English words with multiple meanings—like RING, LEAD, or SPRING—so Connections difficulty comes from misdirection and phrasing rather than rare vocabulary.",
  },
  {
    question: "Why do some players find blue harder than purple?",
    answer:
      "Blue often leans on specific cultural knowledge such as movies, sports, or regional slang, while purple leans on language puzzles. Depending on your background, a trivia-heavy blue set can raise personal Connections difficulty more than a logical purple group.",
  },
  {
    question: "How can I use an NYT Connections difficulty guide to protect my streak?",
    answer:
      "Reviewing the hardest recent boards in this NYT Connections difficulty guide trains you to recognize five-word traps, homophones, and fill-in-the-blank clues before committing your four allowed mistakes on today's grid.",
  },
  {
    question: "Does NYT Connections difficulty change from month to month?",
    answer:
      "Yes. Archive tracking shows certain months cluster more wordplay and abstract purple categories than others. You can inspect long-term shifts in Connections difficulty on our Puzzle Statistics page.",
  },
  {
    question: "Should I solve yellow first or try a reverse rainbow on hard boards?",
    answer:
      "Unless you are deliberately chasing a reverse rainbow, clearing yellow and green first reduces the grid to eight tiles and makes high NYT Connections difficulty purple groups far easier to isolate.",
  },
];

function buildHardestRecent(
  puzzles: Awaited<ReturnType<typeof getAllPuzzles>>
): RankedPuzzle[] {
  return puzzles
    .slice(0, 60)
    .map((puzzle) => ({
      id: puzzle.id,
      date: puzzle.date,
      score: getPuzzleDifficultyScore(puzzle),
      note: getPuzzleDifficultyNote(puzzle),
      patternLabel: formatPatternLabel(getPrimaryPuzzlePattern(puzzle)),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}

function buildDriverStats(puzzles: Awaited<ReturnType<typeof getAllPuzzles>>) {
  const recent = puzzles.slice(0, 60);
  const fillInBlank = recent.filter(
    (puzzle) => getPrimaryPuzzlePattern(puzzle) === "fill-in-the-blank"
  ).length;
  const wordplay = recent.filter(
    (puzzle) => getPrimaryPuzzlePattern(puzzle) === "wordplay"
  ).length;
  const structuredSet = recent.filter(
    (puzzle) => getPrimaryPuzzlePattern(puzzle) === "structured-set"
  ).length;
  const purplePressure = recent.filter((puzzle) =>
    puzzle.answers.some(
      (group) =>
        group.level === 3 && getPrimaryPuzzlePattern(puzzle) !== "category"
    )
  ).length;

  return [
    {
      title: "Phrase or Fill-in-the-Blank Boards",
      stat: fillInBlank,
      description:
        "These grids raise Connections difficulty when the shared link stays hidden until you test each word inside a missing phrase.",
    },
    {
      title: "Wordplay-Driven Boards",
      stat: wordplay,
      description:
        "These boards drive NYT Connections difficulty higher for players who keep grouping by topic after the solve shifts to spelling or sound.",
    },
    {
      title: "Named Set Boards",
      stat: structuredSet,
      description:
        "Once the named set snaps into focus these become manageable, yet overlapping decoys can still delay the second or third submission.",
    },
    {
      title: "Purple Late-Game Pressure",
      stat: purplePressure,
      description:
        "Recent boards with a demanding purple finish backed by abstract phrasing or wordplay rather than a direct category label.",
    },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  return constructMetadata({
    page: "Guides",
    title: "NYT Connections Difficulty Guide – Hardest Puzzles",
    exactTitle: true,
    description:
      "Use this NYT Connections difficulty guide to learn what drives NYT Connections difficulty, explore the hardest Connections puzzles, and beat tricky purple-group wordplay.",
    keywords: [
      "NYT Connections difficulty guide",
      "NYT Connections difficulty",
      "connections difficulty",
      "hardest connections puzzles",
      "why are connections puzzles hard",
      "connections purple group",
    ],
    locale: locale as Locale,
    path: `/connections-difficulty`,
    canonicalUrl: `/connections-difficulty`,
  });
}

export default async function ConnectionsDifficultyPage({
  params,
}: {
  params: Params;
}) {
  await params;
  const allPuzzles = await getAllPuzzles();
  const hardestRecent = buildHardestRecent(allPuzzles);
  const driverStats = buildDriverStats(allPuzzles);
  const recentExamples = allPuzzles.slice(0, 6);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "NYT Connections Difficulty Guide",
            url: `${BASE_URL}/connections-difficulty`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(DIFFICULTY_FAQ)} />

      <header className="mb-8 text-center">
        <div className="mb-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Brain className="h-4 w-4" />
          <span>NYT Connections Difficulty Guide</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          NYT Connections Difficulty Guide &amp; Hardest Recent Puzzles
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          NYT Connections difficulty rarely comes from obscure vocabulary. As this
          NYT Connections difficulty guide shows, the hardest Connections
          puzzles rely on plausible decoys, five-word overlaps, and purple
          categories built on phrasing rather than topic matching.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-patterns"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Study Patterns
          </Link>
          <Link
            href="/connections-stats"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Puzzle Statistics
          </Link>
          <Link
            href="/connections-hint"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Browse Archive
          </Link>
          <Link
            href="/guides/advanced-techniques"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Advanced Guide
          </Link>
        </div>
      </header>

      <section className="mb-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <Lightbulb className="mb-3 h-7 w-7 text-amber-500" />
          <h2 className="font-heading text-base font-bold text-foreground">
            First Clean Category
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Lower Connections difficulty starts when one literal group can be
            defended early without risking an overlap or phrase trick.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <Sparkles className="mb-3 h-7 w-7 text-purple-500" />
          <h2 className="font-heading text-base font-bold text-foreground">
            Late-Game Pressure
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Peak NYT Connections difficulty usually arrives late, when the
            purple group stays opaque until two simpler categories are cleared.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <BookOpen className="mb-3 h-7 w-7 text-blue-500" />
          <h2 className="font-heading text-base font-bold text-foreground">
            Language Shift
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Connections difficulty jumps sharpest when a grid stops rewarding
            subject matching and pivots to compound phrases or hidden wordplay.
          </p>
        </div>
      </section>

      <section className="mb-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <h2 className="font-heading text-xl font-bold text-foreground">
          How This NYT Connections Difficulty Guide Judges Every Board
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Our NYT Connections difficulty model evaluates three measurable
          signals across every archived puzzle: how cleanly the first category
          separates from decoys, how much overlap pressure exists across the
          middle eight tiles, and whether the toughest set relies on wordplay or
          fill-in-the-blank structure instead of a direct topic label.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-muted/20 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              1. Clean Start
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              When one yellow group separates immediately, overall Connections
              difficulty drops because four tiles leave the board right away.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-muted/20 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              2. Overlap Pressure
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              When five or six words plausibly fit two competing themes, NYT
              Connections difficulty climbs and one-away errors spike.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-muted/20 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              3. Pattern Shift
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The hardest Connections puzzles switch from semantic grouping to
              hidden words, homophones, or shared blanks in the final tier.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Four Color Tiers on the NYT Connections Difficulty Scale
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Every puzzle arranges four hidden categories along a fixed Connections
          difficulty ladder from yellow to purple. Understanding what separates
          each tier makes daily solving far more predictable.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {COLOR_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-xl border ${tier.border} bg-background/60 p-4`}
            >
              <span
                className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-bold ${tier.badge}`}
              >
                {tier.name}
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {tier.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-8">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Hardest Recent Connections Boards Ranked by Difficulty
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              These recent boards recorded the highest Connections difficulty
              scores over the last 60 editions. Review any entry in this NYT
              Connections difficulty guide to practice spotting overlap and
              purple-group pressure.
            </p>
            <div className="mt-5 space-y-3">
              {hardestRecent.map((item) => {
                const patternHref =
                  item.patternLabel === "Fill in the Blank"
                    ? "/connections-patterns/fill-in-the-blank"
                    : item.patternLabel === "Wordplay"
                      ? "/connections-patterns/wordplay"
                      : "/connections-patterns/common-traps";
                const patternCta =
                  item.patternLabel === "Fill in the Blank"
                    ? "Fill-in-the-Blank guide"
                    : item.patternLabel === "Wordplay"
                      ? "Wordplay guide"
                      : "Common Traps guide";

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-border p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/40 dark:hover:border-blue-700 dark:hover:bg-blue-950/10"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <Link
                          href={`/connections-hint/${item.date}`}
                          className="text-sm font-bold text-foreground transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          Connections Puzzle #{item.id}
                        </Link>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {dayjs(item.date).format("MMMM D, YYYY")} &middot;{" "}
                          {item.patternLabel}
                        </p>
                      </div>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                        Difficulty {item.score}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.note}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Link
                        href={`/connections-hint/${item.date}`}
                        className="rounded-full border border-blue-200 bg-blue-50/60 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-800/60 dark:bg-blue-950/30 dark:text-blue-300"
                      >
                        Review hints &amp; answers
                      </Link>
                      <Link
                        href={patternHref}
                        className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
                      >
                        {patternCta}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="font-heading text-xl font-bold text-foreground">
              What Drives NYT Connections Difficulty Most Often
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Across the last 60 editions, these four structural drivers account
              for the majority of high Connections difficulty ratings.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {driverStats.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-muted/20 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Last 60 Boards
                  </p>
                  <p className="mt-1 text-lg font-bold text-foreground">
                    {item.stat}
                  </p>
                  <h3 className="mt-2 font-heading text-sm font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="font-heading text-xl font-bold text-foreground">
              How to Beat High NYT Connections Difficulty Boards
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Use these four practical habits from our NYT Connections
              difficulty guide whenever a daily grid feels unusually tight.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {HARD_BOARD_TACTICS.map((tactic) => (
                <div
                  key={tactic.title}
                  className="rounded-xl border border-border bg-muted/20 p-4"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <tactic.icon className="h-4 w-4 text-blue-500" />
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      {tactic.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {tactic.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Why Purple Groups Dominate NYT Connections Difficulty
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Most failed grids are not lost on yellow or green. They break down
              when the final purple category shifts the rules from meaning to
              form—requiring you to spot words before a blank, hidden substrings,
              homophones, or letter swaps. Pairing this NYT Connections
              difficulty guide with dedicated purple-group practice turns the
              hardest Connections puzzles into recognizable patterns instead of
              coin flips.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/connections-practice/purple-groups"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
              >
                Purple Groups Drill
              </Link>
              <Link
                href="/connections-patterns"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
              >
                Explore Pattern Library
              </Link>
              <Link
                href="/connections-patterns/fill-in-the-blank"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
              >
                Fill-in-the-Blank
              </Link>
              <Link
                href="/connections-patterns/wordplay"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
              >
                Wordplay
              </Link>
              <Link
                href="/connections-patterns/common-traps"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
              >
                Common Traps
              </Link>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 className="font-heading text-sm font-bold text-foreground">
              Recent Study Examples
            </h2>
            <div className="mt-3 space-y-1">
              {recentExamples.map((puzzle) => (
                <PuzzleCardCompact key={puzzle.date} puzzle={puzzle} />
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 className="font-heading text-sm font-bold text-foreground">
              Keep Moving
            </h2>
            <div className="mt-3 space-y-2">
              <Link
                href="/connections-hint-today"
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
              >
                <span className="font-medium text-foreground">
                  Today&apos;s Difficulty &amp; Hints
                </span>
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
              </Link>
              <Link
                href="/connections-patterns"
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
              >
                <span className="font-medium text-foreground">
                  Pattern Library
                </span>
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
              </Link>
              <Link
                href="/connections-stats"
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
              >
                <span className="font-medium text-foreground">
                  Monthly Difficulty Stats
                </span>
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
              </Link>
              <Link
                href="/connections-hint"
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
              >
                <span className="font-medium text-foreground">
                  Full Archive
                </span>
                <FolderOpen className="h-3 w-3 text-muted-foreground" />
              </Link>
            </div>
          </section>
        </aside>
      </div>

      {/* FAQ Section */}
      <section className="mt-12">
        <h2 className="text-center font-heading text-2xl font-bold text-foreground">
          NYT Connections Difficulty Guide FAQ
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Answers to common questions about NYT Connections difficulty ratings,
          purple-group traps, and the hardest Connections puzzles.
        </p>
        <div className="mx-auto mt-6 max-w-3xl space-y-4">
          {DIFFICULTY_FAQ.map((item) => (
            <div
              key={item.question}
              className="rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <h3 className="mb-2 font-heading text-sm font-bold text-blue-600 dark:text-blue-400">
                {item.question}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
