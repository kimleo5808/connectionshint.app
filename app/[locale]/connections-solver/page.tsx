import { editionDate } from "@/lib/puzzle-archive.mjs";
import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { getAllPuzzles } from "@/lib/connections-data";
import {
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  Brain,
  Flame,
  HelpCircle,
  Lightbulb,
  Shield,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import ConnectionsSolver from "@/components/connections/ConnectionsSolver";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string }>;

const WHEN_TO_USE = [
  {
    icon: HelpCircle,
    title: "Stuck on the Final Eight Words",
    description:
      "When two groups are solved and eight stubborn tiles remain, this free NYT Connections solver identifies your exact board and unlocks a single light hint for just the group blocking you.",
  },
  {
    icon: Brain,
    title: "Learning Purple Wordplay Patterns",
    description:
      "After using our Connections solver, inspect the revealed category names to see how fill-in-the-blank phrases, homophones, and hidden words work—building long-term pattern intuition.",
  },
  {
    icon: Shield,
    title: "Verifying a Tricky Past Board",
    description:
      "Replaying an older puzzle from a screenshot or printed worksheet? Paste the 16 words into this NYT Connections solver to verify your solution against verified archive data.",
  },
  {
    icon: Target,
    title: "Protecting a Long Win Streak",
    description:
      "Down to your final mistake on a red-herring board? A free NYT Connections solver lets you reveal one clue level instead of blindly burning your last guess.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Enter or Paste Your 16 Words",
    description:
      "Type the 16 tiles from your board into the Connections solver grid above, or paste a comma-separated list into the first box to fill every tile automatically.",
  },
  {
    step: "2",
    title: "Instant Archive Board Matching",
    description:
      "This free NYT Connections solver compares your tiles directly against 1,200+ official historical boards—no AI hallucination or random guessing—to locate your exact puzzle date.",
  },
  {
    step: "3",
    title: "Unlock Progressive Spoiler-Free Clues",
    description:
      "Once matched, our NYT Connections solver unlocks three hint layers for every difficulty color (broad clue, one starter word, category name) plus an optional full-answer toggle.",
  },
];

const SOLVING_WITHOUT_TOOL = [
  {
    title: "Use Elimination Before Opening the Connections Solver",
    description:
      "Lock in your cleanest category first. Clearing four high-confidence words immediately shrinks the board to twelve tiles, often resolving overlaps without needing an NYT Connections solver at all.",
  },
  {
    title: "Count Candidate Words Across All 16 Tiles",
    description:
      "Before submitting—or before reaching for a free NYT Connections solver—count how many words fit your proposed theme. If five or six tiles look plausible, solve another row first to see which decoy disappears.",
  },
  {
    title: "Shift from Meaning to Word Structure",
    description:
      "When literal definitions stall, test compound blanks, prefixes, suffixes, and homophones. Most times players open a Connections solver, the remaining purple group is built on phrasing rather than subject matter.",
  },
];

const CONNECTION_TYPES = [
  {
    type: "Semantic Connections",
    description:
      "Direct subject categories such as types of fish, Olympic sports, or shades of blue. These usually anchor yellow and green, and rarely require a Connections solver once scanned carefully.",
    examples: "BASS, TROUT, SALMON, COD → Types of Fish",
  },
  {
    type: "Structural & Fill-in-the-Blank Connections",
    description:
      "Groups united by spelling, sound, or a shared missing word rather than meaning. Our NYT Connections solver is most frequently used to decode these tricky blue and purple sets.",
    examples: "___ BREAK: LUNCH, DAY, HEART, JAIL",
  },
  {
    type: "Cultural & Trivia Connections",
    description:
      "Pop culture references, brand models, actors, or regional slang. When one unfamiliar cultural set blocks a board, a free NYT Connections solver can nudge you toward the right reference frame.",
    examples: "FOCUS, EXPLORER, MUSTANG, ESCAPE → Ford Models",
  },
  {
    type: "Deceptive Red-Herring Connections",
    description:
      "Four words that look like an obvious yellow set while actually belonging to separate rows. Checking a single Connections solver clue breaks that anchoring trap before you lose all four lives.",
    examples: "JACK, QUEEN, KING, ACE → Cards vs. royal terms or idioms",
  },
];

