import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  Archive,
  BookOpen,
  HelpCircle,
  Lightbulb,
  Target,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

const FAQ_SECTIONS = [
  {
    id: "rules-schedule",
    title: "Game Rules & Daily Schedule",
    icon: BookOpen,
    intro:
      "Core answers in our NYT Connections hint FAQ covering how the puzzle works, daily reset timing, and mistake rules.",
    items: [
      {
        question: "What is NYT Connections and how does it work?",
        answer:
          "NYT Connections is a daily 4×4 word-grouping game published by The New York Times. You receive 16 words and must sort them into four hidden groups of four connected tiles before running out of four allowed mistakes. This NYT Connections hint FAQ covers every rule and helper tool on ConnectionsHint.",
      },
      {
        question: "When does a new daily puzzle and Connections hint come out?",
        answer:
          "A new NYT Connections puzzle releases every day at 12:00 AM Eastern Time (ET), and every player worldwide sees the exact same 16 words. Our daily Connections hint page updates shortly after midnight ET so progressive clues match the live board.",
      },
      {
        question: "How many mistakes are allowed before the game ends?",
        answer:
          "You get four mistakes per puzzle. Each incorrect four-word submission removes one life; repeating an identical four-word guess you already submitted displays \"Already guessed\" without costing another mistake.",
      },
      {
        question: "Is this NYT Connections hint FAQ site affiliated with The New York Times?",
        answer:
          "No. ConnectionsHint is an independent fan companion site and is not affiliated with or endorsed by The New York Times Company. We publish spoiler-free Connections hint pages, archive reviews, and free practice modes to help players enjoy the puzzle.",
      },
      {
        question: "Does everyone get the exact same 16 words every day?",
        answer:
          "Yes. Every solver worldwide receives the exact same 16-word puzzle for a given Eastern Time date, though the initial tile order can be shuffled freely at any time without affecting your score or remaining mistakes.",
      },
    ],
  },
  {
    id: "progressive-hints",
    title: "Progressive Hints & Spoiler Control",
    icon: Lightbulb,
    intro:
      "Everything in this Connections hint FAQ about how our layered clue ladder protects your solve from accidental spoilers.",
    items: [
      {
        question: "How do progressive clues work on our Connections hint pages?",
        answer:
          "Every Connections hint card stays collapsed by default and opens in three deliberate layers: Level 1 offers a broad theme clue or entry initials, Level 2 reveals one starter word, and Level 3 reveals the category name. You choose exactly how much of each Connections hint to unlock.",
      },
      {
        question: "How can I check a Connections hint without seeing all four answers?",
        answer:
          "Open only the single color tier where you are stuck—such as Yellow or Blue—on Today's Hint Page. Full answers remain tucked behind a separate Spoiler Warning button so reading one NYT Connections hint never ruins the remaining groups.",
      },
      {
        question: "Should I check a Connections hint before or after using Shuffle?",
        answer:
          "Always read all 16 tiles, tap Shuffle at least once, and try proving one clean group on your own first. As this NYT Connections hint FAQ recommends, opening a gentle Level 1 Connections hint works best when two plausible categories overlap and you want to avoid burning a guess.",
      },
      {
        question: "Are hints available for yesterday's board and older archive dates?",
        answer:
          "Yes. Every board in our 1,200+ puzzle archive—including Yesterday's Hint Page and individual dated pages—uses the same spoiler-free progressive Connections hint cards alongside a collapsible full-answer summary.",
      },
      {
        question: "Why does Level 1 sometimes give word initials instead of a direct clue?",
        answer:
          "When a category title would immediately give away the answer—especially on literal yellow groups or short fill-in-the-blank sets—our NYT Connections hint FAQ system uses entry initials or a broad framing nudge at Level 1 so you still experience the satisfaction of spotting the quartet yourself.",
      },
    ],
  },
  {
    id: "colors-traps",
    title: "Difficulty Colors, \"One Away\" & Red Herrings",
    icon: Target,
    intro:
      "Answers in this NYT Connections hint FAQ explaining yellow-to-purple difficulty tiers, five-word decoys, and One Away alerts.",
    items: [
      {
        question: "What do the four colors mean in NYT Connections?",
        answer:
          "Colors indicate relative difficulty from easiest to hardest: Yellow (straightforward literal sets), Green (moderate themes or idioms), Blue (tricky trivia or secondary meanings), and Purple (challenging wordplay, fill-in-the-blank phrases, or hidden words).",
      },
      {
        question: "What does \"One away\" mean when I submit four words?",
        answer:
          "\"One away\" tells you that exactly three of your four chosen tiles belong to the same category and one tile belongs elsewhere. Instead of swapping a random tile, pause to check for a five-word red herring or open one targeted Connections hint.",
      },
      {
        question: "Why do five words sometimes seem to fit the exact same category?",
        answer:
          "Five-word overlaps are intentional traps designed to stop hasty submissions. When you spot five candidates, solve another clean category first—one of those five words will get claimed by blue or purple, leaving the true quartet behind.",
      },
      {
        question: "What is a Reverse Rainbow in NYT Connections?",
        answer:
          "A Reverse Rainbow means solving all four categories in reverse difficulty order—Purple first, then Blue, Green, and Yellow—without losing the board. You can train for that exact challenge on our dedicated Reverse Rainbow page.",
      },
      {
        question: "Why do some puzzles feel much harder than others on the same week?",
        answer:
          "Puzzle difficulty fluctuates based on how many groups rely on wordplay, compound blanks, and cross-category red herrings rather than direct topic matches. Check our NYT Connections Difficulty Guide and Puzzle Statistics to see which structural patterns drive the hardest boards.",
      },
    ],
  },
  {
    id: "archive-tools",
    title: "Archive, Unlimited Practice & Free Tools",
    icon: Archive,
    intro:
      "How to use our free archive, solver, scratchpad, and variant games covered in this Connections hint FAQ.",
    items: [
      {
        question: "Can I play past NYT Connections puzzles for free?",
        answer:
          "Yes. While the free official page shows only today's grid, our Unlimited Practice Mode lets you play 1,200+ historical puzzles sorted by Easy, Medium, Hard, or Random—complete with built-in Connections hint cards.",
      },
      {
        question: "What is the difference between the Connections Solver and the Scratchpad?",
        answer:
          "The Connections Scratchpad is a zero-spoiler workspace where you drag today's 16 tiles into draft rows by yourself. The Free NYT Connections Solver matches your 16 words against the archive so you can unlock verified progressive Connections hint clues.",
      },
      {
        question: "How do I find an old puzzle if I only remember one word?",
        answer:
          "Type that tile into our NYT Connections Word Finder to see every past date where the word appeared, along with collapsible group reveals so you can trace how its meaning changed across puzzles.",
      },
      {
        question: "Do you offer printable sheets, kids puzzles, or Sports Edition?",
        answer:
          "Yes. Beyond daily NYT Connections hint FAQ help, you can print clean offline worksheets on Printable Connections Puzzles, play 12 ad-free boards on Connections for Kids, build custom boards in our Puzzle Maker, or play daily NYT Connections Sports Edition.",
      },
      {
        question: "How can I share my colored result grid without spoiling today's words?",
        answer:
          "After finishing a puzzle, copy your colored square emoji grid to show your solve order without revealing a single word. You can also paste that grid into our Result Grid Analyzer to inspect swaps, near-misses, and solve paths.",
      },
      {
        question: "Do I need an account or subscription to use ConnectionsHint tools?",
        answer:
          "No account, login, or subscription is required. Every Connections hint page, unlimited archive practice board, word finder lookup, printable sheet, and guide listed in this NYT Connections hint FAQ is completely free to use across desktop and mobile browsers.",
      },
    ],
  },
];

