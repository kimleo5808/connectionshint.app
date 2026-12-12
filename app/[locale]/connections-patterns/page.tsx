import { PuzzleCardCompact } from "@/components/connections/PuzzleCard";
import { BASE_URL } from "@/config/site";
import { GUIDES } from "@/data/guides";
import { PATTERN_PAGE_CONFIGS } from "@/data/pattern-pages";
import { Locale, LOCALES } from "@/i18n/routing";
import { getAllPuzzles } from "@/lib/connections-data";
import { getPuzzlesByPrimaryPattern } from "@/lib/connections-insights";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Layers3,
  Shapes,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

const PATTERN_SECTIONS = [
  {
    id: "fill-in-the-blank",
    title: "Fill in the Blank",
    description:
      "One of the most common NYT Connections patterns: four unrelated-looking words that only click once you place them before or after the same missing anchor word.",
    signals:
      "Look for four short nouns or adjectives that share no semantic topic yet sound natural beside a common anchor word like BALL, HOUSE, FIRE, or CHICKEN. Testing a blank before and after each tile is the fastest way to catch these NYT Connections patterns.",
    example:
      "Example structure: FUNKY, POPCORN, RUBBER, SPRING → \"___ CHICKEN\" or BASKET, FOOT, BASE, SNOW → \"___ BALL.\"",
    trap:
      "Do not force a literal meaning onto one tile just because it pairs loosely with a yellow set—always check whether a missing compound word unifies four orphan tiles.",
    icon: Layers3,
  },
  {
    id: "wordplay",
    title: "Wordplay",
    description:
      "Among the trickiest common NYT Connections patterns, wordplay groups depend on spelling, pronunciation, hidden substrings, or letter changes rather than dictionary meaning.",
    signals:
      "Check first and last letters, read pairs aloud to test homophones or rhymes, and scan inside longer words for embedded animals, numbers, or body parts. These Connections patterns dominate the purple tier.",
    example:
      "Example structure: FLUKE, LABEL, MADAM, TRUTH (remove the first letter to reveal Biblical names) or BARE, DEER, FLOUR, KNIGHT (homophones).",
    trap:
      "Players miss wordplay NYT Connections patterns because they stay locked in meaning mode. When eight tiles remain and none share a subject, inspect letters and sounds immediately.",
    icon: Sparkles,
  },
  {
    id: "structured-set",
    title: "Structured Sets",
    description:
      "Reliable common NYT Connections patterns built around named lists, parts of an object, formal domains, or functional actions such as \"things you can break\" or \"parts of a lock.\"",
    signals:
      "Look for two unmistakable anchors from the same real-world system—like CYLINDER and TUMBLER for a lock, or GUARD and CENTER for basketball—then scan the remaining grid for tiles that serve the same role.",
    example:
      "Example structure: DAWN, FAST, RECORD, SILENCE (\"Things you can break\") or CYLINDER, PIN, SPRING, TUMBLER (\"Parts of a lock\").",
    trap:
      "Watch for five-word overlaps where an extra tile fits the broad domain but belongs to a tighter blue or purple set. Confirm the exact scope before submitting.",
    icon: Shapes,
  },
  {
    id: "category",
    title: "Category Match",
    description:
      "The most approachable common NYT Connections patterns, grouping four tiles by a clear taxonomy, synonym set, or everyday subject—usually anchoring yellow and green.",
    signals:
      "Scan for four direct synonyms, shared parts of speech, or clean taxonomies like fabrics, fruits, currencies, or musical instruments. Clearing these Connections patterns first shrinks the board quickly.",
    example:
      "Example structure: CHUCK, PELT, PITCH, SLING (\"Throw\") or BANGLE, CHAIN, CHARM, RING (\"Pieces of jewelry\").",
    trap:
      "Even straightforward NYT Connections patterns often include a fifth decoy tile. Count all candidate words across the entire grid before locking in your first guess.",
    icon: BookOpen,
  },
];

const SCAN_STEPS = [
  {
    window: "0–15 Seconds · Literal Scan",
    title: "Spot Direct Category Match Patterns",
    body: "Read all sixteen words once without clicking. Note obvious synonym groups and everyday nouns—the baseline common NYT Connections patterns that usually occupy yellow and green.",
  },
  {
    window: "15–30 Seconds · Domain & Proper Nouns",
    title: "Flag Structured Sets and Cultural Anchors",
    body: "Circle proper nouns, capitalized place names, and technical terms in your mind. Structured NYT Connections patterns often hide behind words that look like everyday adjectives in all caps (such as NICE or READING).",
  },
  {
    window: "30–45 Seconds · Compound Phrase Check",
    title: "Test Fill-in-the-Blank Connections Patterns",
    body: "Take four tiles that refuse to fit a semantic topic and test common anchor words before or after them. Recognizing fill-in-the-blank Connections patterns early stops you from wasting mistakes on decoys.",
  },
  {
    window: "45–60 Seconds · Letter & Sound Audit",
    title: "Check Wordplay and Purple Traps",
    body: "Before making a risky fourth-group guess, check prefixes, suffixes, hidden words, and homophones. Running this final check for common NYT Connections patterns saves streaks on high-difficulty grids.",
  },
];