const FAQ_ITEMS = [
  {
    question: "How does this free NYT Connections solver work?",
    answer:
      "This free NYT Connections solver matches the 16 words you enter directly against our verified archive of 1,200+ official NYT Connections puzzles. Because it matches real puzzle data instead of guessing with AI, every clue and category returned by the Connections solver is 100% accurate.",
  },
  {
    question: "Does the NYT Connections solver work for today's live puzzle?",
    answer:
      "Yes. Our archive updates automatically right after each midnight ET release, so the NYT Connections solver matches today's board as well as yesterday's and every past puzzle since launch.",
  },
  {
    question: "Can this Connections solver handle typos or missing words?",
    answer:
      "Yes. Even if one or two tiles contain a minor spelling slip—or you only remember most of the board—our Connections solver tolerates small mismatches and finds the closest verified edition.",
  },
  {
    question: "Will using the free NYT Connections solver spoil all four answers?",
    answer:
      "No. Every group returned by this free NYT Connections solver stays collapsed behind progressive hint buttons, so you can read a gentle Level 1 clue for one color without exposing the rest of the board.",
  },
  {
    question: "When should I use a Connections solver instead of the Scratchpad?",
    answer:
      "Use the Connections Scratchpad when you want to drag and group your 16 words manually with zero clues. Switch to this NYT Connections solver when you want verified progressive hints or a final answer check.",
  },
  {
    question: "Can I use the Connections solver for older archive puzzles?",
    answer:
      "Absolutely. Because the Connections solver indexes the entire classic NYT archive from June 2023 onward, you can paste words from any past date, printable sheet, or friend's screenshot.",
  },
  {
    question: "Is this NYT Connections solver free to use?",
    answer:
      "Yes. Our free NYT Connections solver requires no account, has no daily lookup limit, and works smoothly on both desktop and mobile browsers.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  return constructMetadata({
    page: "Solver",
    title: "Free NYT Connections Solver – 16-Word Helper & Hints",
    exactTitle: true,
    description:
      "Use our free NYT Connections solver to match your 16 words against 1,200+ boards. Get spoiler-free progressive hints with this Connections solver before revealing full answers.",
    keywords: [
      "free NYT Connections solver",
      "NYT Connections solver",
      "connections solver",
      "connections puzzle solver",
      "connections help tool",
      "connections word grouper",
      "solve connections puzzle",
    ],
    locale: locale as Locale,
    path: `/connections-solver`,
    canonicalUrl: `/connections-solver`,
  });
}

