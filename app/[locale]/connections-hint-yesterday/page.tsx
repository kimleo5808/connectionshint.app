import { reviewedTrap } from "@/data/connections/editorial";
import { AnswerReveal } from "@/components/connections/AnswerReveal";
import ConnectionsGame from "@/components/connections/ConnectionsGame";
import { HintCardList } from "@/components/connections/HintCard";
import { PuzzleCardCompact } from "@/components/connections/PuzzleCard";
import { SpoilerSafeSummary } from "@/components/connections/SpoilerSafeSummary";
import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import {
  getLatestPuzzle,
  getRecentPuzzles,
  getYesterdayPuzzle,
} from "@/lib/connections-data";
import {
  formatPatternLabel,
  getPrimaryPuzzlePattern,
  getPuzzleDifficultyNote,
  getPuzzleDifficultyTier,
} from "@/lib/connections-insights";
import {
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import dayjs from "dayjs";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Gamepad2,
  History,
  Layers,
  Lightbulb,
  RefreshCw,
  Target,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = Promise<{ locale: string }>;

// Render at request time so this page always reflects the latest puzzles in KV
// rather than the build-time static JSON fallback, which lags behind the cron
// worker that writes new puzzles to KV.
export const dynamic = "force-dynamic";

function getMonthPath(date: string) {
  const [year, month] = date.split("-");
  return `/connections-hint/${year}/${month}`;
}

const CATCHUP_STEPS = [
  {
    step: "1. Play Yesterday's 16 Words First",
    body: "Before looking at Connections answers yesterday, take two minutes on the playable board above. Even finding one yellow or green group on your own gives every later clue much stronger context.",
  },
  {
    step: "2. Open One Progressive NYT Connections Hint Yesterday",
    body: "When two categories collide, tap a single difficulty color in the hint ladder. Start with Level 1 (broad clue or initials), move to Level 2 (one example word) only if needed, and hold Level 3 in reserve.",
  },
  {
    step: "3. Verify with Connections Answers Yesterday",
    body: "Once you complete the grid or run out of tries, reveal the full four-group breakdown. Check which single decoy pulled you into a \"One away\" trap so you recognize that structure next time.",
  },
  {
    step: "4. Compare Yesterday with Today's Edition",
    body: "Puzzle editors often rotate recurring themes—such as fill-in-the-blank phrases, homophones, and pop culture sets—across consecutive days. Pairing an NYT Connections hint yesterday with today's grid accelerates pattern memory.",
  },
];

const REVIEW_MISTAKES = [
  {
    title: "Falling for a Five-Word Decoy Set",
    description:
      "When five tiles fit one obvious theme, players often rush a guess and lose a life immediately. Checking a light NYT Connections hint yesterday shows which four words belong together and which fifth word belongs in blue or purple.",
    icon: AlertTriangle,
  },
  {
    title: "Tunnel Vision on First Definitions",
    description:
      "Familiar nouns frequently act as verbs, brand names, or proper nouns in harder groups. Reviewing Connections answers yesterday highlights how secondary meanings create the toughest late-board pivots.",
    icon: BookOpen,
  },
  {
    title: "Forgetting to Shuffle Mid-Solve",
    description:
      "Rows and columns create accidental visual pairings. Shuffling the board before opening another Connections hint yesterday breaks spatial bias and exposes hidden letter or phrase patterns.",
    icon: RefreshCw,
  },
  {
    title: "Treating Purple as Guesswork",
    description:
      "Purple groups usually follow clean rules—words before or after a blank, hidden smaller words, or sound-alikes. Studying NYT Connections hints across yesterday's board teaches you to spot structural clues deliberately.",
    icon: Layers,
  },
];

const YESTERDAY_FAQ_ITEMS = [
  {
    question: "Where can I find an NYT Connections hint yesterday after midnight?",
    answer:
      "As soon as the daily grid rolls over at 12:00 AM ET, this page switches automatically to the previous puzzle. You can play the board, unlock a spoiler-free NYT Connections hint yesterday by color, and inspect Connections answers yesterday in one place.",
  },
  {
    question: "Can I still play yesterday's NYT Connections puzzle if I missed it?",
    answer:
      "Yes. While the free official NYT Games page replaces yesterday's grid at midnight, our embedded playable board lets you replay yesterday's 16 words anytime with full shuffle, mistake tracking, and layered NYT Connections hints.",
  },
  {
    question: "How do I view Connections answers yesterday without spoiling the whole board?",
    answer:
      "Use the progressive Connections hint yesterday cards first—each color stays collapsed until clicked and reveals clues in three stages. The full Connections answers yesterday section stays tucked behind a Spoiler Warning button until you choose to reveal all four groups.",
  },
  {
    question: "Why does yesterday's puzzle date sometimes look one day behind my local clock?",
    answer:
      "NYT Connections resets based on Eastern Time (ET) rather than UTC. Depending on your time zone, the live puzzle and our NYT Connections hint yesterday page align with the official Eastern Time release calendar.",
  },
  {
    question: "What is the difference between this page and the full dated archive page?",
    answer:
      "This NYT Connections hint yesterday URL always points to the immediately preceding edition so you can bookmark it for daily catch-up. The dated archive link provides a permanent URL for that exact puzzle number and calendar date.",
  },
  {
    question: "How does reviewing an NYT Connections hint yesterday help my win streak?",
    answer:
      "Post-game review turns missed guesses into reusable pattern recognition. Seeing why a specific red herring worked on yesterday's board makes it far easier to spot similar traps before burning mistakes on today's puzzle.",
  },
  {
    question: "Do your NYT Connections hints cover all four difficulty colors?",
    answer:
      "Yes. Every Connections hint yesterday includes separate progressive clues for Yellow (straightforward), Green (moderate), Blue (tricky), and Purple (challenging), matching the official NYT difficulty order.",
  },
  {
    question: "Where can I find older Connections hint pages from earlier this week?",
    answer:
      "Use the More Recent Boards sidebar or the monthly archive link on this page to browse earlier puzzles by date, or jump to our Unlimited Practice archive to play over 1,200 past boards free.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const recentPuzzles = await getRecentPuzzles(2);
  const puzzle = (await getYesterdayPuzzle()) ?? recentPuzzles[1];

  if (!puzzle) {
    return constructMetadata({
      page: "Daily",
      title: "NYT Connections Hint Yesterday – NYT Connections Hints & Answers",
      description:
        "Catch up with a spoiler-free NYT Connections hint yesterday, play the previous board, and check Connections answers yesterday.",
      locale: locale as Locale,
      path: `/connections-hint-yesterday`,
      canonicalUrl: `/connections-hint-yesterday`,
    });
  }

  const formattedDate = dayjs(puzzle.date).format("MMMM D, YYYY");
  const shortDate = dayjs(puzzle.date).format("MMM D, YYYY");

  return constructMetadata({
    page: "Daily",
    title: `NYT Connections Hint Yesterday (#${puzzle.id} – ${shortDate}) – NYT Connections Hints`,
    exactTitle: true,
    description: `Catch up with a spoiler-free NYT Connections hint yesterday for Puzzle #${puzzle.id} (${formattedDate}). Play yesterday's board, unlock progressive NYT Connections hints, or check Connections answers yesterday.`,
    keywords: [
      "nyt connections hint yesterday",
      "connections hint yesterday",
      "connections answers yesterday",
      "nyt connections hints",
      `connections ${formattedDate}`,
      `connections puzzle #${puzzle.id}`,
    ],
    locale: locale as Locale,
    path: `/connections-hint-yesterday`,
    canonicalUrl: `/connections-hint-yesterday`,
  });
}

export default async function ConnectionsHintYesterdayPage({
  params,
}: {
  params: Params;
}) {
  await params;

  const recentPuzzles = await getRecentPuzzles(8);
  const puzzle = (await getYesterdayPuzzle()) ?? recentPuzzles[1];
  const latestPuzzle = await getLatestPuzzle();

  if (!puzzle) {
    notFound();
  }

  const formattedDate = dayjs(puzzle.date).format("MMMM D, YYYY");
  const dayOfWeek = dayjs(puzzle.date).format("dddd");
  const monthPath = getMonthPath(puzzle.date);
  const primaryPattern = formatPatternLabel(getPrimaryPuzzlePattern(puzzle));
  const difficulty = getPuzzleDifficultyTier(puzzle);
  const trap = reviewedTrap(puzzle);
  const relatedPuzzles = recentPuzzles
    .filter((item) => item.id !== puzzle.id && item.id !== latestPuzzle?.id)
    .slice(0, 6);

  const DIFFICULTY_STYLES: Record<string, string> = {
    Easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Hard: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  };

  const articleTitle = `NYT Connections Hint Yesterday (#${puzzle.id} – ${formattedDate}) & Answers`;
  const articleDescription = `Catch up on NYT Connections #${puzzle.id} (${formattedDate}) with a spoiler-free Connections hint yesterday, playable board, and complete Connections answers yesterday.`;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "NYT Connections Hint Yesterday",
            url: `${BASE_URL}/connections-hint-yesterday`,
          },
        ])}
      />
      <JsonLd
        data={articleSchema({
          title: articleTitle,
          description: articleDescription,
          url: `${BASE_URL}/connections-hint-yesterday`,
          datePublished: puzzle.date,
          dateModified: puzzle.date,
        })}
      />
      <JsonLd data={faqPageSchema(YESTERDAY_FAQ_ITEMS)} />

      <header className="mb-8 text-center">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>
            {dayOfWeek}, {formattedDate}
          </span>
          <span className="mx-1">&middot;</span>
          <span>Puzzle #{puzzle.id}</span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
              DIFFICULTY_STYLES[difficulty.tier] ?? DIFFICULTY_STYLES.Medium
            }`}
          >
            <Target className="h-3 w-3" />
            Difficulty: {difficulty.tier}
          </span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          NYT Connections Hint Yesterday &ndash; Clues &amp; Answers
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Missed the previous board? Replay yesterday&apos;s 16 words, unlock a
          spoiler-free NYT Connections hint yesterday by color, and check
          Connections answers yesterday only when you are ready.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-hint-today"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Open Today&apos;s Puzzle
          </Link>
          <Link
            href={`/connections-hint/${puzzle.date}`}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Puzzle #{puzzle.id} Full Analysis
          </Link>
          <Link
            href={monthPath}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Browse {dayjs(puzzle.date).format("MMMM YYYY")}
          </Link>
          <Link
            href="/connections-practice"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Play Unlimited Archive
          </Link>
        </div>
      </header>

      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <History className="mx-auto mb-3 h-8 w-8 text-blue-500" />
          <h2 className="font-heading text-sm font-bold text-foreground">
            Catch Up Anytime
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Replay yesterday&apos;s board even after the official midnight ET reset.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <Lightbulb className="mx-auto mb-3 h-8 w-8 text-amber-500" />
          <h2 className="font-heading text-sm font-bold text-foreground">
            Layered Connections Hint
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Open one NYT Connections hint yesterday at a time with zero accidental spoilers.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <ArrowRight className="mx-auto mb-3 h-8 w-8 text-emerald-500" />
          <h2 className="font-heading text-sm font-bold text-foreground">
            Daily Review Path
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Compare yesterday&apos;s categories with today&apos;s grid and monthly archive.
          </p>
        </div>
      </section>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="min-w-0 flex-1 space-y-6">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="mb-3 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              <h2 className="font-heading text-xl font-bold text-foreground">
                Progressive NYT Connections Hint Yesterday
              </h2>
            </div>
            <p className="mb-5 text-sm text-muted-foreground">
              Tap any difficulty color to unlock a spoiler-free Connections hint
              yesterday. Each card opens in three layers—a broad clue, one
              example word, and the category name—so you stay in control of how
              many NYT Connections hints you see.
            </p>
            <HintCardList date={puzzle.date} groups={puzzle.answers} />
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="mb-2 flex items-center justify-center gap-2">
              <Gamepad2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h2 className="font-heading text-lg font-bold text-foreground">
                Play Yesterday&apos;s Connections Board (#{puzzle.id})
              </h2>
            </div>
            <p className="mb-5 text-center text-xs text-muted-foreground">
              Missed Puzzle #{puzzle.id} on {formattedDate}? Group the 16 words
              below and scroll up for a Connections hint yesterday whenever you
              get stuck.
            </p>
            <ConnectionsGame groups={puzzle.answers} />
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <AnswerReveal puzzle={puzzle} />
          </section>

          <SpoilerSafeSummary
            puzzle={puzzle}
            heading={`Connections Answers Yesterday – Puzzle #${puzzle.id} (${formattedDate})`}
            introText="Collapsed by default to keep the board spoiler-free. Expand below when you want a compact breakdown of every Connections hint yesterday alongside all four category names and grouped words."
            summaryText={`Expand Connections answers yesterday for Puzzle #${puzzle.id}`}
          />

          {trap && (
            <section>
              <details className="group rounded-2xl border border-rose-200 bg-rose-50/40 p-5 dark:border-rose-900/40 dark:bg-rose-950/10">
                <summary className="flex cursor-pointer items-center justify-between gap-3 font-heading text-lg font-bold text-foreground [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-rose-500" />
                    Yesterday&apos;s Tempting Trap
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

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="font-heading text-xl font-bold text-foreground">
              What Made Yesterday&apos;s Puzzle Difficult
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {getPuzzleDifficultyNote(puzzle)}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {difficulty.reason} Checking an NYT Connections hint yesterday
              after your first pass helps pinpoint whether the bottleneck came
              from overlapping meanings or a structural purple category.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-muted/20 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Primary Pattern
                </p>
                <p className="mt-1 text-sm font-bold text-foreground">
                  {primaryPattern}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-muted/20 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Best Next Step
                </p>
                <p className="mt-1 text-sm text-foreground">
                  Compare yesterday&apos;s board with today&apos;s puzzle to see
                  whether similar red herrings appeared two days in a row.
                </p>
              </div>
            </div>
          </section>
        </div>

        <aside className="w-full shrink-0 lg:w-80">
          <div className="sticky top-24 space-y-6">
            <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <h2 className="font-heading text-sm font-bold text-foreground">
                Continue Studying
              </h2>
              <div className="mt-3 space-y-2">
                <Link
                  href="/connections-hint-today"
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
                >
                  <span className="font-medium text-foreground">
                    NYT Connections Hint Today
                  </span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                </Link>
                <Link
                  href={`/connections-hint/${puzzle.date}`}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
                >
                  <span className="font-medium text-foreground">
                    Connections Hint #{puzzle.id} Review
                  </span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                </Link>
                <Link
                  href={monthPath}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
                >
                  <span className="font-medium text-foreground">
                    {dayjs(puzzle.date).format("MMMM YYYY")} Archive
                  </span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                </Link>
                <Link
                  href="/connections-patterns"
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/20"
                >
                  <span className="font-medium text-foreground">
                    Recurring Pattern Library
                  </span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                </Link>
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <h2 className="font-heading text-sm font-bold text-foreground">
                More Recent Connections Hint Pages
              </h2>
              <div className="mt-3 space-y-1">
                {relatedPuzzles.map((item) => (
                  <PuzzleCardCompact key={item.date} puzzle={item} />
                ))}
              </div>
            </section>
          </div>
        </aside>
      </div>

      {/* Catch-up Workflow */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Catch Up with a Connections Hint Yesterday
        </h2>
        <p className="mt-2 text-muted-foreground">
          If you missed yesterday&apos;s edition, follow this four-step catch-up
          flow so you get the full solving experience before looking at
          Connections answers yesterday.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {CATCHUP_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-heading text-sm font-bold text-foreground">
                {item.step}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistakes on Yesterday's Board */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Common Traps Revealed by NYT Connections Hints Yesterday
        </h2>
        <p className="mt-2 text-muted-foreground">
          Replaying the previous day&apos;s puzzle is one of the best ways to
          diagnose your own solving blind spots. Watch for these four habits as
          you review yesterday&apos;s Connections hint cards.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {REVIEW_MISTAKES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40"
            >
              <div className="mb-2 flex items-center gap-2">
                <item.icon className="h-4 w-4 text-blue-500" />
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Review Guide */}
      <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="mb-4 font-heading text-2xl font-bold text-foreground">
          Why Reviewing an NYT Connections Hint Yesterday Sharpens Your Game
        </h2>
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Most players close the tab the second they finish or fail a daily
            board, which means the hardest lessons vanish by the next morning.
            Returning for an NYT Connections hint yesterday—even on a puzzle you
            already solved—lets you look at all four categories without time
            pressure and notice how the editor balanced literal themes against
            tricky wordplay.
          </p>
          <p>
            When you inspect Connections answers yesterday side by side with the
            progressive clues, pay close attention to the boundary between blue
            and purple. Blue categories typically test cultural references,
            slang, or specialized groups, whereas purple groups rely on hidden
            structure such as words preceding a shared term, homophones, or
            embedded substrings. Training your eye on yesterday&apos;s NYT
            Connections hints builds an internal checklist you can run on every
            future board.
          </p>
          <p>
            Catching up on yesterday&apos;s puzzle is also ideal for players who
            travel across time zones or miss a busy weekday before midnight ET.
            Because the free official page rotates automatically, having a
            dedicated Connections hint yesterday page with a playable 4×4 board,
            step-by-step clues, and a spoiler-shielded answer reveal keeps your
            daily puzzle habit unbroken.
          </p>
          <p>
            After reviewing Puzzle #{puzzle.id} ({formattedDate}), jump straight
            to{" "}
            <Link
              href="/connections-hint-today"
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
            >
              today&apos;s Connections hint
            </Link>{" "}
            or explore the{" "}
            <Link
              href={monthPath}
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
            >
              {dayjs(puzzle.date).format("MMMM YYYY")} archive
            </Link>{" "}
            to see how themes evolve across the entire month. Consistent two-day
            review—comparing yesterday&apos;s NYT Connections hints with
            today&apos;s grid—is the fastest way to cut down on &ldquo;One
            away&rdquo; mistakes.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mt-12">
        <h2 className="text-center font-heading text-2xl font-bold text-foreground">
          Frequently Asked Questions About NYT Connections Hint Yesterday
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Quick answers on replaying yesterday&apos;s puzzle, using progressive
          NYT Connections hints, and checking Connections answers yesterday.
        </p>
        <div className="mx-auto mt-6 max-w-3xl space-y-4">
          {YESTERDAY_FAQ_ITEMS.map((item) => (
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
