import { reviewedTrap } from "@/data/connections/editorial";
import { AnswerReveal } from "@/components/connections/AnswerReveal";
import ConnectionsGame from "@/components/connections/ConnectionsGame";
import { CountdownTimer } from "@/components/connections/CountdownTimer";
import { HintCardList } from "@/components/connections/HintCard";
import { ShareResult } from "@/components/connections/ShareResult";
import { SpoilerSafeSummary } from "@/components/connections/SpoilerSafeSummary";
import { BASE_URL } from "@/config/site";
import { GUIDES } from "@/data/guides";
import { Locale, LOCALES } from "@/i18n/routing";
import { Link as I18nLink } from "@/i18n/routing";
import {
  getLatestPuzzle,
  getTodayPuzzle,
  getRecentPuzzles,
  getYesterdayPuzzle,
} from "@/lib/connections-data";
import {
  getPuzzleDifficultyTier,
} from "@/lib/connections-insights";
import {
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import dayjs from "dayjs";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Lightbulb,
  Target,
  Zap,
} from "lucide-react";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

// Render at request time so this page always reflects the latest puzzle in KV.
// The static JSON fallback is frozen at build time and lags behind the cron
// worker that writes new puzzles to KV.
export const dynamic = "force-dynamic";

const STRATEGY_TIPS = [
  {
    title: "Start with Obvious Yellow Groups",
    description:
      "Before opening an NYT Connections hint today, scan for the cleanest literal category you can defend. Locking in the yellow group early removes four tiles and exposes hidden overlaps across the remaining twelve words.",
    icon: Target,
  },
  {
    title: "Watch for Purple Wordplay",
    description:
      "When NYT Connections hints point toward phrasing, prefixes, homophones, or fill-in-the-blank expressions, pause before guessing. Purple categories almost always depend on word structure rather than surface meaning.",
    icon: Zap,
  },
  {
    title: "Use Process of Elimination",
    description:
      "Once two categories are solved, re-read the remaining eight words together and use a single Connections hint only if two sets still collide. Smaller boards make red herrings much easier to isolate.",
    icon: ChevronRight,
  },
  {
    title: "Check Alternate Meanings & Shuffle",
    description:
      "Never lock onto the first definition you notice. Shuffle the grid to break visual proximity bias, then test whether a stubborn word works as a verb, proper noun, or slang term before checking Connections answers today.",
    icon: BookOpen,
  },
];

const COLOR_TIER_GUIDE = [
  {
    color: "Yellow · Straightforward",
    border: "border-yellow-300/70 dark:border-yellow-700/50",
    badge: "bg-yellow-100 text-yellow-900 dark:bg-yellow-900/40 dark:text-yellow-300",
    summary:
      "Direct semantic sets such as everyday objects, basic synonyms, or familiar foods. If you need an NYT Connections hint today for yellow, one light clue is usually enough to spot all four tiles.",
  },
  {
    color: "Green · Moderate",
    border: "border-emerald-300/70 dark:border-emerald-700/50",
    badge: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-300",
    summary:
      "Slightly narrower themes, idioms, or specific domain terms. Green groups frequently share one or two crossover words with yellow, so double-check for a fifth decoy before submitting.",
  },
  {
    color: "Blue · Tricky",
    border: "border-blue-300/70 dark:border-blue-700/50",
    badge: "bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-300",
    summary:
      "Pop culture references, lateral associations, or multi-sense words. Progressive NYT Connections hints shine here by nudging you toward the right frame of reference without spoiling the full theme.",
  },
  {
    color: "Purple · Challenging",
    border: "border-purple-300/70 dark:border-purple-700/50",
    badge: "bg-purple-100 text-purple-900 dark:bg-purple-900/40 dark:text-purple-300",
    summary:
      "Fill-in-the-blank phrases, hidden words, sound-alikes, or structural wordplay. Save purple for last or open a targeted Connections hint when four unrelated-looking tiles remain.",
  },
];

