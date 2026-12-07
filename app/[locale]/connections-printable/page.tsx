import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { getRecentPuzzles, getPuzzleCount } from "@/lib/connections-data";
import {
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  Plane,
  Printer,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import PrintablePuzzle from "@/components/connections/PrintablePuzzle";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string }>;

const USE_CASES = [
  {
    icon: GraduationCap,
    title: "For Classrooms & Literacy Warm-Ups",
    accent: "border-l-blue-500",
    description:
      "Free printable Connections puzzles make versatile classroom worksheets for vocabulary enrichment, semantic reasoning, and small-group discussion. Hand out printable Connections puzzles on paper or project a sheet on the board—the four color tiers naturally differentiate instruction so every student can contribute.",
    tips: [
      "Choose early-archive printable Connections puzzles with direct topic labels for younger learners",
      "Assign medium printable Connections sheets to highlight homonyms and multiple word meanings",
      "Ask groups to defend their four-word link aloud before checking the answer sheet",
      "Use the With Category Hints sheet as a built-in scaffold for mixed-ability classrooms",
    ],
  },
  {
    icon: Users,
    title: "For Team Building & Game Nights",
    accent: "border-l-emerald-500",
    description:
      "Handing out free printable Connections puzzles turns any team meeting, holiday dinner, or club night into an instant zero-screen icebreaker. Split players into teams of three or four with identical printable Connections puzzles and race the clock to solve all four groups with the fewest mistakes.",
    tips: [
      "Print the Puzzle Only sheet so teams cannot accidentally peek at categories",
      "Run a 10-minute timer and award bonus points for solving in yellow-to-purple order",
      "Keep one With Full Answers sheet for the host to announce \"One away\" feedback",
      "Finish with a quick debrief comparing which five-word red herring fooled the most tables",
    ],
  },
  {
    icon: Plane,
    title: "For Travel, Flights & Screen-Free Play",
    accent: "border-l-amber-500",
    description:
      "Heading on a flight, road trip, or weekend cabin getaway without Wi-Fi? Pack a stack of free printable Connections puzzles and a pencil. Printable Connections puzzles translate effortlessly to paper—circle tentative quartets lightly, cross off solved rows, and fold the answers behind the sheet.",
    tips: [
      "Print 5 to 10 printable Connections puzzles mixing Easy, Medium, and Hard dates",
      "Pick the With Category Hints layout for relaxed solo solving on planes or trains",
      "Fold the bottom answer section backward before starting so the grid stays spoiler-free",
      "Slip extra sheets into a folder for waiting rooms, coffee shops, and family trips",
    ],
  },
];

const PRINTING_TIPS = [
  {
    title: "1. Pick Black-and-White Friendly Settings",
    body: "Every layout in our free printable Connections puzzles generator uses crisp dark text and clean borders, so standard monochrome classroom printers save ink without losing readability.",
  },
  {
    title: "2. Fold Answers Behind Before Handing Out",
    body: "When printing the With Full Answers format for solo travel or family nights, fold the answer key backward along the horizontal divider so printable Connections puzzles stay completely spoiler-free until you finish.",
  },
  {
    title: "3. Save as PDF for Reusable Class Packs",
    body: "In your browser's Print dialog, choose \"Save as PDF\" to archive a custom folder of free printable Connections puzzles for substitute-teacher plans, club meetings, or future road trips.",
  },
  {
    title: "4. Pair Paper Grids with Custom Boards",
    body: "Want vocabulary from your own lesson plan or family inside jokes? Create a custom 4×4 board in our Puzzle Maker alongside these printable Connections puzzles.",
  },
];