export default async function ConnectionsSolverPage({
  params,
}: {
  params: Params;
}) {
  await params;
  const allPuzzles = await getAllPuzzles();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "Free NYT Connections Solver",
            url: `${BASE_URL}/connections-solver`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Header */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
          <Wrench className="h-4 w-4" />
          <span>Free NYT Connections Solver</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Free NYT Connections Solver
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Enter your 16 tiles into this free NYT Connections solver to match
          your board against 1,200+ verified puzzles and unlock spoiler-free
          progressive hints one group at a time.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-hint-today"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Today&apos;s Hints
          </Link>
          <Link
            href="/connections-scratchpad"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Board Scratchpad
          </Link>
          <Link
            href="/connections-practice"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Practice Mode
          </Link>
          <Link
            href="/connections-hint"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Browse Archive
          </Link>
        </div>
      </header>

      {/* Solver Tool */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-8 mb-8 shadow-sm">
        <h2 className="text-center font-heading text-lg font-bold text-foreground mb-1">
          Enter Your 16 Words in the Connections Solver
        </h2>
        <p className="text-center text-xs text-muted-foreground mb-6">
          Type or paste the 16 tiles from your board, then click &ldquo;Find My
          Puzzle&rdquo; for verified NYT Connections solver hints
        </p>
        <ConnectionsSolver today={editionDate()} puzzles={allPuzzles} />
        <p className="mt-4 text-sm text-muted-foreground">
          Want to sort tiles manually first?{" "}
          <Link
            href="/connections-scratchpad"
            className="font-semibold text-primary underline underline-offset-4"
          >
            Arrange the tiles on our Connections scratchpad
          </Link>{" "}
          before opening any Connections solver clues.
        </p>
      </section>

      {/* ── SEO Content ── */}

      {/* How It Works */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How This Free NYT Connections Solver Works
        </h2>
        <p className="mt-2 text-muted-foreground">
          Three fast steps from stalled board to verified progressive clues
          using our NYT Connections solver.
        </p>
        <div className="mt-6 space-y-4">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                {item.step}
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tool Comparison */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          NYT Connections Solver vs. Scratchpad vs. Daily Hints
        </h2>
        <p className="mt-2 text-muted-foreground">
          Pick the right helper depending on how much guidance you want on
          today&apos;s or an archived puzzle.
        </p>
        <div className="mt-5 rounded-xl border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-3 bg-muted/30 p-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <span>Tool</span>
            <span>Best Situation</span>
            <span>Spoiler Level</span>
          </div>
          {[
            [
              "Free NYT Connections Solver",
              "You have 16 tiles from any date and want exact board matching",
              "Layered (you choose per color)",
            ],
            [
              "Connections Scratchpad",
              "You want to drag words into draft rows by yourself",
              "Zero spoilers (manual workspace)",
            ],
            [
              "Today's Hint Page",
              "You are playing today's live NYT board and want quick clues",
              "Progressive hints + trap alert",
            ],
            [
              "Connections Word Finder",
              "You only remember 1 or 2 words from an old puzzle",
              "Collapsed per matching puzzle",
            ],
          ].map(([tool, best, spoiler]) => (
            <div
              key={tool}
              className="grid grid-cols-3 gap-2 border-t border-border p-3 text-sm"
            >
              <span className="font-semibold text-foreground">{tool}</span>
              <span className="text-muted-foreground">{best}</span>
              <span className="text-muted-foreground">{spoiler}</span>
            </div>
          ))}
        </div>
      </section>

      {/* When to Use */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          When to Use a Connections Solver
        </h2>
        <p className="mt-2 text-muted-foreground">
          A free NYT Connections solver works best as a learning companion
          rather than an instant shortcut. These four scenarios deliver the
          highest value.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {WHEN_TO_USE.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40"
            >
              <item.icon className="h-5 w-5 text-blue-500 mb-2" />
              <h3 className="font-heading text-sm font-bold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Solving Without a Tool */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Strategies to Try Before Using a Connections Solver
        </h2>
        <p className="mt-2 text-muted-foreground">
          Before entering your grid into our NYT Connections solver, run these
          three checks to see if the remaining groups unlock naturally.
        </p>
        <div className="mt-6 space-y-4">
          {SOLVING_WITHOUT_TOOL.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border-l-4 border-l-blue-500 border border-border bg-card p-5"
            >
              <h3 className="font-heading text-sm font-bold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Understanding Connection Types */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Four Group Types Decoded by Our NYT Connections Solver
        </h2>
        <p className="mt-2 text-muted-foreground">
          Understanding the four logic styles that appear in our Connections
          solver results helps you spot them faster without hints tomorrow.
        </p>
        <div className="mt-6 space-y-4">
          {CONNECTION_TYPES.map((item) => (
            <div
              key={item.type}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-heading text-base font-bold text-foreground mb-2">
                {item.type}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground mb-3">
                {item.description}
              </p>
              <div className="rounded-lg bg-muted/30 px-4 py-2.5 text-xs font-medium text-muted-foreground">
                Example: {item.examples}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Input & Troubleshooting Tips */}
      <section className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Tips for Faster Board Matching &amp; Clean Input
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            To get an immediate match on the first click, copy or type every
            word exactly as it appears on the 4×4 grid, including multi-word
            phrases such as &ldquo;CALLING CARD&rdquo; or &ldquo;WATER
            COOLER.&rdquo; Capitalization and extra spaces do not matter, and
            you can paste a comma-separated list straight into the first tile
            field to populate all sixteen boxes in one step.
          </p>
          <p>
            If a board does not match right away, double-check three common
            details: first, confirm you did not drop a plural &ldquo;S&rdquo; or
            hyphen inside a compound phrase; second, verify whether you are
            playing a custom friend-made grid or Sports Edition rather than a
            classic daily edition; third, if it is just past midnight Eastern
            Time, give the daily index a few minutes to publish the brand-new
            grid.
          </p>
          <p>
            Once your board appears, resist the impulse to click Show Full
            Answer across all four rows at once. Start by opening Level 1 on the
            single color blocking your progress—usually Blue or Purple—then
            return to your game tab and try finishing the remaining tiles on
            your own. Treating layered clues as a diagnostic nudge turns tough
            boards into lasting pattern memory instead of one-off lookups.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white sm:p-8">
        <h2 className="font-heading text-lg font-bold">
          Ready to Practice Without a Connections Solver?
        </h2>
        <p className="mt-2 text-sm text-blue-100">
          Sharpen your pattern instincts in unlimited practice mode or browse
          common category themes across the archive.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/connections-practice"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Practice Mode
          </Link>
          <Link
            href="/connections-categories"
            className="rounded-lg border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-700"
          >
            Study Categories
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground text-center">
          Free NYT Connections Solver FAQ
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Common questions about matching boards, typo tolerance, and using our
          Connections solver without spoiling the puzzle.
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
          More Tools &amp; Resources
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/connections-hint-today", title: "Today's Hints", desc: "Progressive daily hints", icon: Lightbulb },
            { href: "/connections-practice", title: "Practice Mode", desc: "Unlimited puzzles", icon: Sparkles },
            { href: "/connections-categories", title: "Category Explorer", desc: "Browse by theme", icon: Target },
            { href: "/connections-stats", title: "Puzzle Stats", desc: "Data & trends", icon: Flame },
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