const FAQ_ITEMS = [
  {
    question: "When does the new NYT Connections hint today come out?",
    answer:
      "A new NYT Connections puzzle releases every day at 12:00 AM Eastern Time (ET). Our NYT Connections hint today page updates right after the board goes live so every clue and answer matches the current edition.",
  },
  {
    question: "How can I get an NYT Connections hint today without seeing full spoilers?",
    answer:
      "Use the progressive Connections hint cards at the top of this page. Each color group stays collapsed until you click it, revealing a light clue first, one starter word second, and the category title third—keeping Connections answers today hidden until you choose to reveal them.",
  },
  {
    question: "Should I use a Connections hint or try solving without help?",
    answer:
      "Scan all 16 words and attempt at least one group on your own first. Open a single Connections hint today only when you are stuck between overlapping sets, and save the full answer block for post-game verification.",
  },
  {
    question: "Where can I check Connections answers today after I finish?",
    answer:
      "Scroll below the playable board to open the Spoiler Warning answer reveal or expand the collapsible four-group summary. Both display all four categories and grouped words for Connections answers today so you can review missed sets.",
  },
  {
    question: "What is the best strategy for solving NYT Connections quickly?",
    answer:
      "Start with the clearest literal category (usually yellow) and watch for five-word red herrings where five tiles appear to fit one theme. Combine the Shuffle button with light NYT Connections hints rather than burning mistakes on guesses.",
  },
  {
    question: "Why do I keep getting \"one away\" messages?",
    answer:
      "A \"one away\" alert means three selected words belong together and one belongs elsewhere. Instead of swapping tiles randomly, pause to inspect whether a fifth word on the board fits better or open one Connections hint for that difficulty tier.",
  },
  {
    question: "How are the four difficulty colors determined?",
    answer:
      "Categories run from easiest to trickiest: yellow, green, blue, and purple. Yellow relies on direct definitions, green and blue mix cultural knowledge with secondary meanings, and purple favors wordplay—matching the exact order of our NYT Connections hints.",
  },
  {
    question: "Why do NYT Connections hints sometimes point away from my first guess?",
    answer:
      "The puzzle editor intentionally plants overlapping decoys—such as four words that look like movie titles or colors—that actually split across separate categories. Checking an NYT Connections hint today helps break that anchoring bias before you lose a streak.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "ConnectionsHintToday",
  });
  const puzzle = (await getTodayPuzzle()) ?? (await getLatestPuzzle());
  const shortDate = puzzle
    ? dayjs(puzzle.date).format("MMM D")
    : "Today";
  const pageTitle = puzzle
    ? `Connections Hints Today (${shortDate}) – #${puzzle.id} Clues & Answers`
    : `NYT Connections Hints Today – Spoiler-Free Clues & Answers`;
  const pageDescription = puzzle
    ? `Spoiler-free NYT Connections hints today for Puzzle #${puzzle.id} (${dayjs(puzzle.date).format("MMMM D, YYYY")}). Reveal progressive clues by color, play the board, or check full answers.`
    : t("description");

  return constructMetadata({
    page: "ConnectionsHintToday",
    title: pageTitle,
    exactTitle: true,
    description: pageDescription,
    keywords: [
      "connections hint today",
      "nyt connections hint",
      "connections answers today",
      "connections puzzle today",
      "nyt connections answers",
      "connections help today",
    ],
    locale: locale as Locale,
    path: `/connections-hint-today`,
    canonicalUrl: `/connections-hint-today`,
  });
}