const FAQ_ITEMS = [
  {
    question: "How do I print free printable Connections puzzles from this page?",
    answer:
      "Pick any date from the selector above, choose one of the three printable Connections puzzles layouts (Puzzle Only, With Category Hints, or With Full Answers), and click Print. Your browser's print dialog formats the 4×4 grid onto a clean single page.",
  },
  {
    question: "What worksheet formats are included for printable Connections puzzles?",
    answer:
      "You can generate three layouts: Puzzle Only (just the 16-word grid for pure challenges), With Category Hints (adds a light nudge for each group), and With Full Answers (includes all four categories and grouped words for easy grading or self-checking).",
  },
  {
    question: "Can I save printable Connections puzzles as PDF files?",
    answer:
      "Yes. Click Print and switch the destination to \"Save as PDF\" in Chrome, Safari, Edge, or Firefox to download free printable Connections puzzles for offline binders or classroom sharing.",
  },
  {
    question: "Are these free printable Connections puzzles allowed for teachers and events?",
    answer:
      "Yes. All free printable Connections puzzles on ConnectionsHint are free for personal, classroom, library, and team-building use—no login or subscription required.",
  },
  {
    question: "How many recent dates can I pick for printable Connections puzzles?",
    answer:
      "The dropdown loads the 50 most recent archived boards so you can print a fresh multi-puzzle packet in minutes without repeating recent games.",
  },
  {
    question: "Which printable Connections puzzles format works best for younger students?",
    answer:
      "For younger readers, choose the With Category Hints sheet or pair paper play with our ad-free Connections for Kids page, which features 12 illustrated boards written specifically for classrooms.",
  },
  {
    question: "How do I run a timed team competition with printable Connections puzzles?",
    answer:
      "Hand every team identical Puzzle Only copies of our free printable Connections puzzles, keep one With Full Answers sheet for the host, and track up to four submitted guesses per table—giving \"One away\" feedback whenever three of four words match.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  return constructMetadata({
    page: "Printable",
    title: "Free Printable Connections Puzzles – Classroom & Offline Sheets",
    exactTitle: true,
    description:
      "Print free printable Connections puzzles for classrooms, team building, and offline play. Choose puzzle-only, hint, or answer sheets with our printable Connections puzzles.",
    keywords: [
      "free printable connections puzzles",
      "printable connections puzzles",
      "printable connections",
      "print connections game",
      "connections worksheet",
      "offline connections puzzle",
      "connections printout",
    ],
    locale: locale as Locale,
    path: `/connections-printable`,
    canonicalUrl: `/connections-printable`,
  });
}

