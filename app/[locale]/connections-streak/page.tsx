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
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import StreakTracker from "@/components/connections/StreakTracker";

type Params = Promise<{ locale: string }>;

/* ------------------------------------------------------------------ */
/*  Static data                                                        */
/* ------------------------------------------------------------------ */

const STREAK_TIPS = [
  {
    icon: Clock,
    title: "Play at the Same Time Every Day",
    description:
      "Building a habit around a consistent time — morning coffee, lunch break, or evening wind-down — keeps your daily chain alive. A winning run breaks far more often from forgotten days than from tough purple groups.",
  },
  {
    icon: Target,
    title: "Use Hints Before Wasting Guesses",
    description:
      "There is no shame in checking progressive clues when two mistakes remain. A win with hints still protects your Connections streak, and careful deduction beats blind guessing every single time.",
  },
  {
    icon: Lightbulb,
    title: "Review Every Loss Immediately",
    description:
      "After a loss interrupts your daily run, spend 30 seconds studying the categories you missed. Spotting why a red herring fooled you prevents repeating the exact same error tomorrow.",
  },
  {
    icon: Zap,
    title: "Start with Your Strongest Group",
    description:
      "Scan all 16 tiles before submitting anything. Locking in your highest-confidence quartet shrinks the grid to 12 words and safeguards your daily record from early one-away slips.",
  },
];

const STREAK_TRAPS = [
  {
    title: "The Five-Word Overlap Trap",
    description:
      "Many boards plant five valid tiles for one theme—such as five fruits or five sports terms. Submitting four too early can burn two lives and threaten your win record. Always find where the fifth tile belongs before pressing Submit.",
  },
  {
    title: "Rushing the Yellow Category",
    description:
      "Long-streak players often lose focus on seemingly easy yellow words. Confirm that all four words share the exact same part of speech and level of specificity rather than a loose story.",
  },
  {
    title: "Midnight Time-Zone Cutoffs",
    description:
      "Official puzzles roll over at midnight local time. Logging each finished board inside our Connections streak tracker right after you win prevents accidentally skipping a calendar day when traveling or playing late.",
  },
  {
    title: "Guessing on Tilt After One Away",
    description:
      "Seeing One Away twice can push players into rapid trial-and-error swaps. Step away for two minutes, test an unrelated quartet first, or sketch the remaining eight words in our scratchpad to rescue your active chain.",
  },
];

const MILESTONE_LEVELS = [
  {
    days: 7,
    title: "One Week",
    description: "Seven consecutive wins prove your daily routine is sticking and your opening board scan is becoming automatic.",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  },
  {
    days: 30,
    title: "One Month",
    description:
      "A 30-day NYT Connections streak covers a full cycle of yellow, green, blue, and tricky purple wordplay twists. Your pattern recognition is noticeably sharper.",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  },
  {
    days: 100,
    title: "100-Day Century Club",
    description:
      "Reaching 100 straight wins puts you among dedicated daily solvers who spot fill-in-the-blank phrases, homophones, and five-word decoys on sight.",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  },
  {
    days: 365,
    title: "Full Year",
    description:
      "365 consecutive wins logged in your daily calendar represent elite consistency across every holiday theme, pop-culture reference, and purple trap of the year.",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  },
];

