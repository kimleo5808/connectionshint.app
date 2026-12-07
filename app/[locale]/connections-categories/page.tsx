import { BASE_URL } from "@/config/site";
import { CATEGORY_THEMES, getThemeStats } from "@/data/categories";
import { Locale, LOCALES } from "@/i18n/routing";
import { getAllPuzzles, getPuzzleCount } from "@/lib/connections-data";
import {
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  ArrowRight,
  Brain,
  FolderOpen,
  Grid3X3,
  Lightbulb,
  Search,
  Sparkles,
  Tag,
  Target,
  TrendingUp,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

const FAQ_ITEMS = [
  {
    question: "What are NYT Connections categories?",
    answer:
      "Every daily grid hides four NYT Connections categories of four words each. These Connections categories span everything from literal topics like food, animals, and sports to structural wordplay such as fill-in-the-blank phrases and hidden words.",
  },
  {
    question: "How does this NYT Connections categories explorer classify past puzzles?",
    answer:
      "Our NYT Connections categories explorer scans every archived category label and its four member words for domain signals—such as movies, music, geography, or science—so you can study real Connections categories grouped by theme.",
  },
  {
    question: "Which NYT Connections categories appear most frequently?",
    answer:
      "Food and drink, pop culture, nature, and everyday actions lead our NYT Connections categories count because those vocabularies contain rich double meanings that create compelling red herrings.",
  },
  {
    question: "How does studying Connections categories improve my daily win rate?",
    answer:
      "Reviewing past NYT Connections categories builds pattern intuition. Once you see how food words double as colors or movie titles, you spot decoy traps inside Connections categories before wasting guesses.",
  },
  {
    question: "Why do some puzzles appear under multiple NYT Connections categories?",
    answer:
      "A single board contains four distinct groups—for example, a yellow food set, a green sports set, a blue movie set, and a purple wordplay set—so one edition naturally belongs to several Connections categories at once.",
  },
  {
    question: "Which Connections categories are usually placed in the purple tier?",
    answer:
      "Wordplay, fill-in-the-blank phrases, homophones, and hidden-word Connections categories dominate the purple tier, whereas direct topic NYT Connections categories typically anchor yellow and green.",
  },
  {
    question: "Where can I practice specific NYT Connections categories interactively?",
    answer:
      "Open any theme card in this NYT Connections categories explorer to review matching archive boards, or jump to Practice Mode and Purple Groups Drill to test your speed on live 4×4 grids.",
  },
];

const RECOGNITION_TIPS = [
  {
    title: "Count Candidate Words Before Locking In",
    description:
      "Whenever you spot one of the classic NYT Connections categories—like food or colors—count every matching tile on the board. If six words fit, two are red herrings belonging to other Connections categories.",
    icon: Search,
  },
  {
    title: "Test Secondary Meanings Early",
    description:
      "Almost every tricky tile is chosen because it straddles two Connections categories. Before committing a word, ask whether it also functions as a verb, proper name, or idiom.",
    icon: Lightbulb,
  },
  {
    title: "Favor Specific Over Broad Themes",
    description:
      "Between a broad label (\"animals\") and a sharper rule (\"animals that are also verbs\"), NYT Connections categories almost always reward the tighter, more specific grouping.",
    icon: Target,
  },
  {
    title: "Pivot from Topic to Wordplay Late",
    description:
      "Most boards pair two or three topic-based NYT Connections categories with one structural purple set. Once literal groups are gone, scan for compound blanks, prefixes, and sound-alikes.",
    icon: Brain,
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
    page: "Categories",
    title: "NYT Connections Categories Explorer – Every Theme Analyzed",
    exactTitle: true,
    description: `Explore NYT Connections categories across ${count}+ archived puzzles. Use this NYT Connections categories explorer to study Connections categories by theme, trap density, and color.`,
    keywords: [
      "NYT Connections categories explorer",
      "NYT Connections categories",
      "connections categories",
      "nyt connections category types",
      "connections group themes",
      "connections category analysis",
    ],
    locale: locale as Locale,
    path: `/connections-categories`,
    canonicalUrl: `/connections-categories`,
  });
}