export default async function ConnectionsPrintablePage({
  params,
}: {
  params: Params;
}) {
  await params;
  const recentPuzzles = await getRecentPuzzles(50);
  const totalCount = await getPuzzleCount();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "Free Printable Connections Puzzles",
            url: `${BASE_URL}/connections-printable`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Header */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
          <Printer className="h-4 w-4" />
          <span>Free Printable Connections Puzzles</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Free Printable Connections Puzzles
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Generate free printable Connections puzzles for classrooms, team
          building, travel, and screen-free nights. Pick from {totalCount}+
          archived editions in three clean printable Connections puzzles
          layouts.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-hint-today"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Play Online Instead
          </Link>
          <Link
            href="/connections-for-kids"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Connections for Kids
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

      {/* Print Tool */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-8 mb-8 shadow-sm">
        <h2 className="text-center font-heading text-lg font-bold text-foreground mb-1">
          Build Your Printable Connections Puzzles Sheet
        </h2>
        <p className="text-center text-xs text-muted-foreground mb-6">
          Choose a date and worksheet format below, then click Print or Save as
          PDF for clean printable Connections puzzles
        </p>
        <PrintablePuzzle puzzles={recentPuzzles} />
      </section>

      {/* ── SEO Content ── */}

      {/* Use Cases */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Use Free Printable Connections Puzzles
        </h2>
        <p className="mt-2 text-muted-foreground">
          Printable Connections puzzles work seamlessly across classrooms,
          office icebreakers, and offline travel. Explore three proven setups
          below.
        </p>
        <div className="mt-6 space-y-6">
          {USE_CASES.map((useCase) => (
            <div
              key={useCase.title}
              className={`rounded-xl border-l-4 ${useCase.accent} border border-border bg-card p-5 sm:p-6`}
            >
              <div className="flex items-center gap-2 mb-3">
                <useCase.icon className="h-5 w-5 text-blue-500" />
                <h3 className="font-heading text-base font-bold text-foreground">
                  {useCase.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                {useCase.description}
              </p>
              <h4 className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">
                Implementation Tips
              </h4>
              <ul className="space-y-2">
                {useCase.tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Print Format Guide */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Three Layouts for Printable Connections Puzzles
        </h2>
        <p className="mt-2 text-muted-foreground">
          Choose how much support appears on each worksheet. For an interactive
          classroom board with everyday vocabulary, try{" "}
          <Link
            href="/connections-for-kids"
            className="text-primary underline underline-offset-4"
          >
            Connections for Kids
          </Link>
          .
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Puzzle Only Sheet
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground mb-3">
              Prints only the 16-word grid with zero spoilers, hints, or
              category titles—ideal when handing out free printable Connections
              puzzles for timed rounds.
            </p>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Best for: Competitions, classroom warm-ups, experienced solvers
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              With Category Hints
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground mb-3">
              Adds one gentle clue per group below the grid so beginners and
              younger students enjoy printable Connections puzzles without
              getting stuck.
            </p>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Best for: Casual play, ESL classes, family game nights
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              With Full Answers
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground mb-3">
              Includes the complete answer key underneath the 4×4 grid. Fold the
              answer block behind your printable Connections puzzles sheet and
              unfold only when ready to verify.
            </p>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Best for: Hosts, travel packets, solo offline play
            </p>
          </div>
        </div>
      </section>

      {/* Practical Printing Tips */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Tips for Printing Clean Connections Worksheets
        </h2>
        <p className="mt-2 text-muted-foreground">
          Get crisp, ink-saving pages every time you export free printable
          Connections puzzles.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PRINTING_TIPS.map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="mb-2 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-500" />
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {tip.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tip.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Best Puzzles to Print */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Recommended Printable Connections Puzzles by Group
        </h2>
        <p className="mt-2 text-muted-foreground">
          Match the right difficulty tier when building a custom packet of free
          printable Connections puzzles.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-100 bg-card p-5 dark:border-emerald-900/30">
            <h3 className="font-heading text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-2">
              Great for Beginners
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Pick printable Connections puzzles built around direct semantic
              themes and minimal wordplay for first-time players and younger
              students.
            </p>
            <p className="text-xs text-muted-foreground">
              Pair with the With Category Hints layout for gentle support.
            </p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-card p-5 dark:border-amber-900/30">
            <h3 className="font-heading text-sm font-bold text-amber-700 dark:text-amber-400 mb-2">
              Balanced Team Challenge
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Mid-difficulty printable Connections puzzles mix familiar topics
              with one clever overlap, sparking lively table debate without
              frustrating casual solvers.
            </p>
            <p className="text-xs text-muted-foreground">
              Ideal for 10-minute office icebreakers and lunch rounds.
            </p>
          </div>
          <div className="rounded-xl border border-red-100 bg-card p-5 dark:border-red-900/30">
            <h3 className="font-heading text-sm font-bold text-red-700 dark:text-red-400 mb-2">
              Expert Wordplay Sheets
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Want the toughest free printable Connections puzzles? Pick
              high-scoring boards heavy on fill-in-the-blank phrases and
              misdirection.
            </p>
            <p className="text-xs text-muted-foreground">
              Browse the{" "}
              <Link
                href="/connections-stats"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                NYT Connections stats page
              </Link>{" "}
              to find top-ranked hard puzzles.
            </p>
          </div>
          <div className="rounded-xl border border-purple-100 bg-card p-5 dark:border-purple-900/30">
            <h3 className="font-heading text-sm font-bold text-purple-700 dark:text-purple-400 mb-2">
              Five-Board Party Pack
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Export five free printable Connections puzzles ramping from easy
              to hard so every table warms up together before tackling a
              dramatic finale.
            </p>
            <p className="text-xs text-muted-foreground">
              Keep one With Full Answers master copy for the host.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white sm:p-8">
        <h2 className="font-heading text-lg font-bold">
          Prefer Playing Online Between Printable Connections Puzzles?
        </h2>
        <p className="mt-2 text-sm text-blue-100">
          Solve today&apos;s live board with spoiler-free clues or play
          unlimited archived grids in your browser.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/connections-hint-today"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Today&apos;s Puzzle
          </Link>
          <Link
            href="/connections-practice"
            className="rounded-lg border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-700"
          >
            Practice Mode
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground text-center">
          Free Printable Connections Puzzles FAQ
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Quick answers on printing worksheets, exporting PDFs, and running
          group sessions with printable Connections puzzles.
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
          More Ways to Play
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/connections-practice", title: "Practice Mode", desc: "Unlimited online play", icon: Sparkles },
            { href: "/connections-categories", title: "Category Explorer", desc: "Browse by theme", icon: Target },
            { href: "/connections-stats", title: "Puzzle Stats", desc: "Data & trends", icon: Flame },
            { href: "/connections-hint", title: "Full Archive", desc: "Every past puzzle", icon: BookOpen },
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