const ALL_FAQ_ITEMS = FAQ_SECTIONS.flatMap((section) => section.items);

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  return constructMetadata({
    page: "FAQ",
    title: "NYT Connections Hint FAQ – Rules, Hints & Archive Answers",
    exactTitle: true,
    description:
      "Browse our complete NYT Connections hint FAQ covering daily puzzle reset times, progressive Connections hint layers, One Away alerts, difficulty colors, and archive replay rules.",
    keywords: [
      "NYT Connections hint FAQ",
      "connections hint faq",
      "connections hint",
      "nyt connections questions",
      "connections puzzle help",
      "how does connections work",
    ],
    locale: locale as Locale,
    path: `/connections-hint-faq`,
    canonicalUrl: `/connections-hint-faq`,
  });
}

export default async function FAQPage({ params }: { params: Params }) {
  await params;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "NYT Connections Hint FAQ",
            url: `${BASE_URL}/connections-hint-faq`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(ALL_FAQ_ITEMS)} />

      <header className="relative overflow-hidden rounded-2xl border border-blue-200/70 bg-gradient-to-br from-blue-50 via-white to-blue-50 p-6 sm:p-8 dark:border-blue-900/40 dark:from-zinc-900 dark:via-zinc-900 dark:to-blue-950/30">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-500" />
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
              NYT Connections Hint FAQ
            </span>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            NYT Connections Hint FAQ
          </h1>
          <p className="mt-2 text-muted-foreground">
            Clear answers in our NYT Connections hint FAQ covering daily puzzle
            rules, spoiler-free progressive Connections hint layers, One Away
            traps, and free archive tools.
          </p>
          <nav
            aria-label="FAQ topic jumps"
            className="mt-4 flex flex-wrap gap-2"
          >
            {FAQ_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="mt-8 space-y-10">
        {FAQ_SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <section key={section.id} id={section.id}>
              <div className="mb-3 flex items-center gap-2">
                <Icon className="h-5 w-5 text-blue-500" />
                <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                  {section.title}
                </h2>
              </div>
              <p className="mb-5 text-sm text-muted-foreground">
                {section.intro}
              </p>
              <div className="space-y-4">
                {section.items.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-xl border border-border bg-card p-5 shadow-sm"
                  >
                    <h3 className="font-heading text-sm font-bold text-blue-600 dark:text-blue-400 sm:text-base">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* Practical Summary */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Using This Connections Hint FAQ Alongside Daily Play
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              Bookmark this NYT Connections hint FAQ whenever a new rule or
              tricky grid raises a question. Most daily frustration comes down
              to two moments: hitting &ldquo;One away&rdquo; on a five-word
              decoy, or staring at four unrelated-looking purple tiles after
              clearing yellow and green.
            </p>
            <p>
              When that happens, open a single Level 1{" "}
              <Link
                href="/connections-hint-today"
                className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
              >
                NYT Connections hint today
              </Link>{" "}
              to test your theory without spoiling the rest of the grid, or
              revisit{" "}
              <Link
                href="/connections-hint-yesterday"
                className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
              >
                yesterday&apos;s Connections hint
              </Link>{" "}
              if you missed the previous edition. Every guide referenced in this
              Connections hint FAQ—from{" "}
              <Link
                href="/how-to-play-connections"
                className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
              >
                How to Play Connections
              </Link>{" "}
              to{" "}
              <Link
                href="/connections-practice"
                className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
              >
                Unlimited Practice Mode
              </Link>
              —is free and built to keep the puzzle fun.
            </p>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-center text-white sm:p-8">
          <h2 className="font-heading text-xl font-bold">
            Still Have a Question Outside This NYT Connections Hint FAQ?
          </h2>
          <p className="mt-2 text-sm text-blue-100">
            Explore our step-by-step rules guide, jump into today&apos;s
            spoiler-free hints, or reach out through our contact page.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/how-to-play-connections"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-blue-700 transition-all hover:bg-blue-50"
            >
              How to Play Connections
            </Link>
            <Link
              href="/connections-hint-today"
              className="rounded-xl border-2 border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-white/10"
            >
              Today&apos;s Hints
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border-2 border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
