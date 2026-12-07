import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  AlertTriangle,
  BookOpen,
  Brain,
  CheckCircle2,
  Grid3X3,
  Lightbulb,
  RefreshCw,
  Target,
  Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

const STEP_BY_STEP = [
  {
    step: "Step 1",
    title: "Scan All 16 Words Before Clicking",
    description:
      "The first habit to learn in how to play Connections is patience. Read every tile across the 4×4 grid before selecting anything, noting obvious nouns, shared topics, and words with multiple meanings.",
  },
  {
    step: "Step 2",
    title: "Select Four Connected Words & Submit",
    description:
      "Tap four tiles that share one specific category and press Submit. When learning how to play Connections, always check whether a fifth tile on the grid also fits your proposed theme before locking in your guess.",
  },
  {
    step: "Step 3",
    title: "Use Feedback & \"One Away\" Wisely",
    description:
      "A correct set reveals its color bar and clears four tiles from the board. A wrong guess costs one of your four allowed mistakes—if the game says \"One away,\" exactly three of your four words belong together.",
  },
  {
    step: "Step 4",
    title: "Clear Remaining Rows & Decode Purple",
    description:
      "Once two categories leave the board, eight tiles remain and hidden links become far easier to spot. Knowing how to play Connections smoothly means saving structural or wordplay-heavy purple groups for the end.",
  },
];

const DIFFICULTY_GROUPS = [
  {
    color: "Yellow",
    bg: "bg-yellow-400",
    textBg:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    label: "Straightforward",
    description:
      "The clearest, most literal category on the grid—such as everyday objects, colors, or direct synonyms. Anyone learning how to play Connections should start by hunting for yellow to clear space safely.",
  },
  {
    color: "Green",
    bg: "bg-emerald-500",
    textBg:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    label: "Moderate",
    description:
      "Still semantic, yet narrower in scope or mixed with one decoy tile that overlaps yellow. Mastering green is a key milestone in how to play Connections consistently.",
  },
  {
    color: "Blue",
    bg: "bg-blue-400",
    textBg: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    label: "Tricky",
    description:
      "Often hinges on pop culture trivia, specific domains, or secondary dictionary definitions. Blue rewards pausing to ask what else a familiar word could mean.",
  },
  {
    color: "Purple",
    bg: "bg-purple-500",
    textBg:
      "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
    label: "Challenging",
    description:
      "The trickiest tier in how to play Connections: fill-in-the-blank phrases, homophones, hidden smaller words, or letter swaps. Clearing easier tiers first makes purple far less intimidating.",
  },
];

const STRATEGIES = [
  {
    icon: Target,
    title: "Start with Your Most Certain Group",
    description:
      "In how to play Connections, accuracy beats speed. Submitting a 100% certain yellow or green quartet removes four tiles and immediately exposes hidden overlaps among the remaining twelve.",
  },
  {
    icon: Brain,
    title: "Test Multiple Word Meanings",
    description:
      "Never lock onto the first definition you notice. Words like BARK, SPRING, or LEAD regularly switch between nouns, verbs, and proper names—a core rule in how to play Connections well.",
  },
  {
    icon: AlertTriangle,
    title: "Spot Five-Word Red Herrings",
    description:
      "Editors deliberately plant five words that look like one category so that one decoy splits into blue or purple. Count all candidate tiles across the entire grid before pressing Submit.",
  },
  {
    icon: RefreshCw,
    title: "Use the Shuffle Button Often",
    description:
      "Physical proximity on the 4×4 grid creates false mental pairings. Shuffling resets your eye and is one of the highest-impact habits when learning how to play Connections.",
  },
  {
    icon: Lightbulb,
    title: "Recognize Recurring Purple Patterns",
    description:
      "When literal categories run dry, test words before or after a blank (\"___ BALL\"), read tiles aloud for homophones, and check for hidden prefixes or suffixes.",
  },
  {
    icon: CheckCircle2,
    title: "Solve by Process of Elimination",
    description:
      "When three tiles clearly belong together, compare every remaining word one by one to prove the fourth member instead of guessing loosely.",
  },
];

const WALKTHROUGH_ROWS = [
  {
    color: "Yellow",
    theme: "FRESHWATER FISH",
    words: "BASS, CARP, PERCH, PIKE",
    lesson:
      "CARP anchors the fish meaning immediately, helping you rescue BASS from a tempting singing-voice decoy.",
  },
  {
    color: "Green",
    theme: "SINGING VOICES",
    words: "ALTO, BARITONE, SOPRANO, TENOR",
    lesson:
      "Five words looked musical at first glance; noticing BARITONE proves BASS belongs with fish instead.",
  },
  {
    color: "Blue",
    theme: "PARTS OF A HARDCOVER BOOK",
    words: "ENDPAPER, JACKET, SPINE, TITLE PAGE",
    lesson:
      "JACKET could mean clothing, yet pairing it with SPINE and TITLE PAGE proves the physical book theme.",
  },
  {
    color: "Purple",
    theme: "___ CASE",
    words: "PILLOW, SHOW, STAIR, SUIT",
    lesson:
      "Unrelated everyday nouns snap together once you place the missing word CASE after each tile.",
  },
];

