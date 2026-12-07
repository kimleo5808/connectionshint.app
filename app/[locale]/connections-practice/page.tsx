import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { getAllPuzzles, getPuzzleCount } from "@/lib/connections-data";
import {
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  BookOpen,
  Brain,
  Dices,
  Flame,
  Lightbulb,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import PracticeGame from "@/components/connections/PracticeGame";

type Params = Promise<{ locale: string }>;

const PRACTICE_BENEFITS = [
  {
    icon: Brain,
    title: "Train Pattern Recognition",
    description:
      "Consistent NYT Connections practice mode sessions build fast instinct for category structures, five-word red herrings, and how NYT editors layer overlap across groups.",
  },
  {
    icon: Target,
    title: "Reduce Guesswork",
    description:
      "When you play Connections unlimited across varied archives, you learn which literal set to clear first and when to hold back on an uncertain purple guess.",
  },
  {
    icon: Trophy,
    title: "Track Session Win Rate",
    description:
      "Every round in this Connections practice board updates your live session win rate, turning occasional lucky guesses into repeatable daily skill.",
  },
];

const STRATEGY_CARDS = [
  {
    title: "The Warm-Up Routine",
    items: [
      "Open NYT Connections practice mode with one Easy board to calibrate your scanning speed",
      "Switch to Medium in Connections practice to isolate overlapping decoys before submitting",
      "Finish with a Hard puzzle where fill-in-the-blank phrases or wordplay drive the purple row",
    ],
  },
  {
    title: "Focus on Weaknesses",
    items: [
      "Play Connections unlimited on Hard mode when purple wordplay or hidden words stall your streak",
      "If \"One away\" alerts trip you up, slow down during NYT Connections practice and test fifth-word decoys",
      "Use Easy mode in NYT Connections practice mode to build reliable yellow-and-green clearing speed",
    ],
  },
  {
    title: "Review After Every Game",
    items: [
      "Check which single tile pulled you off course before clicking New Board",
      "Open the progressive hints panel on the right to see how clues frame tricky Connections practice sets",
      "Click Full Review on tough boards to study category logic and recurring patterns",
    ],
  },
];

const DIFFICULTY_GUIDE = [
  {
    level: "Easy",
    color: "border-l-emerald-500",
    badge:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    description:
      "Easy boards in NYT Connections practice mode rely on direct semantic categories such as 'Types of Fish', 'Olympic Sports', or 'Shades of Blue'. Minimal wordplay and light overlap make this tier the ideal starting point when you play Connections unlimited to learn the rhythm: scan all 16 words, prove the cleanest group first, and clear down to four.",
  },
  {
    level: "Medium",
    color: "border-l-amber-500",
    badge:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    description:
      "Medium boards inside our Connections practice archive introduce structural patterns—named sets, idioms, or a 'words following ___' category—alongside believable overlaps. Two or three words appear to fit multiple groups, rewarding players who use NYT Connections practice to compare competing definitions before spending a mistake.",
  },
  {
    level: "Hard",
    color: "border-l-red-500",
    badge: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    description:
      "Hard puzzles in NYT Connections practice mode feature compound fill-in-the-blank phrases, homophones, hidden substrings, and abstract purple traps. Practicing this tier lets you play Connections unlimited against the toughest archive editions until shifting from meaning to word structure becomes second nature.",
  },
];

const FAQ_ITEMS = [
  {
    question: "How does this NYT Connections practice mode pick each board?",
    answer:
      "Our NYT Connections practice mode draws directly from the full archive of 1,200+ historical NYT Connections boards. Filtering by Easy, Medium, Hard, or Random deals a real playable 4×4 grid immediately—so you can play Connections unlimited without waiting for midnight ET.",
  },
  {
    question: "How does this NYT Connections practice mode differ from Connections Unlimited?",
    answer:
      "NYT Connections practice mode pairs every board with an always-open progressive hints panel so you can learn category logic step by step. If you want a full-screen endless streak mode with unplayed-only filtering and optional relaxed lives, try our dedicated Connections Unlimited page.",
  },
  {
    question: "Does NYT Connections practice mode include spoiler-free hints?",
    answer:
      "Yes. Next to the playable 4×4 board, our NYT Connections practice mode includes progressive color-coded hints and a collapsible answer toggle so you can get a gentle nudge mid-game without leaving the page.",
  },
  {
    question: "Does Connections practice track my session win rate?",
    answer:
      "Yes. The live scoreboard above the NYT Connections practice board counts completed games, wins, and win percentage throughout your browser session so you can measure progress across Easy, Medium, and Hard pools.",
  },
  {
    question: "Can I skip a board or switch difficulty mid-session?",
    answer:
      "Click New Board or any difficulty button (Random, Easy, Medium, Hard) above the grid to deal a fresh puzzle instantly. That makes Connections practice flexible for both quick two-minute warm-ups and deep purple-group training.",
  },
  {
    question: "How is difficulty classified in NYT Connections practice mode?",
    answer:
      "Each puzzle's four category labels are scored for structural complexity. Boards with fill-in-the-blank phrases, wordplay indicators, or abstract purple categories are placed in Hard, while direct thematic boards land in Easy.",
  },
  {
    question: "What is the best daily routine for NYT Connections practice?",
    answer:
      "Start with one or two Easy warm-up boards in NYT Connections practice mode, move to Medium until you clear grids with one or zero mistakes, and finish with Hard boards to strengthen purple-group pattern recognition.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const count = await getPuzzleCount();

  return constructMetadata({
    page: "Practice",
    title: `NYT Connections Practice Mode – Train by Difficulty (${count}+ Boards)`,
    exactTitle: true,
    description: `Start free NYT Connections practice mode across ${count}+ archived boards. Filter Easy, Medium, or Hard in Connections practice with built-in progressive hints.`,
    keywords: [
      "NYT Connections practice mode",
      "NYT Connections practice",
      "connections practice",
      "practice connections game",
      "connections difficulty practice",
      "play connections online",
    ],
    locale: locale as Locale,
    path: `/connections-practice`,
    canonicalUrl: `/connections-practice`,
  });
}

export default async function ConnectionsPracticePage({
  params,
}: {
  params: Params;
}) {
  await params;
  const allPuzzles = await getAllPuzzles();
  const totalCount = allPuzzles.length;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "NYT Connections Practice Mode",
            url: `${BASE_URL}/connections-practice`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Compact Header so the playable 4x4 game board sits immediately above the fold */}
      <header className="mb-5 text-center">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1">
            <Dices className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            <span>NYT Connections Practice Mode</span>
            <span className="mx-0.5">&middot;</span>
            <span>{totalCount.toLocaleString()} Playable Boards</span>
          </span>
        </div>
        <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-[2rem] lg:leading-tight lg:whitespace-nowrap">
          NYT Connections Practice Mode
        </h1>
        <p className="mx-auto mt-2 max-w-3xl text-xs text-muted-foreground sm:text-sm">
          Train across {totalCount.toLocaleString()}+ archived NYT Connections boards—switch Easy, Medium, Hard, or Random anytime with built-in spoiler-free hints.
        </p>
      </header>

      {/* Immediate Above-the-Fold Playable Practice Game + Progressive Hints */}
      <section className="mb-8" aria-label="Playable Connections practice board">
        <PracticeGame puzzles={allPuzzles} />
      </section>

      {/* Variant & Study Quick Links (preserved below the board so the game stays above the fold) */}
      <nav
        aria-label="More practice modes and variants"
        className="mb-10 rounded-2xl border border-border bg-card p-4 shadow-sm"
      >
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          More Connections Practice Variants &amp; Study Tools
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-unlimited"
            className="rounded-full border border-blue-300 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300 sm:text-sm"
          >
            Play Connections Unlimited
          </Link>
          <Link
            href="/timed-connections"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-blue-400 sm:text-sm"
          >
            Play Timed Connections
          </Link>
          <Link
            href="/mini-connections"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-blue-400 sm:text-sm"
          >
            Play Mini Connections
          </Link>
          <Link
            href="/emoji-connections"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-blue-400 sm:text-sm"
          >
            Play Emoji Connections
          </Link>
          <Link
            href="/connections-practice/purple-groups"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-blue-400 sm:text-sm"
          >
            Practice Purple Groups
          </Link>
          <Link
            href="/connections-reverse-rainbow"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-blue-400 sm:text-sm"
          >
            Try a Reverse Rainbow
          </Link>
          <Link
            href="/connections-hint-today"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400 sm:text-sm"
          >
            Today&apos;s Puzzle
          </Link>
          <Link
            href="/connections-hint"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400 sm:text-sm"
          >
            Browse Archive
          </Link>
          <Link
            href="/connections-difficulty"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400 sm:text-sm"
          >
            Difficulty Guide
          </Link>
          <Link
            href="/connections-patterns"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400 sm:text-sm"
          >
            Study Patterns
          </Link>
        </div>
      </nav>

      {/* ── SEO Content Sections ── */}

      {/* Why Practice */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Why NYT Connections Practice Mode Makes You a Stronger Solver
        </h2>
        <p className="mt-3 text-muted-foreground">
          Playing a single daily grid gives you routine, while structured NYT
          Connections practice builds lasting skill. Here is why using this
          Connections practice tool to play Connections unlimited reshapes how
          you read every 4×4 grid.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {PRACTICE_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40"
            >
              <benefit.icon className="h-6 w-6 text-blue-500 mb-3" />
              <h3 className="font-heading text-sm font-bold text-foreground">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Difficulty Guide */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Difficulty Levels Inside NYT Connections Practice Mode
        </h2>
        <p className="mt-2 text-muted-foreground">
          Not all archive grids test the same skills. Our NYT Connections
          practice mode groups every board into three tiers so you can play
          Connections unlimited at the exact challenge level you want.
        </p>
        <div className="mt-6 space-y-4">
          {DIFFICULTY_GUIDE.map((item) => (
            <div
              key={item.level}
              className={`rounded-xl border-l-4 ${item.color} border border-border bg-card p-5`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${item.badge}`}
                >
                  {item.level}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Practice Strategy */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Get the Most Out of Connections Practice
        </h2>
        <p className="mt-2 text-muted-foreground">
          Casual rounds are fun, yet deliberate NYT Connections practice
          produces far quicker win-rate gains. Follow these three routines when
          you play Connections unlimited.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {STRATEGY_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-heading text-base font-bold text-foreground mb-3">
                {card.title}
              </h3>
              <ul className="space-y-2.5">
                {card.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Practice vs Daily Play */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          NYT Connections Practice Mode vs. Daily Puzzle
        </h2>
        <div className="mt-4 rounded-xl border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-3 bg-muted/30 p-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <span>Feature</span>
            <span className="text-center">Connections Practice</span>
            <span className="text-center">Daily Puzzle</span>
          </div>
          {[
            ["Puzzle selection", "Filter Easy, Medium, Hard, or Random", "One live board per day"],
            ["Time pressure", "None — play Connections unlimited at your pace", "New board at midnight ET"],
            ["Attempts", "Unlimited boards & instant new deals", "One official shot per day"],
            ["Best for", "Building pattern recognition", "Testing your daily streak"],
            ["Hints available", "Built-in spoiler-free practice hints", "Daily progressive hints"],
          ].map(([feature, practice, daily]) => (
            <div
              key={feature}
              className="grid grid-cols-3 border-t border-border p-3 text-sm"
            >
              <span className="font-medium text-foreground">{feature}</span>
              <span className="text-center text-muted-foreground">
                {practice}
              </span>
              <span className="text-center text-muted-foreground">
                {daily}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistakes in Practice */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Common Connections Practice Mistakes to Avoid
        </h2>
        <p className="mt-2 text-muted-foreground">
          Even when you play Connections unlimited, certain habits slow down
          real improvement. Avoid these four traps during NYT Connections
          practice.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-red-100 bg-card p-5 dark:border-red-900/30">
            <h3 className="font-heading text-sm font-bold text-red-600 dark:text-red-400 mb-2">
              Rushing Through Practice Boards
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Accuracy beats speed in NYT Connections practice mode. Clicking
              tentative sets without reading all 16 words trains impulsive
              guessing. Scan the full grid and prove your first group cleanly
              before submitting.
            </p>
          </div>
          <div className="rounded-xl border border-red-100 bg-card p-5 dark:border-red-900/30">
            <h3 className="font-heading text-sm font-bold text-red-600 dark:text-red-400 mb-2">
              Staying Only on Easy Mode
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Easy rounds build early confidence in Connections practice, yet
              they rarely feature five-word red herrings. Once you solve Easy
              boards cleanly, switch to Medium and Hard to grow.
            </p>
          </div>
          <div className="rounded-xl border border-red-100 bg-card p-5 dark:border-red-900/30">
            <h3 className="font-heading text-sm font-bold text-red-600 dark:text-red-400 mb-2">
              Skipping the Post-Game Check
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Dealing a new board immediately skips the best learning step of
              NYT Connections practice. Spend twenty seconds inspecting any
              missed group to see which decoy fooled you.
            </p>
          </div>
          <div className="rounded-xl border border-red-100 bg-card p-5 dark:border-red-900/30">
            <h3 className="font-heading text-sm font-bold text-red-600 dark:text-red-400 mb-2">
              Ignoring the Purple Group
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Clearing yellow, green, and blue often leaves purple by
              elimination—so solvers skip reading why those four words connect.
              Inspect every purple title during Connections practice to sharpen
              your wordplay radar.
            </p>
          </div>
        </div>
      </section>

      {/* From Practice to Mastery */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Four Stages of NYT Connections Practice Mastery
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Use this four-step progression inside NYT Connections practice mode to
          move smoothly from beginner solves to confident hard-board streaks.
        </p>
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border-l-4 border-l-emerald-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Stage 1: Learn the Rhythm (Easy Mode)
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              New solvers should begin Connections practice here. Focus on the
              core loop—scan, verify, submit, eliminate—until locking in yellow
              and green feels effortless.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-amber-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Stage 2: Handle Overlap (Medium Mode)
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Intermediate players stall when single tiles fit multiple groups.
              Medium boards in NYT Connections practice mode train you to spot
              five-word traps and pick the cleanest quartet.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-red-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Stage 3: Decode Wordplay (Hard Mode)
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Hard boards teach you when to abandon literal definitions and
              search for compound blanks, homophones, or hidden words. Running
              Hard NYT Connections practice prepares you for the toughest daily
              editions.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-blue-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Stage 4: Stay Sharp (Random Unlimited Mode)
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Once all three tiers feel comfortable, play Connections unlimited
              in Random mode to mirror real daily uncertainty and keep your
              reading speed sharp.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mt-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white sm:p-8">
        <h2 className="font-heading text-lg font-bold">
          Ready to Take Your Connections Practice Into Today&apos;s Board?
        </h2>
        <p className="mt-2 text-sm text-blue-100">
          Warm up in NYT Connections practice mode, then test your streak on
          today&apos;s live puzzle with spoiler-free clues ready if you need
          them.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/connections-hint-today"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Play Today&apos;s Puzzle
          </Link>
          <Link
            href="/guides/beginner-guide"
            className="rounded-lg border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-700"
          >
            Read the Beginner Guide
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground text-center">
          NYT Connections Practice Mode FAQ
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Quick answers on how to play Connections unlimited, filter difficulty
          tiers, and use built-in Connections practice hints.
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

      {/* Related Pages */}
      <section className="mt-10 border-t border-border pt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Continue Learning
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/connections-maker",
              title: "Connections Puzzle Maker",
              desc: "Write a board for a friend",
              icon: Sparkles,
            },
            {
              href: "/connections-difficulty",
              title: "Difficulty Guide",
              desc: "See what makes puzzles hard",
              icon: Flame,
            },
            {
              href: "/connections-patterns",
              title: "Pattern Library",
              desc: "Study recurring category types",
              icon: Sparkles,
            },
            {
              href: "/guides/advanced-techniques",
              title: "Advanced Techniques",
              desc: "Expert-level strategies",
              icon: Lightbulb,
            },
            {
              href: "/connections-hint",
              title: "Full Archive",
              desc: "Browse every past puzzle",
              icon: BookOpen,
            },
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
                <span className="text-xs text-muted-foreground">
                  {link.desc}
                </span>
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