const PATTERNS_FAQ = [
  {
    question: "What are the most common NYT Connections patterns?",
    answer:
      "The four most common NYT Connections patterns are Category Match (direct synonyms and taxonomies), Structured Sets (parts of a system or functional lists), Fill-in-the-Blank phrases, and Wordplay (homophones, hidden words, prefixes, or spelling tricks).",
  },
  {
    question: "Which Connections patterns appear most often in the purple group?",
    answer:
      "Fill-in-the-blank phrases and wordplay are the dominant purple NYT Connections patterns. Because both ignore literal word meaning, they stay hidden until players shift from topic thinking to phrasing or letter structure.",
  },
  {
    question: "How do I spot fill-in-the-blank NYT Connections patterns quickly?",
    answer:
      "Pick one oddball tile that does not fit any topic on the board and list common two-word idioms or compound nouns containing it. When a shared missing word connects three other orphan tiles, you have found one of the classic common NYT Connections patterns.",
  },
  {
    question: "Why do common NYT Connections patterns still trick experienced players?",
    answer:
      "Editors combine familiar Connections patterns with intentional red herrings—such as placing five words that seem to match a yellow theme so one secretly completes a blue or purple set.",
  },
  {
    question: "Can the same Connections patterns repeat two days in a row?",
    answer:
      "Yes. While exact category titles rarely repeat immediately, structural NYT Connections patterns like \"words before ___\" or \"homophones\" frequently appear several times within the same week.",
  },
  {
    question: "How should I study Connections patterns without spoiling today's board?",
    answer:
      "Use this library of common NYT Connections patterns after finishing today's puzzle or while reviewing older archive boards. Grouping past misses by pattern type builds fast recognition for future grids.",
  },
  {
    question: "Where can I see how often each pattern appears across all puzzles?",
    answer:
      "Visit our Puzzle Statistics page to inspect the full archive percentage breakdown for all four NYT Connections patterns alongside monthly difficulty trends.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  return constructMetadata({
    page: "Guides",
    title: "NYT Connections Patterns – Common Category & Trap Types",
    exactTitle: true,
    description:
      "Learn the most common NYT Connections patterns and category types, from fill-in-the-blank phrases and wordplay to structured sets, with real archive examples.",
    keywords: [
      "common NYT Connections patterns",
      "NYT Connections patterns",
      "connections patterns",
      "connections category types",
      "common connections themes",
      "connections wordplay",
    ],
    locale: locale as Locale,
    path: `/connections-patterns`,
    canonicalUrl: `/connections-patterns`,
  });
}