const HOW_TO_PLAY_FAQ = [
  {
    question: "How to play Connections step by step as a complete beginner?",
    answer:
      "To learn how to play Connections, read all 16 words on the 4×4 grid, pick four words that share a hidden theme, and press Submit. Solve all four groups before using up your four allowed mistakes to win the daily board.",
  },
  {
    question: "How many mistakes are allowed when you play Connections?",
    answer:
      "You get four mistakes per puzzle. Each wrong four-word guess removes one dot from Mistakes Remaining; if you make a fourth mistake, the game ends and reveals the remaining categories.",
  },
  {
    question: "What does \"One away\" mean in how to play Connections?",
    answer:
      "\"One away\" means three of the four tiles you submitted belong to the same group and one tile does not. Instead of swapping a random word, re-read the grid to see whether a fifth decoy word belongs in that category.",
  },
  {
    question: "Do I have to solve the colors in order when learning how to play Connections?",
    answer:
      "No. You can submit the four groups in any order you like—yellow first for safety, or purple-to-yellow if you want to attempt a reverse rainbow challenge.",
  },
  {
    question: "Does the Shuffle button cost a mistake?",
    answer:
      "No. Shuffle is completely free and unlimited. Using Shuffle whenever you feel stuck is one of the easiest tips in how to play Connections.",
  },
  {
    question: "When does a new NYT Connections puzzle release each day?",
    answer:
      "A brand-new board goes live every day at 12:00 AM Eastern Time (ET), and every player worldwide receives the exact same 16-word puzzle.",
  },
  {
    question: "Where can I practice how to play Connections without waiting for tomorrow?",
    answer:
      "You can practice how to play Connections right away in our unlimited Practice Mode across 1,200+ past boards, or try Mini Connections and Connections for Kids for faster warm-ups.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  return constructMetadata({
    page: "HowToPlay",
    title: "How to Play Connections – NYT Rules, Colors & Winning Tips",
    exactTitle: true,
    description:
      "Learn how to play Connections step by step. Master NYT Connections rules, yellow-to-purple difficulty colors, One Away alerts, and red herring tips in this how to play Connections guide.",
    keywords: [
      "how to play connections",
      "how to play nyt connections",
      "connections rules",
      "nyt connections guide",
      "connections game rules",
      "connections tips",
    ],
    locale: locale as Locale,
    path: `/how-to-play-connections`,
    canonicalUrl: `/how-to-play-connections`,
  });
}