const FAQ_ITEMS = [
  {
    question: "Where is my Connections streak tracker data stored?",
    answer:
      "All daily records stay strictly inside your browser's localStorage and never leave your device. Your calendar remains completely private, though clearing site storage or switching browsers will start a blank log.",
  },
  {
    question: "How do I log a daily result on the calendar?",
    answer:
      "Click any calendar date in the Connections streak tracker above to cycle through Perfect (0 mistakes, green star), Win (1–3 mistakes, blue check), Loss (red X), or Clear. Click again anytime to adjust a day's status.",
  },
  {
    question: "What counts as a perfect game?",
    answer:
      "A perfect game means solving all four categories with zero mistakes—four clean submissions in a row. Our calendar logs perfect solves separately so you can watch both your overall win rate and flawless-board percentage climb.",
  },
  {
    question: "Does a loss reset my active streak to zero?",
    answer:
      "Yes. In both the official NYT Games app and our Connections streak tracker, only wins (perfect or regular) extend your active run. A loss or skipped calendar day resets your current chain while preserving your all-time longest run.",
  },
  {
    question: "Can I backfill past days into the calendar?",
    answer:
      "Yes. Use the month arrows on the calendar to jump to earlier months and click past dates to record your historical wins and losses accurately.",
  },
  {
    question: "Does this tracker sync with my NYT Games account?",
    answer:
      "No. This Connections streak tracker runs independently in your browser with no login required, making it ideal for players without a subscription, shared family devices, or anyone who wants an extra local backup of their daily history.",
  },
  {
    question: "How can I protect my NYT Connections streak on unusually hard boards?",
    answer:
      "Read all 16 words before guessing, separate five-word overlaps in our Board Scratchpad, and open a gentle category hint before risking your final mistake. Practicing purple groups regularly is the fastest way to safeguard a long winning run.",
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
    page: "Streak",
    title: "NYT Connections Streak Tracker – Free Daily Calendar",
    exactTitle: true,
    description:
      "Use our free NYT Connections streak tracker to log daily wins, perfect games, and losses. Monitor your Connections streak calendar and win rate privately in your browser.",
    keywords: [
      "connections streak",
      "connections streak tracker",
      "nyt connections streak",
      "connections win streak",
      "connections score tracker",
      "connections game history",
    ],
    locale: locale as Locale,
    path: `/connections-streak`,
    canonicalUrl: `/connections-streak`,
  });
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default async function ConnectionsStreakPage({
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
            name: "NYT Connections Streak Tracker",
            url: `${BASE_URL}/connections-streak`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Header */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
          <Flame className="h-4 w-4" />
          <span>NYT Connections Streak Calendar</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          NYT Connections Streak Tracker
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Log your daily solves in our free Connections streak tracker, monitor
          your active NYT Connections streak, and track perfect games privately
          in your browser.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-hint-today"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Play Today&apos;s Puzzle
          </Link>
          <Link
            href="/connections-practice"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Practice Mode
          </Link>
          <Link
            href="/connections-stats"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Puzzle Statistics
          </Link>
          <Link href="/connections-results" className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary hover:underline">
            Read a result grid
          </Link>
        </div>
      </header>

      {/* Tracker */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-8 mb-8 shadow-sm">
        <h2 className="text-center font-heading text-lg font-bold text-foreground mb-1">
          Your Daily Solve Record
        </h2>
        <p className="text-center text-xs text-muted-foreground mb-6">
          Click any date to log Perfect, Win, or Loss — your calendar stays in this browser
        </p>
        <StreakTracker />
      </section>

      {/* ── SEO Content ── */}

      {/* How the Tracker Works */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Use the NYT Connections Streak Tracker
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Our Connections streak tracker turns every daily board into a clear
            visual calendar. After finishing today&apos;s puzzle, tap the
            current date once for a Perfect solve (zero mistakes), twice for a
            regular Win (one to three mistakes), or three times for a Loss. Your
            current run, all-time best chain, total games played, and win
            percentage recalculate automatically.
          </p>
          <p>
            Because many solvers play across browsers, incognito windows, or
            without signing into a paid account, keeping a personal daily log
            guarantees you never lose sight of your progress. You can also arrow
            backward to previous months to backfill earlier results, compare
            monthly win rates, and measure how quickly your perfect-game share
            rises as you master new category patterns.
          </p>
        </div>
      </section>

      {/* Why Track */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Why Tracking Your Daily Record Matters
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Consistency separates a casual player who occasionally clears a
            board from a solver who wins almost every day. Watching an active
            NYT Connections streak grow on a calendar creates natural
            accountability—you pause before clicking a tempting red herring and
            double-check whether a fifth word belongs elsewhere.
          </p>
          <p>
            A visual calendar also highlights blind spots across weeks and
            months. Do losses cluster on weekends when puzzles feature trickier
            wordplay? Does your accuracy dip when you rush late at night?
            Reviewing your history beside our{" "}
            <Link href="/connections-difficulty" className="text-blue-600 hover:underline dark:text-blue-400">
              difficulty guide
            </Link>{" "}
            and{" "}
            <Link href="/connections-results" className="text-blue-600 hover:underline dark:text-blue-400">
              result grid analyzer
            </Link>{" "}
            shows whether you need sharper purple recognition or better endgame
            patience.
          </p>
          <p>
            Most importantly, visible momentum keeps daily word games rewarding.
            Seeing your win rate climb from 65% to 88%—or watching a 14-day run
            turn into a 50-day chain—proves that structured practice pays off.
          </p>
        </div>
      </section>

      {/* Tips to Maintain */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Tips to Protect Your NYT Connections Streak
        </h2>
        <p className="mt-2 text-muted-foreground">
          Building a long Connections streak combines daily routine with smart
          mistake management.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {STREAK_TIPS.map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40"
            >
              <tip.icon className="h-5 w-5 text-blue-500 mb-2" />
              <h3 className="font-heading text-sm font-bold text-foreground mb-2">
                {tip.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Streak Breakers */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Four Traps That Break a Connections Streak
        </h2>
        <p className="mt-2 text-muted-foreground">
          Even veteran solvers drop a long NYT Connections streak for the same
          avoidable reasons. Spot these warning signs early.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {STREAK_TRAPS.map((trap) => (
            <div
              key={trap.title}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-heading text-sm font-bold text-foreground mb-2">
                {trap.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {trap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What Top Players Do */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          What Long-Streak Players Do Differently
        </h2>
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border-l-4 border-l-emerald-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              They Scan All 16 Tiles Before Selecting
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Strong solvers read every tile before clicking anything. A calm
              20-second scan uncovers overlapping themes early and prevents the
              hasty opening guesses that derail an NYT Connections streak.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-blue-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              They Clear Safe Groups Before Tackling Purple
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Unless chasing a Reverse Rainbow, streak-focused players solve
              their cleanest categories first. Shrinking 16 tiles to 8 exposes
              fill-in-the-blank and hidden-word purple sets through elimination.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-amber-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              They Audit Every Broken Connections Streak
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Whenever a red X lands on the Connections streak tracker, top
              players note which category fooled them—homophone, brand reference,
              or five-word overlap—so the same trap never catches them twice.
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-l-purple-500 border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              They Use Scratchpads and Hints Strategically
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Sorting tricky words inside our{" "}
              <Link href="/connections-scratchpad" className="text-blue-600 hover:underline dark:text-blue-400">
                Connections scratchpad
              </Link>{" "}
              or opening a single nudge on{" "}
              <Link href="/connections-hint-today" className="text-blue-600 hover:underline dark:text-blue-400">
                today&apos;s hints
              </Link>{" "}
              helps turn a near-loss into a win that preserves your Connections
              streak.
            </p>
          </div>
        </div>
      </section>

      {/* Streak Milestones */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Connections Streak Milestones to Aim For
        </h2>
        <p className="mt-2 text-muted-foreground">
          Track these four benchmarks inside your Connections streak tracker as
          your daily solving skills mature.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {MILESTONE_LEVELS.map((milestone) => (
            <div
              key={milestone.days}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${milestone.badge}`}
                >
                  {milestone.days} days
                </span>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {milestone.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {milestone.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white sm:p-8">
        <h2 className="font-heading text-lg font-bold">
          Start Building Your NYT Connections Streak Today
        </h2>
        <p className="mt-2 text-sm text-blue-100">
          Solve today&apos;s puzzle, log your result in the Connections streak
          tracker above, and return tomorrow to keep your streak alive.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/connections-hint-today"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Play Today&apos;s Puzzle
          </Link>
          <Link
            href="/connections-practice"
            className="rounded-lg border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-700"
          >
            Practice First
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground text-center">
          Connections Streak Tracker FAQ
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

      {/* Related */}
      <section className="mt-10 border-t border-border pt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">
          More Tools
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/connections-practice", title: "Practice Mode", desc: "Play unlimited puzzles", icon: Sparkles },
            { href: "/connections-stats", title: "Puzzle Stats", desc: "Archive data & trends", icon: Target },
            { href: "/connections-categories", title: "Category Explorer", desc: "Browse by theme", icon: BookOpen },
            { href: "/connections-difficulty", title: "Difficulty Guide", desc: "What makes puzzles hard", icon: Flame },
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
