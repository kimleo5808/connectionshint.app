import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import {
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Clock,
  Flame,
  Gamepad2,
  Grid3X3,
  Lightbulb,
  Sparkles,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const COMPARISON_TABLE = [
  { feature: "Format", connections: "16 words → 4 groups of 4", wordle: "Guess a 5-letter word in 6 tries" },
  { feature: "Skill Type", connections: "Pattern recognition & categorization", wordle: "Vocabulary & letter deduction" },
  { feature: "Time to Play", connections: "5–15 minutes", wordle: "2–5 minutes" },
  { feature: "Difficulty Range", connections: "Varies widely (easy → extremely hard)", wordle: "Consistent (moderate)" },
  { feature: "Mistakes Allowed", connections: "4 wrong guesses", wordle: "6 attempts" },
  { feature: "Hardest Element", connections: "Purple group misdirection", wordle: "Uncommon letter combinations" },
  { feature: "Strategy Depth", connections: "High (elimination, overlap, structural)", wordle: "Moderate (letter frequency, positioning)" },
  { feature: "Social Sharing", connections: "Color grid showing solve order", wordle: "Colored square grid" },
  { feature: "Available Since", connections: "June 2023", wordle: "October 2021 (NYT: Feb 2022)" },
  { feature: "Daily Reset", connections: "Midnight ET", wordle: "Midnight ET" },
];

const FAQ_ITEMS = [
  {
    question: "Which game is harder in Connections vs Wordle?",
    answer:
      "In a head-to-head Connections vs Wordle matchup, Connections has a much wider difficulty swing. On straightforward boards both games feel approachable, but hard Connections editions spike sharply thanks to purple-group wordplay, fill-in-the-blank phrases, and five-word overlaps—whereas Wordle stays more consistent day to day.",
  },
  {
    question: "Should I play Connections or Wordle first each morning?",
    answer:
      "When deciding order in Connections vs Wordle, many daily players warm up with Wordle in two or three minutes before tackling Connections with their vocabulary already active. Others open Connections first while their lateral thinking is sharpest.",
  },
  {
    question: "Do NYT Connections vs Wordle test the same brain skills?",
    answer:
      "Comparing NYT Connections vs Wordle reveals two distinct cognitive workouts. Wordle emphasizes systematic letter-position deduction and elimination, while Connections rewards categorization, double meanings, cultural references, and wordplay.",
  },
  {
    question: "Can playing Wordle help me improve at Connections?",
    answer:
      "Yes. Regular Wordle play sharpens spelling awareness, uncommon letter patterns, and broad vocabulary—skills that carry over directly when Connections hides anagrams, silent letters, or homophones inside purple groups.",
  },
  {
    question: "Which is faster to finish: Connections vs Wordle?",
    answer:
      "Wordle is usually quicker in Connections vs Wordle comparisons, averaging 2 to 5 minutes per board. Connections commonly takes 5 to 15 minutes because reading all 16 words and resolving overlapping red herrings rewards slower deliberation.",
  },
  {
    question: "How do streaks and Bots differ in NYT Connections vs Wordle?",
    answer:
      "WordleBot grades guesses on skill and luck across six attempts and tracks Hard Mode streaks. Connections Bot grades solve accuracy out of 99, tracks daily win streaks, and rewards Reverse Rainbows (solving purple through yellow in descending order).",
  },
  {
    question: "Are both NYT Connections and Wordle free to play daily?",
    answer:
      "Yes. Both daily editions in the NYT Connections vs Wordle lineup remain free to play each day on web and mobile, while archive access requires a Games subscription—or you can practice unlimited past boards right here on ConnectionsHint.",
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
    page: "Comparison",
    title: "NYT Connections vs Wordle – Full Comparison & Guide",
    exactTitle: true,
    description:
      "Compare NYT Connections vs Wordle side by side: difficulty, rules, strategy depth, time investment, and daily routines. See how Connections vs Wordle compare.",
    keywords: [
      "connections vs wordle",
      "nyt connections vs wordle",
      "nyt connections or wordle",
      "connections wordle comparison",
      "connections vs wordle difficulty",
      "nyt word games compared",
    ],
    locale: locale as Locale,
    path: `/connections-vs-wordle`,
    canonicalUrl: `/connections-vs-wordle`,
  });
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default async function ConnectionsVsWordlePage({
  params,
}: {
  params: Params;
}) {
  await params;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "NYT Connections vs Wordle",
            url: `${BASE_URL}/connections-vs-wordle`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Header */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
          <Gamepad2 className="h-4 w-4" />
          <span>NYT Word Game Comparison</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          NYT Connections vs Wordle
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Two iconic daily word puzzles from The New York Times, two very
          different mental workouts. Compare Connections vs Wordle on rules,
          difficulty, strategy depth, and streaks.
        </p>
      </header>

      {/* Side-by-Side Hero Cards */}
      <section className="grid gap-4 sm:grid-cols-2 mb-8">
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-6 dark:border-blue-900/40 dark:from-blue-950/20 dark:to-transparent">
          <div className="flex items-center gap-2 mb-3">
            <Grid3X3 className="h-6 w-6 text-blue-600" />
            <h2 className="font-heading text-xl font-bold text-blue-700 dark:text-blue-400">
              Connections
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Sort 16 words into four groups of four. Each group shares a hidden
            connection. Difficulty ranges from straightforward categories to
            abstract wordplay. Four mistakes allowed.
          </p>
          <Link
            href="/connections-hint-today"
            className="mt-4 inline-block rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Play Connections →
          </Link>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 dark:border-emerald-900/40 dark:from-emerald-950/20 dark:to-transparent">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="h-6 w-6 text-emerald-600" />
            <h2 className="font-heading text-xl font-bold text-emerald-700 dark:text-emerald-400">
              Wordle
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Guess a five-letter word in six attempts. Each guess shows which
            letters are correct (green), present but misplaced (yellow), or
            absent (gray). One word per day.
          </p>
          <Link
            href="/5-letters"
            className="mt-4 inline-block rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Play Wordle →
          </Link>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm mb-8">
        <h2 className="font-heading text-xl font-bold text-foreground mb-4">
          Connections vs Wordle at a Glance
        </h2>
        <div className="overflow-x-auto">
          <div className="min-w-[500px]">
            <div className="grid grid-cols-3 bg-muted/30 p-3 rounded-t-lg text-xs font-bold uppercase tracking-wide text-muted-foreground">
              <span>Feature</span>
              <span className="text-center text-blue-600 dark:text-blue-400">
                Connections
              </span>
              <span className="text-center text-emerald-600 dark:text-emerald-400">
                Wordle
              </span>
            </div>
            {COMPARISON_TABLE.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-3 border-t border-border p-3 text-sm"
              >
                <span className="font-medium text-foreground">
                  {row.feature}
                </span>
                <span className="text-center text-muted-foreground">
                  {row.connections}
                </span>
                <span className="text-center text-muted-foreground">
                  {row.wordle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEO Content ── */}

      {/* Key Differences */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Key Differences in NYT Connections vs Wordle
        </h2>
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border-l-4 border-l-blue-500 border border-border bg-card p-5">
            <h3 className="font-heading text-base font-bold text-foreground mb-2">
              Skill Type: Categorization vs. Deduction
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The biggest divide in Connections vs Wordle is cognitive style.
              Connections is fundamentally a categorization and lateral-thinking
              puzzle where you separate overlapping meanings and deliberate red
              herrings. Wordle is a pure deduction puzzle where you eliminate
              letter positions turn by turn. Because NYT Connections vs Wordle
              tap different mental muscles, players who crush one often find the
              other surprisingly tricky.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-amber-500 border border-border bg-card p-5">
            <h3 className="font-heading text-base font-bold text-foreground mb-2">
              Time Investment in Connections vs Wordle
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Wordle fits into a 2–5 minute coffee break. Connections typically
              demands 5–15 minutes, and tough boards can stretch longer when you
              sketch overlapping groups or test tricky purple hypotheses. In a
              quick-break matchup of Connections vs Wordle, Wordle wins on
              speed while Connections wins on deeper reflection.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-purple-500 border border-border bg-card p-5">
            <h3 className="font-heading text-base font-bold text-foreground mb-2">
              Difficulty Curve and Variance
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              When players debate Connections vs Wordle difficulty, variance is
              the deciding factor. Wordle stays relatively steady—even rare
              consonant clusters follow the same six-guess rules. Connections
              swings dramatically from breezy synonym sets to abstract wordplay
              and fill-in-the-blank purple groups that can end a long streak in
              four quick errors.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-emerald-500 border border-border bg-card p-5">
            <h3 className="font-heading text-base font-bold text-foreground mb-2">
              Social Sharing and Post-Game Debate
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Both titles in NYT Connections vs Wordle popularized spoiler-free
              emoji grids. Wordle&apos;s squares show how efficiently you
              converged on one secret word, while Connections grids show solve
              order, one-away near misses, and Reverse Rainbows—often sparking
              livelier group-chat debates over clever or controversial links.
            </p>
          </div>
        </div>
      </section>

      {/* Round Walkthrough Comparison */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How a Round Plays Out: Connections vs Wordle Turn by Turn
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Comparing Connections vs Wordle turn by turn explains why each game
            creates its own tension. In Wordle, your first move is a strategic
            information probe—opening with common vowels and consonants like
            CRANE or SLATE to light up yellow and green clues immediately. Every
            guess narrows the remaining word pool cleanly and explicitly.
          </p>
          <p>
            In Connections, your first move carries much higher risk because you
            only get four mistakes total. Rather than probing blindly, strong
            solvers scan all 16 words first, map out at least two complete
            groups mentally, and resolve five-word overlaps before submitting.
            While Wordle rewards progressive narrowing, Connections rewards
            upfront holistic planning across the entire grid.
          </p>
          <p>
            Feedback also works differently in NYT Connections vs Wordle. Wordle
            tells you the exact status of every single letter on every turn.
            Connections gives minimal feedback—either a clean solve, a plain
            miss, or the infamous{" "}
            <Link href="/guides/connections-one-away" className="text-blue-600 hover:underline dark:text-blue-400">
              One Away banner
            </Link>{" "}
            that confirms three matches without naming the outsider.
          </p>
        </div>
      </section>

      {/* Streaks & Bots */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Streaks, Stats, and Bots in Connections vs Wordle
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Competitive players love tracking long-term records in both
            Connections vs Wordle. Wordle players chase 100% win rates, low
            guess averages, and Hard Mode streaks where every revealed clue must
            be reused. Connections players track win streaks in tools like our{" "}
            <Link href="/connections-streak" className="text-blue-600 hover:underline dark:text-blue-400">
              Connections streak tracker
            </Link>
            , chase zero-mistake perfect boards, and attempt{" "}
            <Link href="/connections-reverse-rainbow" className="text-blue-600 hover:underline dark:text-blue-400">
              Reverse Rainbows
            </Link>{" "}
            by submitting purple, blue, green, and yellow in reverse order.
          </p>
          <p>
            Both games also pair with official companion bots that benchmark
            your solve against global averages. If you enjoy dissecting emoji
            grids after comparing NYT Connections vs Wordle with friends, paste
            your daily grid into our{" "}
            <Link href="/connections-results" className="text-blue-600 hover:underline dark:text-blue-400">
              Connections results analyzer
            </Link>{" "}
            to inspect solve order and near misses without spoilers.
          </p>
        </div>
      </section>

      {/* Which Game Should You Play */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Connections vs Wordle: Which Game Fits You Best?
        </h2>
        <p className="mt-2 text-muted-foreground">
          Choosing between Connections vs Wordle depends on the kind of daily
          challenge you enjoy most.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <Brain className="h-6 w-6 text-blue-500 mb-3" />
            <h3 className="font-heading text-base font-bold text-foreground mb-2">
              Play Connections If...
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                <span>You enjoy lateral thinking and pattern recognition</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                <span>You like puzzles with variable difficulty</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                <span>You want a deeper, longer daily challenge</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                <span>You enjoy debating answers with friends</span>
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-card p-5 dark:border-emerald-900/40">
            <Zap className="h-6 w-6 text-emerald-500 mb-3" />
            <h3 className="font-heading text-base font-bold text-foreground mb-2">
              Play Wordle If...
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>You love words and vocabulary building</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>You prefer quick, predictable daily puzzles</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>You enjoy systematic elimination logic</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>You only have a few minutes per day</span>
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-purple-100 bg-card p-5 dark:border-purple-900/40">
            <Trophy className="h-6 w-6 text-purple-500 mb-3" />
            <h3 className="font-heading text-base font-bold text-foreground mb-2">
              Play Both If...
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                <span>You want the full NYT games experience</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                <span>You like training different word skills daily</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                <span>You enjoy competing with friends on both</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                <span>You can dedicate 10-20 minutes to puzzles daily</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tips for Both */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Tips for Excelling at NYT Connections vs Wordle
        </h2>
        <p className="mt-2 text-muted-foreground">
          Even though Connections vs Wordle test distinct skills, these four
          habits raise your win rate in both games.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Expand Your Vocabulary Actively
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Read widely and pay attention to words with multiple meanings.
              In Wordle, a larger vocabulary unlocks sharper candidate words. In
              Connections, it helps you catch double-meaning traps faster.
            </p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Think Before You Submit
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              In Wordle, every guess should eliminate high-value letters. In
              Connections, your first group should be airtight. In both halves
              of NYT Connections vs Wordle, pausing for ten seconds prevents
              avoidable mistakes.
            </p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Use Elimination Strategically
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Wordle makes elimination explicit with gray tiles, while
              Connections uses implicit elimination every time four words leave
              the board. Tracking what cannot fit is key in both Connections vs
              Wordle.
            </p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Review Your Daily Results
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              After finishing each puzzle, take 30 seconds to inspect what
              tripped you up—whether an awkward Wordle letter pattern or a
              tricky Connections purple category. Small daily takeaways compound
              rapidly.
            </p>
          </div>
        </div>
      </section>

      {/* Recommended Daily Routine */}
      <section className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
          The Ideal Daily Connections vs Wordle Routine
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Playing both NYT Connections vs Wordle every morning works best in
          this three-step order.
        </p>
        <div className="space-y-4">
          {[
            { step: "1", title: "Wordle (2–3 min)", desc: "Quick warm-up. Gets your word brain active without heavy cognitive load." },
            { step: "2", title: "Connections (5–15 min)", desc: "Main challenge. Play while your mind is fresh and primed from Wordle." },
            { step: "3", title: "Review (2 min)", desc: "Check what you missed in both games and log your daily Connections streak." },
          ].map((item) => (
            <div key={item.step} className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                {item.step}
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
          Want a head start on the Wordle half of your Connections vs Wordle
          routine? Our sister site{" "}
          <a
            href="https://wordlehint.info/"
            target="_blank"
            rel="noopener"
            className="font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            WordleHint
          </a>{" "}
          publishes daily Wordle hints and answers to help you keep the streak
          alive.
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground text-center">
          NYT Connections vs Wordle FAQ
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

      {/* CTA */}
      <section className="mt-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white sm:p-8">
        <h2 className="font-heading text-lg font-bold">
          Ready to Play?
        </h2>
        <p className="mt-2 text-sm text-blue-100">
          Jump into today&apos;s puzzle or practice with historical boards.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/connections-hint-today"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Play Connections
          </Link>
          <Link
            href="/wordle-unlimited"
            className="rounded-lg border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-700"
          >
            Play Wordle Unlimited
          </Link>
        </div>
      </section>

      {/* Related */}
      <section className="mt-10 border-t border-border pt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Explore More
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/connections-unlimited", title: "Connections Unlimited", desc: "Endless archived boards", icon: Sparkles },
            { href: "/wordle-unlimited", title: "Wordle Unlimited Free", desc: "4–11 letter endless mode", icon: Zap },
            { href: "/connections-stats", title: "Puzzle Stats", desc: "Data & trends", icon: Target },
            { href: "/guides/beginner-guide", title: "Beginner Guide", desc: "Learn the basics", icon: BookOpen },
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
