import { CountdownTimer } from "@/components/connections/CountdownTimer";
import { TodayWorkspace } from "@/components/home/TodayWorkspace";
import { GUIDES } from "@/data/guides";
import { LETTER_GAMES } from "@/data/letter-games";
import {
  getLatestPuzzle,
  getRecentPuzzles,
  getTodayPuzzle,
} from "@/lib/connections-data";
import { getPuzzleDifficultyTier } from "@/lib/connections-insights";
import dayjs from "dayjs";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Clock,
  Gamepad2,
  Grid3X3,
  Lightbulb,
  Map,
  Puzzle,
  Search,
  Shield,
  Sparkles,
  Target,
} from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

const FEATURE_ICONS = [Lightbulb, Grid3X3, Clock, Puzzle, Shield, Sparkles];

const PLAY_MODES_AND_TOOLS = [
  {
    href: "/connections-unlimited",
    badge: "Unlimited",
    title: "Connections Unlimited",
    description: "Play 1,268 real past NYT Connections puzzles back-to-back with unplayed filtering and optional relaxed lives.",
  },
  {
    href: "/connections-practice",
    badge: "Guided",
    title: "Connections Practice",
    description: "Train by Easy, Medium, or Hard difficulty with a side-by-side progressive hint panel and session win rate.",
  },
  {
    href: "/connections-maker",
    badge: "Create",
    title: "Connections Puzzle Maker",
    description: "Build your own 4x4 word grouping puzzle, test the shuffled board, and share a playable link.",
  },
  {
    href: "/connections-for-kids",
    badge: "Ad-Free",
    title: "Connections for Kids",
    description: "12 illustrated, ad-free word grouping boards designed for younger readers and classrooms.",
  },
  {
    href: "/connections-printable",
    badge: "Printable",
    title: "Printable Connections Puzzles",
    description: "Print clean puzzle-only, hint, or answer sheets for classrooms, family nights, and offline play.",
  },
  {
    href: "/connections-sports-edition",
    badge: "Sports",
    title: "Connections Sports Edition",
    description: "Play today's Sports Edition board and replay 780+ archived sports puzzles by date.",
  },
  {
    href: "/emoji-connections",
    badge: "Variant",
    title: "Emoji Connections",
    description: "Six playable visual 4x4 emoji boards plus a guide to spotting picture-based links.",
  },
  {
    href: "/mini-connections",
    badge: "Quick Play",
    title: "Mini Connections",
    description: "12 faster, bite-sized Connections puzzles built for quick warm-ups and pattern drills.",
  },
  {
    href: "/timed-connections",
    badge: "Speedrun",
    title: "Timed Connections",
    description: "Race the clock with per-group split tracking and personal best board records.",
  },
  {
    href: "/connections-word-finder",
    badge: "Archive Search",
    title: "Connections Word Finder",
    description: "Look up any word or phrase across the full archive to find its puzzle dates and past meanings.",
  },
  {
    href: "/most-common-connections-words",
    badge: "Archive Data",
    title: "Most Common Connections Words",
    description: "Filter the most frequently recycled tiles across 1,200+ puzzles and see how NYT reuses traps.",
  },
  {
    href: "/connections-results",
    badge: "Review",
    title: "Result Grid Analyzer",
    description: "Paste your shared colored square grid to break down solve order, swaps, and near-misses.",
  },
  {
    href: "/connections-scratchpad",
    badge: "Spoiler-Free",
    title: "Connections Scratchpad",
    description: "Type today's 16 tiles, drag words into test rows, and untangle overlaps without spoilers.",
  },
  {
    href: "/wordle-unlimited",
    badge: "Endless Wordle",
    title: "Wordle Unlimited Free",
    description: "Play endless 4 to 11-letter Wordle with Hard Mode, high-contrast tiles, live guess stats, and friend challenge links.",
  },
  {
    href: "/strands-unlimited",
    badge: "6×8 Word Grid",
    title: "Strands Unlimited Free",
    description: "Trace 8-way words across 36 handcrafted 6×8 themed boards with golden Spangrams and 3-word hint charging.",
  },
];

function FaqAccordionItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="group rounded-xl border border-border bg-card transition-colors open:bg-blue-50/30 dark:open:bg-blue-950/10">
      <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-foreground transition-colors hover:text-blue-600 dark:hover:text-blue-400 [&::-webkit-details-marker]:hidden">
        <h3 className="text-[0.95rem] leading-snug">{question}</h3>
        <ChevronDown className="h-4 w-4 shrink-0 text-blue-400 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {answer}
        </p>
      </div>
    </details>
  );
}

const DIFFICULTY_BADGE_STYLES: Record<string, string> = {
  Easy: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
  Medium: "border-amber-400/30 bg-amber-500/15 text-amber-300",
  Hard: "border-rose-400/30 bg-rose-500/15 text-rose-300",
};

export default async function HomeComponent() {
  const t = await getTranslations("HomePage");
  const todayPuzzle = await getTodayPuzzle();
  const latestPuzzle = todayPuzzle ?? (await getLatestPuzzle());
  const isToday = Boolean(todayPuzzle);
  const recentPuzzles = await getRecentPuzzles(9);

  const todayDate = latestPuzzle
    ? dayjs(latestPuzzle.date).format("MMMM D, YYYY")
    : "";
  const difficulty = latestPuzzle
    ? getPuzzleDifficultyTier(latestPuzzle)
    : null;

  return (
    <div className="w-full grid-bg">
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 pt-6 pb-8 sm:pt-7 sm:pb-9">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          {latestPuzzle && (
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-xs font-medium">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/90 px-3 py-1 text-slate-200">
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  <span className="h-2 w-2 rounded-full bg-purple-400" />
                </span>
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                <span>
                  {isToday ? "Today" : "Latest"} &middot; Puzzle #
                  {latestPuzzle.id} &middot; {todayDate}
                </span>
              </span>
              {difficulty && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-semibold ${
                    DIFFICULTY_BADGE_STYLES[difficulty.tier] ??
                    DIFFICULTY_BADGE_STYLES.Medium
                  }`}
                >
                  <Target className="h-3.5 w-3.5" />
                  Difficulty: {difficulty.tier}
                </span>
              )}
            </div>
          )}

          <h1 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl lg:text-[2rem] lg:leading-tight lg:whitespace-nowrap">
            {t("hero.title")}
          </h1>
          <p className="mx-auto mt-2 max-w-4xl text-xs text-slate-300 sm:text-sm md:text-[15px] lg:whitespace-nowrap">
            Play today&apos;s board right here or unlock a spoiler-free Connections
            hint today one clue at a time.
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <Link
              href="/connections-hint-today"
              className="group inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-600/25 transition-all hover:bg-blue-700 sm:text-sm"
            >
              {t("hero.ctaHints")}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/connections-practice"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800/80 px-4 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-slate-500 hover:bg-slate-800 sm:text-sm"
            >
              <Gamepad2 className="h-3.5 w-3.5" />
              {t("hero.ctaArchive")}
            </Link>
            <Link
              href="/connections-hint-yesterday"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/60 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-slate-500 hover:bg-slate-800 sm:text-sm"
            >
              Yesterday&apos;s Hints
            </Link>
            <Link
              href="/connections-hint"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/60 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-slate-500 hover:bg-slate-800 sm:text-sm"
            >
              <Search className="h-3.5 w-3.5" />
              Browse Archive
            </Link>
          </div>
        </div>
      </section>

      {latestPuzzle && (
        <section className="relative bg-background pt-6 pb-10 sm:pt-7 sm:pb-12">
          <TodayWorkspace
            puzzle={latestPuzzle}
            formattedDate={todayDate}
            isToday={isToday}
          />
        </section>
      )}

      <section className="bg-background py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
              <Gamepad2 className="h-4 w-4" />
              Play Modes &amp; Tools
            </div>
            <h2 className="mt-4 font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Play Connections Variants &amp; Solving Tools
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              Beyond daily NYT Connections hints, practice unlimited past boards, create custom puzzles, print classroom sheets, or search word history across the entire archive.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLAY_MODES_AND_TOOLS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:hover:border-blue-700"
              >
                <span className="inline-block rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                  {item.badge}
                </span>
                <h3 className="mt-3 text-base font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                  Open
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-lg font-bold text-foreground">
            {t("hero.countdown")}
          </h2>
          <div className="mt-5">
            <CountdownTimer />
          </div>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Recent Connections Hint &amp; Answer Pages
            </h2>
            <Link
              href="/connections-hint"
              className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400"
            >
              {t("recentPuzzles.viewAll")}
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentPuzzles.map((puzzle) => {
              return (
                <Link
                  key={puzzle.date}
                  href={`/connections-hint/${puzzle.date}`}
                  className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:hover:border-blue-700"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-block rounded-md bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                      Puzzle #{puzzle.id}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {dayjs(puzzle.date).format("MMM D, YYYY")}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-foreground">
                    Connections Hint #{puzzle.id} &amp; Answers
                  </h3>
                  <div className="mt-3 flex items-center gap-1 text-xs font-medium text-blue-600 group-hover:text-blue-700 dark:text-blue-400">
                    View Hint &amp; Answers
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            What is NYT Connections?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            NYT Connections is a daily word puzzle by The New York Times where
            you sort 16 words into four groups of four, each sharing a hidden
            connection. Groups are color-coded by difficulty: yellow
            (easiest), green, blue, and purple (hardest)&mdash;the exact tiers
            our NYT Connections hints follow.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <Grid3X3 className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-foreground">
                16 Words
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Sort them into four groups of four connected words.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <Puzzle className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-foreground">
                4 Groups
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Each group shares a hidden connection or theme.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <BookOpen className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-foreground">
                Daily Puzzle
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                A new puzzle is released every day at midnight ET.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Why Use Our Connections Hint Tool?
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((index) => {
              const Icon = FEATURE_ICONS[index];

              return (
                <div
                  key={index}
                  className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:hover:border-blue-700"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 transition-transform group-hover:scale-110 dark:bg-blue-900/30 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-foreground">
                    {t(`features.${index}.title`)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {t(`features.${index}.description`)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-bold text-foreground">
            {t("faq.title")}
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            {t("faq.description")}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <FaqAccordionItem
                key={index}
                question={t(`faqItems.${index}.question`)}
                answer={t(`faqItems.${index}.answer`)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground">
                  More Word Puzzles: Wordle by Length (4–11 Letters)
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Looking for a quick vocabulary warm-up between Connections boards? Try our free length-based word guessing games.
                </p>
              </div>
              <Link
                href="/connections-vs-wordle"
                className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                Connections vs Wordle {"->"}
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {LETTER_GAMES.map((g) => (
                <Link
                  key={g.slug}
                  href={`/${g.slug}`}
                  className="rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-blue-400 hover:text-blue-600 dark:hover:border-blue-600 dark:hover:text-blue-400"
                >
                  {g.wordLength}-Letter Wordle
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
              <Map className="h-4 w-4" />
              Strategy Guides
            </div>
            <h2 className="mt-4 font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Master Connections with Expert Guides
            </h2>
            <p className="mt-2 text-muted-foreground">
              Pair daily NYT Connections hints with our comprehensive strategy guides to take your puzzle-solving skills to the next level
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:hover:border-blue-700"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-lg transition-transform group-hover:scale-110 dark:bg-blue-900/30">
                  {guide.icon}
                </div>
                <h3 className="mt-3 text-sm font-bold text-foreground">
                  {guide.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {guide.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blue-600 group-hover:text-blue-700 dark:text-blue-400">
                  Read Guide
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-blue-200/60 bg-blue-50/50 p-4 text-center text-sm text-muted-foreground dark:border-blue-900/30 dark:bg-blue-950/10">
            <strong className="text-foreground">Pro Tip:</strong>{" "}
            Start with the{" "}
            <Link
              href="/guides/beginner-guide"
              className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              Beginner&apos;s Guide
            </Link>{" "}
            if you&apos;re new, or jump to{" "}
            <Link
              href="/guides/strategy-tips"
              className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              Strategy Tips
            </Link>{" "}
            to improve your current approach!
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            How a Daily Connections Hint Helps You Solve Better
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            ConnectionsHint works best as a puzzle companion, not a shortcut to
            the finished grid. The homepage is meant to point you to the right
            kind of help for the moment you are in: a gentle Connections hint
            today, a review path through older boards, or a guide when you want
            to get better at the game itself.
          </p>

          <h3 className="mt-8 font-heading text-lg font-semibold text-foreground">
            Every Connections Hint Page Is Built For Three Moments
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            A good Connections hint page should be useful before the solve,
            during the solve, and after the solve. That is why each Connections
            hint today page combines the word list, progressive NYT Connections
            hints, answer reveal controls, and links to nearby puzzle dates in
            one place.
          </p>
          <ul className="mt-3 space-y-2">
            {[
              [
                "Before the solve:",
                "Use the word list and first hint layer to test your own theory without exposing the full board.",
              ],
              [
                "During the solve:",
                "Open stronger hints only when you need a push, not when you just want confirmation.",
              ],
              [
                "After the solve:",
                "Review the finished groups and compare them with the way you approached the puzzle.",
              ],
            ].map(([title, desc]) => (
              <li key={title} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                <span>
                  <strong className="text-foreground">{title}</strong> {desc}
                </span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 font-heading text-lg font-semibold text-foreground">
            Why The Archive Matters
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Most improvement in Connections does not come from one puzzle. It
            comes from seeing category styles repeat across many puzzles:
            fill-in-the-blank themes, proper-noun clusters, misleading synonyms,
            and purple groups that depend on structure instead of meaning.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The archive helps with that kind of learning. Instead of treating old
            pages as disposable answers, you can use them to notice what kinds
            of traps keep showing up and where your own guesses usually go wrong.
          </p>

          <h3 className="mt-8 font-heading text-lg font-semibold text-foreground">
            A Practical Way To Use a Connections Hint
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            A Connections hint is most useful when you already have a partial
            idea of the board. If you reveal too much too early, the puzzle
            stops teaching you anything. If you wait until you are frustrated,
            you usually stop noticing the pattern altogether.
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {[
              "Read all 16 words and make at least one tentative grouping on your own.",
              "Open the first Connections hint level only when you need direction, not certainty.",
              "Use the full answer as a review tool after the solve, not as your first move.",
              "Look at one or two recent boards if you notice a pattern you keep missing.",
            ].map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted-foreground">
                {item}
              </li>
            ))}
          </ol>

          <h3 className="mt-8 font-heading text-lg font-semibold text-foreground">
            How Word Games Fit Into The Same Habit
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The Wordle-style pages on this site work on a different skill set,
            but they still complement the broader puzzle habit. Word guessing
            strengthens vocabulary range, endings, and letter placement. Connections
            leans more on category logic, alternate meanings, and elimination.
            Both reward careful observation.
          </p>

          <h3 className="mt-8 font-heading text-lg font-semibold text-foreground">
            What Makes A Good Review Page
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            A useful puzzle page should do more than answer a search query. It
            should help a player understand what happened on the board, move to
            related puzzles, and come away with one idea that improves the next
            solve. That is the standard this project is aiming for.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Need a Connections Hint Today?
          </h2>
          <p className="mt-3 text-blue-100">
            Get progressive NYT Connections hints without spoiling the fun.
            Start with a gentle Connections hint and reveal more only when you
            need it.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/connections-hint-today"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-blue-700 shadow-lg transition-all hover:bg-blue-50"
            >
              Get Connections Hint Today
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/how-to-play-connections"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              How to Play
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}