export default async function ConnectionsPatternsPage({
  params,
}: {
  params: Params;
}) {
  await params;
  const allPuzzles = await getAllPuzzles();
  const recentPuzzles = allPuzzles.slice(0, 80);
  const grouped = getPuzzlesByPrimaryPattern(recentPuzzles);
  const guideLinks = GUIDES.slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "Common NYT Connections Patterns",
            url: `${BASE_URL}/connections-patterns`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(PATTERNS_FAQ)} />

      <header className="mb-8 text-center">
        <div className="mb-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Layers3 className="h-4 w-4" />
          <span>NYT Connections Pattern Library</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Common NYT Connections Patterns &amp; Category Types
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Solving gets noticeably faster once you recognize common NYT
          Connections patterns instead of treating every board as brand new.
          Study the four recurring Connections patterns below—fill-in-the-blank
          phrases, wordplay, structured sets, and category matches—with real
          archive examples.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-difficulty"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Difficulty Guide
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
            Full Archive
          </Link>
          <Link
            href="/guides"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Strategy Guides
          </Link>
        </div>
      </header>

      <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PATTERN_PAGE_CONFIGS.map((page) => (
          <Link
            key={page.slug}
            href={`/connections-patterns/${page.slug}`}
            className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/40 dark:hover:border-blue-700 dark:hover:bg-blue-950/10"
          >
            <BookOpen className="mb-3 h-7 w-7 text-blue-500" />
            <h2 className="font-heading text-base font-bold text-foreground">
              {page.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {page.description}
            </p>
            <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400">
              Open deep dive
              <ArrowRight className="h-3 w-3" />
            </p>
          </Link>
        ))}
      </section>

      <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PATTERN_SECTIONS.map((section) => {
          const Icon = section.icon;
          const exampleCount =
            grouped[section.id as keyof typeof grouped].length;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/40 dark:hover:border-blue-700 dark:hover:bg-blue-950/10"
            >
              <Icon className="mb-3 h-7 w-7 text-blue-500" />
              <h2 className="font-heading text-base font-bold text-foreground">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {section.description}
              </p>
              <p className="mt-3 text-xs font-medium text-blue-600 dark:text-blue-400">
                {exampleCount} archive boards
              </p>
            </a>
          );
        })}
      </section>

      <section className="mb-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-blue-500" />
          <h2 className="font-heading text-xl font-bold text-foreground">
            60-Second Scan for Common NYT Connections Patterns
          </h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Rather than guessing at random, scan every new grid in four short
          passes so common NYT Connections patterns stand out before you spend a
          single mistake.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {SCAN_STEPS.map((step) => (
            <div
              key={step.window}
              className="rounded-xl border border-border bg-muted/20 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                {step.window}
              </p>
              <h3 className="mt-1 font-heading text-sm font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="space-y-8">
        {PATTERN_SECTIONS.map((section) => {
          const puzzles = grouped[section.id as keyof typeof grouped].slice(
            0,
            6
          );
          return (
            <section
              key={section.id}
              id={section.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-center gap-2">
                <section.icon className="h-5 w-5 text-blue-500" />
                <h2 className="font-heading text-xl font-bold text-foreground">
                  {section.title} &ndash; NYT Connections Patterns
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {section.description}
              </p>

              <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
                <div className="space-y-4 rounded-xl border border-border bg-muted/20 p-4">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      Signals to look for
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {section.signals}
                    </p>
                  </div>
                  <div className="border-t border-border pt-3">
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      Classic example
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {section.example}
                    </p>
                  </div>
                  <div className="border-t border-border pt-3">
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      How to avoid the trap
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {section.trap}
                    </p>
                  </div>
                  {section.id !== "category" ? (
                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                        <TriangleAlert className="h-3 w-3" />
                        Frequent source of one-away mistakes
                      </span>
                    </div>
                  ) : null}
                </div>

                <div>
                  <h3 className="font-heading text-sm font-bold text-foreground">
                    Sample Archive Boards
                  </h3>
                  <div className="mt-3 space-y-1">
                    {puzzles.map((puzzle) => (
                      <PuzzleCardCompact key={puzzle.date} puzzle={puzzle} />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Build Long-Term Skill with Common NYT Connections Patterns
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Consistent solvers rarely rely on luck or encyclopedic trivia. What
            separates a steady streak from four-mistake losses is recognizing
            common NYT Connections patterns before committing to an ambiguous
            quartet. When you finish a puzzle—especially one where a blue or
            purple group caught you off guard—label the group by its underlying
            pattern rather than just memorizing the four words.
          </p>
          <p>
            Over a few weeks, you will see how NYT Connections patterns repeat
            in predictable rhythms: a literal yellow taxonomy to open the grid,
            a structured green or blue set with one deliberate crossover word,
            and a purple finale testing compound phrases, hidden words, or
            sound-alikes. Reviewing those Connections patterns across the
            archive trains you to switch mental gears immediately when topic
            grouping stalls.
          </p>
          <p>
            Ready to put these common NYT Connections patterns into practice?
            Try our{" "}
            <Link
              href="/connections-practice/purple-groups"
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
            >
              Purple Groups Drill
            </Link>
            , test yourself on{" "}
            <Link
              href="/connections-hint-today"
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
            >
              today&apos;s Connections hint
            </Link>
            , or compare difficulty trends in our{" "}
            <Link
              href="/connections-difficulty"
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
            >
              NYT Connections difficulty guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-center font-heading text-2xl font-bold text-foreground">
          Common NYT Connections Patterns FAQ
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Quick answers on recognizing NYT Connections patterns, purple wordplay
          structures, and recurring category types.
        </p>
        <div className="mx-auto mt-6 max-w-3xl space-y-4">
          {PATTERNS_FAQ.map((item) => (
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

      <section className="mt-10 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Keep Learning
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guideLinks.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="rounded-xl border border-border p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/40 dark:hover:border-blue-700 dark:hover:bg-blue-950/10"
            >
              <p className="font-heading text-sm font-bold text-foreground">
                {guide.title}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {guide.description}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href="/connections-difficulty"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Difficulty Guide
          </Link>
          <Link
            href="/connections-hint"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Archive Index
          </Link>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