export default async function HowToPlayPage({ params }: { params: Params }) {
  await params;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "How to Play Connections",
            url: `${BASE_URL}/how-to-play-connections`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(HOW_TO_PLAY_FAQ)} />

      <header className="relative overflow-hidden rounded-2xl border border-blue-200/70 bg-gradient-to-br from-blue-50 via-white to-blue-50 p-6 sm:p-8 dark:border-blue-900/40 dark:from-zinc-900 dark:via-zinc-900 dark:to-blue-950/30">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-500" />
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Complete Rules &amp; Beginner Guide
            </span>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            How to Play Connections (NYT Rules &amp; Guide)
          </h1>
          <p className="mt-2 text-muted-foreground">
            Learn how to play Connections from scratch—understand the 16-word
            grid rules, what the four difficulty colors mean, how to read One
            Away alerts, and which habits help you win every day.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/connections-practice"
              className="rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Practice Unlimited Boards
            </Link>
            <Link
              href="/connections-hint-today"
              className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-blue-400"
            >
              Today&apos;s Connections Hint
            </Link>
            <Link
              href="/connections-patterns"
              className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-blue-400"
            >
              Study Common Patterns
            </Link>
          </div>
        </div>
      </header>

      <div className="mt-8 space-y-8">
        {/* Core Rules */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
            <Grid3X3 className="h-5 w-5 text-blue-500" />
            Basic Rules of How to Play Connections
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              NYT Connections is a daily word-association game from The New York
              Times. Every puzzle displays <strong>16 words</strong> inside a
              4×4 grid, and learning how to play Connections comes down to one
              clear goal: sort all sixteen tiles into{" "}
              <strong>four exact groups of four words</strong> that share a
              hidden theme.
            </p>
            <p>
              Each solved group flips into a colored banner revealing its
              official category title and difficulty color, moving from Yellow
              (easiest) through Green and Blue to Purple (hardest). You do not
              need to guess the colors in order—any valid four-word group works
              whenever you spot it.
            </p>
            <p>
              You are allowed up to <strong>four mistakes</strong> per board.
              Every wrong submission uses one mistake dot, though repeating an
              exact four-word combination you already tried triggers an
              &ldquo;Already guessed&rdquo; notice without costing an extra
              life. Understanding this rule early is essential in how to play
              Connections without panic.
            </p>
            <p>
              Three built-in controls help you work through the board:{" "}
              <strong>Shuffle</strong> scrambles remaining tiles for a fresh
              perspective, <strong>Deselect All</strong> clears your current
              picks, and <strong>Submit</strong> checks your four selected words
              once exactly four tiles are highlighted.
            </p>
          </div>
        </section>

        {/* Step-by-Step */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-foreground">
            How to Play Connections in Four Simple Steps
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Follow this repeatable four-step workflow every time you open a new
            board.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {STEP_BY_STEP.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-border bg-muted/20 p-4"
              >
                <span className="inline-block rounded-md bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Difficulty Levels */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Difficulty Colors in How to Play Connections
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Every daily puzzle includes exactly one group at each color tier,
            moving from literal definitions to clever wordplay:
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {DIFFICULTY_GROUPS.map((group) => (
              <div
                key={group.color}
                className="rounded-xl border border-border p-4"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-full ${group.bg}`} />
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${group.textBg}`}
                  >
                    {group.color} &middot; {group.label}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sample Walkthrough */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Sample 16-Word Walkthrough: How to Play Connections on a Real Grid
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Seeing how four overlapping rows untangle makes how to play
            Connections click right away. Here is how one complete board solves
            from yellow to purple:
          </p>
          <div className="mt-5 space-y-3">
            {WALKTHROUGH_ROWS.map((row) => (
              <div
                key={row.color}
                className="rounded-xl border border-border bg-muted/20 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                    {row.color} &middot; {row.theme}
                  </span>
                  <span className="font-mono text-xs font-bold text-foreground">
                    {row.words}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {row.lesson}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Strategies */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Winning Tips for How to Play Connections Better
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Once you know the rules of how to play Connections, these six habits
            separate consistent daily winners from four-mistake losses.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {STRATEGIES.map((strategy) => (
              <div
                key={strategy.title}
                className="rounded-xl border border-border p-4 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm dark:hover:border-blue-800"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    <strategy.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-foreground">
                    {strategy.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {strategy.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Common Beginner Mistakes */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Four Beginner Mistakes to Avoid Early
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            New players rarely lose because a word is obscure—they lose to four
            predictable habits that vanish once you know what to watch for.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              [
                "Submitting the First Four Matches You Spot",
                "If a grid shows five fruits or five colors, submitting the first four you tap is a 1-in-5 gamble. Leave ambiguous five-word sets untouched until another group claims the extra tile.",
              ],
              [
                "Ignoring Alternate Parts of Speech",
                "All-caps tiles hide capitalization and grammar clues. A tile like MARCH, SPRING, or READING can act as a verb, a proper noun, a place name, or an ordinary object depending on its three partners.",
              ],
              [
                "Panicking After a \"One Away\" Message",
                "Seeing \"One away\" often tempts newcomers into swapping tiles one by one until all four lives disappear. Pause, tap Deselect All, and verify whether your category label itself needs tightening.",
              ],
              [
                "Leaving Purple Unexamined After Winning",
                "Even if you clear the purple row automatically as your final four tiles, always read the revealed title. Studying those compound phrases and wordplay tricks builds instant intuition for tomorrow.",
              ],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="rounded-xl border border-amber-200/70 bg-amber-50/30 p-4 dark:border-amber-900/40 dark:bg-amber-950/10"
              >
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-foreground">
            How to Play Connections FAQ
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Answers to the most common beginner questions about how to play
            Connections, rules, and practice options.
          </p>
          <div className="mt-5 space-y-4">
            {HOW_TO_PLAY_FAQ.map((item) => (
              <div
                key={item.question}
                className="rounded-xl border border-border bg-muted/15 p-4"
              >
                <h3 className="font-heading text-sm font-bold text-blue-600 dark:text-blue-400">
                  {item.question}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-center text-white sm:p-8">
          <h2 className="font-heading text-2xl font-bold">
            Ready to Practice How to Play Connections?
          </h2>
          <p className="mt-2 text-blue-100">
            Put these rules into action right now—play unlimited archive boards
            or open today&apos;s puzzle with spoiler-free hints ready if you get
            stuck.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/connections-practice"
              className="rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-blue-700 transition-all hover:bg-blue-50"
            >
              Play Unlimited Practice
            </Link>
            <Link
              href="/connections-hint-today"
              className="rounded-xl border-2 border-white/30 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-white/10"
            >
              Today&apos;s Hints
            </Link>
            <Link
              href="/connections-hint"
              className="rounded-xl border-2 border-white/30 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-white/10"
            >
              Browse Archive
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