export default async function ConnectionsCategoriesPage({
  params,
}: {
  params: Params;
}) {
  await params;
  const allPuzzles = await getAllPuzzles();
  const totalCount = allPuzzles.length;

  const themeStats = CATEGORY_THEMES.map((theme) => ({
    theme,
    ...getThemeStats(allPuzzles, theme),
  })).sort((a, b) => b.puzzleCount - a.puzzleCount);

  const topThemes = themeStats.slice(0, 5);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "NYT Connections Categories Explorer",
            url: `${BASE_URL}/connections-categories`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Header */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
          <Grid3X3 className="h-4 w-4" />
          <span>NYT Connections Categories Explorer</span>
          <span className="mx-1">&middot;</span>
          <span>{CATEGORY_THEMES.length} Themes</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          NYT Connections Categories Explorer
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Browse NYT Connections categories across{" "}
          {totalCount.toLocaleString()}+ archived puzzles. Use this NYT
          Connections categories explorer to study recurring Connections
          categories, common traps, and winning strategies for every theme.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/connections-hint-today"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Today&apos;s Puzzle
          </Link>
          <Link
            href="/connections-practice"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Practice Mode
          </Link>
          <Link
            href="/connections-difficulty"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Difficulty Guide
          </Link>
          <Link
            href="/connections-patterns"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Pattern Library
          </Link>
        </div>
      </header>

      {/* Theme Grid — Primary section */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-8 mb-8 shadow-sm">
        <h2 className="font-heading text-xl font-bold text-foreground mb-1 text-center">
          Browse All NYT Connections Categories by Theme
        </h2>
        <p className="text-center text-sm text-muted-foreground mb-6">
          Open any theme in this NYT Connections categories explorer for
          matching boards, strategies, and traps
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {themeStats.map(({ theme, puzzleCount, groupCount }) => (
            <Link
              key={theme.slug}
              href={`/connections-categories/${theme.slug}`}
              className="group rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:hover:border-blue-700/60"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{theme.icon}</span>
                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">
                    {theme.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {puzzleCount} puzzles &middot; {groupCount} groups
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                {theme.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── SEO Content ── */}

      {/* Most Common Categories */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Most Frequent NYT Connections Categories in the Archive
        </h2>
        <p className="mt-2 text-muted-foreground">
          Ranked across every published edition, these top five Connections
          categories appear most often and shape how NYT editors build overlap.
        </p>
        <div className="mt-6 space-y-3">
          {topThemes.map(({ theme, puzzleCount, groupCount }, index) => (
            <div
              key={theme.slug}
              className={`rounded-xl border-l-4 ${theme.accent} border border-border bg-card p-5`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-muted-foreground">
                  #{index + 1}
                </span>
                <span className="text-xl">{theme.icon}</span>
                <div className="flex-1">
                  <h3 className="font-heading text-base font-bold text-foreground">
                    {theme.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Found in {puzzleCount} puzzles ({groupCount} total groups)
                  </p>
                </div>
                <Link
                  href={`/connections-categories/${theme.slug}`}
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
                >
                  Explore →
                </Link>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {theme.strategyIntro.slice(0, 200)}...
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Recognize Categories Faster */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Recognize Connections Categories Faster
        </h2>
        <p className="mt-2 text-muted-foreground">
          Speed comes from recognizing NYT Connections categories cleanly rather
          than rushing guesses. Apply these four habits across every theme in
          this NYT Connections categories explorer.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {RECOGNITION_TIPS.map((tip) => (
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

      {/* Category Difficulty Breakdown */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How NYT Connections Categories Map to Difficulty Colors
        </h2>
        <p className="mt-2 text-muted-foreground">
          Different Connections categories consistently land in distinct color
          tiers. Topic-based NYT Connections categories dominate yellow and
          green, whereas structural wordplay drives blue and purple.
        </p>
        <div className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-4 bg-muted/30 p-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <span className="col-span-2">Category Type</span>
            <span className="text-center">Typical Color</span>
            <span className="text-center">Trap Density</span>
          </div>
          {[
            { label: "Direct Topic (animals, countries)", color: "🟡 Yellow / 🟢 Green", trap: "Low" },
            { label: "Specific Topic (90s films, Olympic sports)", color: "🟢 Green / 🔵 Blue", trap: "Medium" },
            { label: "Named Sets (parts of, types of)", color: "🟢 Green / 🔵 Blue", trap: "Medium" },
            { label: "Cultural References (pop culture, brands)", color: "🔵 Blue / 🟣 Purple", trap: "High" },
            { label: "Fill-in-the-Blank (___ word)", color: "🔵 Blue / 🟣 Purple", trap: "High" },
            { label: "Wordplay (hidden, prefix, homophone)", color: "🟣 Purple", trap: "Very High" },
          ].map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-4 border-t border-border p-3 text-sm"
            >
              <span className="col-span-2 font-medium text-foreground">
                {row.label}
              </span>
              <span className="text-center text-muted-foreground">
                {row.color}
              </span>
              <span className="text-center text-muted-foreground">
                {row.trap}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Why Categories Matter */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Why Studying NYT Connections Categories Improves Your Streak
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Every board is ultimately a classification puzzle: sixteen tiles
            must divide cleanly into four NYT Connections categories with zero
            leftovers. Difficulty emerges because versatile words fit multiple
            plausible Connections categories at once.
          </p>
          <p>
            Spending ten minutes inside this NYT Connections categories explorer
            reveals which domains editors favor and how they construct overlap.
            A player who has reviewed dozens of food or movie Connections
            categories immediately spots when a familiar term is acting as bait
            for a purple wordplay group.
          </p>
          <p>
            Rather than memorizing past answers, studying NYT Connections
            categories builds rapid pattern recognition—helping you shift from
            hopeful guessing to deliberate elimination on every daily board.
          </p>
          <p>
            Pair this NYT Connections categories explorer with our{" "}
            <Link
              href="/connections-patterns"
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
            >
              Pattern Library
            </Link>{" "}
            and{" "}
            <Link
              href="/connections-difficulty"
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
            >
              Difficulty Guide
            </Link>{" "}
            to cover both subject-based Connections categories and structural
            purple traps.
          </p>
          <p>
            One practical way to study is picking a single domain that tripped
            you up earlier this week—such as music, geography, or pop culture—and
            opening five archived editions from that theme page. Notice how
            editors rarely put four obscure terms in the same row; instead, they
            pair two unmistakable anchors with two crossover words that look
            tempting beside another theme on the grid.
          </p>
          <p>
            Over time, you begin recognizing those anchor-and-decoy pairings in
            seconds. When a familiar word like &ldquo;PEACH,&rdquo;
            &ldquo;JAVA,&rdquo; or &ldquo;MERCURY&rdquo; appears on a fresh
            board, you automatically check whether it belongs to fruit, coffee,
            planets, mythology, programming languages, or car brands before
            committing a single guess. That habit—comparing every competing
            domain across all sixteen tiles—is the fastest route from erratic
            solves to a steady multi-week streak.
          </p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mt-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white sm:p-8">
        <h2 className="font-heading text-lg font-bold">
          Test Your Eye for NYT Connections Categories
        </h2>
        <p className="mt-2 text-sm text-blue-100">
          Jump into unlimited Practice Mode or open today&apos;s board to apply
          what you learned in this NYT Connections categories explorer.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/connections-practice"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Practice Mode
          </Link>
          <Link
            href="/connections-hint-today"
            className="rounded-lg border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-700"
          >
            Today&apos;s Puzzle
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground text-center">
          NYT Connections Categories Explorer FAQ
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Quick answers on how Connections categories are grouped, analyzed, and
          mapped to difficulty colors.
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
          Explore More
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/connections-practice",
              title: "Practice Mode",
              desc: "Play unlimited puzzles",
              icon: Sparkles,
            },
            {
              href: "/connections-difficulty",
              title: "Difficulty Guide",
              desc: "See what makes puzzles hard",
              icon: TrendingUp,
            },
            {
              href: "/connections-patterns",
              title: "Pattern Library",
              desc: "Structural patterns analysis",
              icon: Tag,
            },
            {
              href: "/connections-hint",
              title: "Full Archive",
              desc: "Browse every past puzzle",
              icon: FolderOpen,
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