export default async function ConnectionsHintTodayPage({
  params,
}: {
  params: Params;
}) {
  await params;
  const puzzle = (await getTodayPuzzle()) ?? (await getLatestPuzzle());
  const yesterdayPuzzle = await getYesterdayPuzzle();
  const recentPuzzles = await getRecentPuzzles(7);

  if (!puzzle) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-heading text-3xl font-bold">No Puzzle Available</h1>
        <p className="mt-4 text-muted-foreground">
          Today&apos;s puzzle hasn&apos;t been loaded yet. Check back soon!
        </p>
      </div>
    );
  }

  const formattedDate = dayjs(puzzle.date).format("MMMM D, YYYY");
  const dayOfWeek = dayjs(puzzle.date).format("dddd");
  const currentMonthPath = `/connections-hint/${puzzle.date.slice(0, 4)}/${puzzle.date.slice(5, 7)}`;

  const guides = GUIDES.slice(0, 6);
  const difficulty = getPuzzleDifficultyTier(puzzle);
  const trap = reviewedTrap(puzzle);
  const allWords = [...puzzle.answers.flatMap((g) => g.members)].sort();
  const shareUrl = `${BASE_URL}/connections-hint-today`;

  const DIFFICULTY_STYLES: Record<string, string> = {
    Easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Hard: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "Today's Hints",
            url: `${BASE_URL}/connections-hint-today`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Title */}
      <header className="text-center mb-8">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground mb-2">
          <Calendar className="h-4 w-4" />
          <span>
            {dayOfWeek}, {formattedDate}
          </span>
          <span className="mx-1">&middot;</span>
          <span>Puzzle #{puzzle.id}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
            Updated {formattedDate}
          </span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          NYT Connections Hint Today &ndash; Clues &amp; Answers
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
          Use each spoiler-free NYT Connections hint today in order&mdash;start
          with light NYT Connections hints, test groups on the playable board,
          and save Connections answers today for final review.
        </p>
        <div className="mt-4 flex flex-col items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${DIFFICULTY_STYLES[difficulty.tier]}`}
          >
            <Target className="h-3.5 w-3.5" />
            Today&apos;s Difficulty: {difficulty.tier}
          </span>
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
            {difficulty.reason}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {yesterdayPuzzle ? (
            <Link
              href="/connections-hint-yesterday"
              className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
            >
              Review Yesterday
            </Link>
          ) : null}
          <Link
            href={`/connections-hint/${puzzle.date}`}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Puzzle #{puzzle.id} Full Analysis
          </Link>
          <Link
            href={currentMonthPath}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Browse {dayjs(puzzle.date).format("MMMM YYYY")}
          </Link>
          <Link
            href="/connections-patterns"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Study Patterns
          </Link>
        </div>
      </header>

      {/* Hints section */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 mb-8 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          <h2 className="font-heading text-xl font-bold text-foreground">
            Progressive NYT Connections Hint Today
          </h2>
        </div>
        <p className="mb-5 text-sm text-muted-foreground">
          Click any difficulty color below to unlock a spoiler-free Connections
          hint one step at a time. Try solving today&apos;s puzzle with as few
          NYT Connections hints as possible.
        </p>
        <HintCardList date={puzzle.date} groups={puzzle.answers} />
      </section>

      {/* Today's words preview + countdown */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 mb-8 shadow-sm">
        <div className="text-center">
          <h2 className="font-heading text-lg font-bold text-foreground">
            Today&apos;s 16 Connections Words
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Puzzle #{puzzle.id} &middot; {formattedDate}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {allWords.map((word) => (
            <span
              key={word}
              className="rounded-lg border border-blue-500/30 bg-blue-600/10 px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wide text-blue-700 dark:bg-blue-600/20 dark:text-blue-200"
            >
              {word}
            </span>
          ))}
        </div>
        <div className="mt-6 border-t border-border pt-5 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Next puzzle drops in
          </p>
          <CountdownTimer />
        </div>
      </section>

      {/* Playable Connections Game */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-8 mb-8 shadow-sm">
        <h2 className="text-center font-heading text-lg font-bold text-foreground mb-1">
          Play Today&apos;s Board with a Connections Hint
        </h2>
        <p className="text-center text-xs text-muted-foreground mb-5">
          Sort the 16 words into four groups. Scroll back up for a gentle Connections hint today whenever you need a nudge.
        </p>
        <ConnectionsGame groups={puzzle.answers} />
      </section>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Main content */}
        <div className="flex-1 space-y-6">
          {/* Full answers */}
          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm">
            <AnswerReveal puzzle={puzzle} />
          </section>

          {/* Server-rendered collapsible text summary (spoiler-free for players, readable for crawlers) */}
          <SpoilerSafeSummary
            puzzle={puzzle}
            heading={`Connections Answers Today – Puzzle #${puzzle.id} (${formattedDate})`}
            introText="Collapsed by default so you will not spoil the board. Expand below to read every Connections hint today along with all four category names and grouped answers."
            summaryText={`Expand Connections answers today for Puzzle #${puzzle.id}`}
          />

          {/* Share (no-spoiler) */}
          <ShareResult
            puzzleId={puzzle.id}
            dateLabel={formattedDate}
            difficulty={difficulty.tier}
            url={shareUrl}
          />
        </div>

        {/* Sidebar */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sticky top-24">
            <h3 className="font-heading text-sm font-bold text-foreground mb-3">
              Recent Connections Hint Pages
            </h3>
            <div className="space-y-1">
              {recentPuzzles
                .filter((p) => p.date !== puzzle.date)
                .slice(0, 8)
                .map((p) => (
                  <Link
                    key={p.date}
                    href={`/connections-hint/${p.date}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
                  >
                    <span className="font-medium text-foreground">
                      Connections Hint #{p.id}
                    </span>
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  </Link>
                ))}
            </div>
            <div className="mt-3 pt-3 border-t border-border">
              <Link
                href="/connections-hint"
                className="block text-center text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
              >
                View All Hint Pages {"->"}
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* SEO Content Sections */}

      {/* Today's Trap / Red Herrings */}
      {trap && (
        <section className="mt-12">
          <details className="group rounded-2xl border border-rose-200 bg-rose-50/40 p-5 dark:border-rose-900/40 dark:bg-rose-950/10">
            <summary className="flex cursor-pointer items-center justify-between gap-3 font-heading text-lg font-bold text-foreground [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-2">
                <span className="text-xl">&#9888;&#65039;</span>
                A tempting wrong group
                <span className="text-xs font-normal text-muted-foreground">
                  (tap to reveal &mdash; spoiler)
                </span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-rose-400 transition-transform group-open:rotate-90" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {trap}
            </p>
          </details>
        </section>
      )}

      {/* Strategy Tips */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Strategy Tips for Today&apos;s Connections Hint
        </h2>
        <p className="mt-2 text-muted-foreground">
          Combine these four solving habits with each NYT Connections hint today
          so you stay in control of the board without wasting mistakes on decoys.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {STRATEGY_TIPS.map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40"
            >
              <div className="flex items-center gap-2 mb-2">
                <tip.icon className="h-4 w-4 text-blue-500" />
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {tip.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Four Color Tiers Explained */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How NYT Connections Hints Map to the Four Difficulty Colors
        </h2>
        <p className="mt-2 text-muted-foreground">
          Every daily board contains four color-coded difficulty tiers. Knowing
          what each color typically hides helps you decide which Connections
          hint today to open first.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {COLOR_TIER_GUIDE.map((tier) => (
            <div
              key={tier.color}
              className={`rounded-xl border ${tier.border} bg-card p-5`}
            >
              <span
                className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-bold ${tier.badge}`}
              >
                {tier.color}
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {tier.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How Connections Works */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How NYT Connections Works &amp; Why Overlaps Happen
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            NYT Connections presents 16 words that must be sorted into four
            exact groups of four. Each set shares a specific theme, phrase
            pattern, or hidden relationship, progressing in difficulty from
            Yellow (easiest) through Green and Blue to Purple (trickiest).
          </p>
          <p>
            <strong className="font-semibold text-foreground">
              Four Mistakes &amp; &ldquo;One Away&rdquo; Rules:
            </strong>{" "}
            You are allowed up to four wrong guesses before the board ends and
            reveals the remaining groups. When three of your four chosen words
            belong together, the game flashes &ldquo;One away.&rdquo; At that
            point, checking a single NYT Connections hint today is far more
            effective than guessing blind and risking your win streak.
          </p>
          <p>
            <strong className="font-semibold text-foreground">
              Spotting Red Herrings:
            </strong>{" "}
            The biggest trap on almost every daily grid is a five-word overlap
            or a false four-word cluster (for instance, four words that look
            like brands or sports teams when one actually belongs to a purple
            wordplay group). Using structured NYT Connections hints lets you
            confirm which category is real before committing your guesses.
          </p>
        </div>
      </section>

      {/* Hint usage guide */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Use Your NYT Connections Hint Today Without Spoilers
        </h2>
        <p className="mt-2 text-muted-foreground">
          Work through the tools on this page in order so every NYT Connections
          hint today sharpens your pattern recognition instead of giving away
          the whole grid too early.
        </p>
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border-l-4 border-l-blue-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              1. Open one progressive Connections hint at a time
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Start with the Level 1 clue for a single color group. If the
              theme still feels fuzzy, reveal one example word before unlocking
              the full category name. Layered NYT Connections hints preserve the
              &ldquo;aha&rdquo; moment while keeping frustration low.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-amber-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              2. Save Connections answers today as a final check
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Once you finish the board—or decide to protect your last guess—use
              the Spoiler Warning reveal to inspect Connections answers today.
              Comparing your tentative groups against the official solution
              shows which decoy pulled you off course.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-emerald-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              3. Review past Connections hint pages to build pattern memory
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Long-term improvement comes from recognizing recurring puzzle
              structures across weeks of boards. Browse yesterday&apos;s edition
              or the monthly archive to see how fill-in-the-blank themes,
              homophones, and proper-noun clusters repeat in NYT Connections.
            </p>
          </div>
        </div>
      </section>

      {/* Guide Navigation */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Strategy Guides
        </h2>
        <p className="mt-2 text-muted-foreground">
          Go deeper if you want to study repeated trap types, board structure,
          and better guessing discipline.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <I18nLink
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              prefetch={false}
              className="group flex items-center gap-3 rounded-xl border border-blue-100 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-blue-900/40 dark:hover:border-blue-700/60"
            >
              <span className="text-xl">{guide.icon}</span>
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">
                  {guide.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {guide.readTime}
                </span>
              </div>
            </I18nLink>
          ))}
        </div>

        {/* Guides callout */}
        <div className="mt-6 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white sm:p-8">
          <h3 className="font-heading text-lg font-bold">
            Struggling with Today&apos;s Puzzle?
          </h3>
          <p className="mt-2 text-sm text-blue-100">
            If this board still feels noisy, switch from hints to review mode.
            The guides below focus on category habits, common traps, and how to
            clean up late-board guesses.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <I18nLink
              href="/connections-practice"
              prefetch={false}
              className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
            >
              Play Practice Mode
            </I18nLink>
            <I18nLink
              href="/guides/category-types"
              prefetch={false}
              className="rounded-lg border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-700"
            >
              Category Types Guide
            </I18nLink>
            <I18nLink
              href="/connections-printable"
              prefetch={false}
              className="rounded-lg border border-blue-200/80 px-5 py-2.5 text-sm font-semibold text-blue-50 transition-colors hover:bg-white/15"
            >
              Printable Puzzles
            </I18nLink>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground text-center">
          Frequently Asked Questions
        </h2>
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

      {/* About Today's Puzzle */}
      <section className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
          About Today&apos;s Connections Hint &amp; Daily Review
        </h2>
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Every daily NYT Connections grid tests the same core habit: scanning
            all 16 words calmly, proving one reliable category first, and
            resisting the urge to force uncertain sets too early. Although the
            vocabulary changes every midnight ET, the solving rhythm stays
            consistent from one puzzle to the next.
          </p>
          <p>
            What makes each edition tricky is intentional overlap. Several tiles
            on the grid often fit more than one plausible group, so the real
            challenge is not just spotting a link—it is proving that your set of
            four leaves three clean groups behind. That is where a timely NYT
            Connections hint today makes the difference between a stalled board
            and a clean four-for-four finish.
          </p>
          <p>
            We structure this NYT Connections hint today page in clear layers for
            every kind of player. Start by testing combinations on the built-in
            board, open progressive NYT Connections hints only for the tier
            giving you trouble, and keep Connections answers today tucked behind
            a spoiler shield until you are ready to review the full solution.
          </p>
          <p>
            After finishing Puzzle #{puzzle.id}, take thirty seconds to note
            what made the blue or purple group click—whether it was a hidden
            compound word, a homophone, or a pop culture reference. Pairing a
            daily Connections hint with quick post-game reflection and past
            archive practice is the fastest way to raise your win rate and spot
            tricky purple sets without hints tomorrow.
          </p>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}


