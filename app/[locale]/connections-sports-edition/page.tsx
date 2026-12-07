import { notFound } from "next/navigation";
import SportsConnectionsGame from "@/components/connections/SportsConnectionsGame";
import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { editionDate } from "@/lib/puzzle-archive.mjs";
import { sportsNumber } from "@/lib/sports-archive.mjs";
import {
  getLatestSportsPuzzle,
  getRecentSportsPuzzles,
  getSportsPuzzleByDate,
} from "@/lib/sports-data";
import {
  breadcrumbSchema,
  faqPageSchema,
  JsonLd,
} from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import dayjs from "dayjs";
import {
  Flame,
  Lightbulb,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string }>;

const STRATEGY_TIPS = [
  {
    title: "Think Across Sports Domains",
    icon: Target,
    description:
      "NYT Connections Sports Edition categories frequently bridge multiple leagues rather than staying inside one game. A row might pair Guard (basketball), Forward (soccer/hockey), Wing (hockey), and Striker (soccer). Always scan across sports first when solving Connections Sports Edition.",
  },
  {
    title: "Watch for Cross-Sport Traps",
    icon: Zap,
    description:
      "Versatile tiles like Eagle (golf score or NFL team) and Match (tennis, soccer, boxing) create classic Connections Sports Edition red herrings. Never lock a word into one sport until you have checked every alternate sports reading on the board.",
  },
  {
    title: "Team Mascots Carry Double Meanings",
    icon: Flame,
    description:
      "In NYT Connections Sports Edition, team names often hide literal categories: Bears (animals), Reds (colors), or Packers (occupations). Check whether four franchises share a non-league trait before grouping by conference or city.",
  },
  {
    title: "Track Jersey Numbers, Venues & Scoring",
    icon: Trophy,
    description:
      "Iconic jersey numbers, stadium nicknames, and scoring slang appear regularly in Connections Sports Edition. When four tiles hint at statistics or positions, test whether they share a narrow rule rather than a broad league.",
  },
];

const SPORTS_COLOR_TIERS = [
  {
    tier: "Yellow · Straightforward Sports Sets",
    border: "border-yellow-300/70 dark:border-yellow-700/50",
    badge: "bg-yellow-100 text-yellow-900 dark:bg-yellow-900/40 dark:text-yellow-300",
    detail:
      "Direct sports taxonomies such as MLB teams, tennis Grand Slams, or basketball positions. Clearing yellow early in NYT Connections Sports Edition removes four tiles and clarifies cross-sport overlaps.",
  },
  {
    tier: "Green · Moderate League & Rule Terms",
    border: "border-emerald-300/70 dark:border-emerald-700/50",
    badge: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-300",
    detail:
      "Slightly narrower sports actions, gear, or penalty calls. Green groups in Connections Sports Edition often share one crossover word with yellow, so count all five candidates before submitting.",
  },
  {
    tier: "Blue · Tricky Trivia & Cross-League Links",
    border: "border-blue-300/70 dark:border-blue-700/50",
    badge: "bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-300",
    detail:
      "Championship venues, Hall of Fame nicknames, or multi-sport slang. Blue is where Connections Sports Edition rewards recognizing less obvious links across football, golf, baseball, and soccer.",
  },
  {
    tier: "Purple · Challenging Sports Wordplay",
    border: "border-purple-300/70 dark:border-purple-700/50",
    badge: "bg-purple-100 text-purple-900 dark:bg-purple-900/40 dark:text-purple-300",
    detail:
      "Fill-in-the-blank sports phrases, athlete surnames that double as common nouns, or hidden team names. Purple drives peak difficulty in NYT Connections Sports Edition—save it for last when eight words remain.",
  },
];

const SPORTS_CATEGORIES = [
  {
    type: "Team Name & Mascot Themes",
    description:
      "A staple of NYT Connections Sports Edition: grouping franchises by what their mascots literally represent—animals (Bears, Eagles, Dolphins), colors (Reds, Blues), or jobs (Packers, Steelers). Spotting the literal meaning beats the league trap.",
    examples: "BEARS, EAGLES, DOLPHINS, TIGERS → Animals (not just pro franchises)",
  },
  {
    type: "Cross-Sport Terminology",
    description:
      "Words shared by several sports under distinct meanings drive many Connections Sports Edition boards. Set works in tennis and volleyball; Drive works in golf, basketball, and football.",
    examples: "SET, MATCH, SERVE, ACE → Tennis terms",
  },
  {
    type: "Athlete Surnames & Wordplay",
    description:
      "Surnames of iconic players that double as everyday English words—Rice, Green, Young, Brown—appear often in NYT Connections Sports Edition purple categories.",
    examples: "RICE, BROWN, GREEN, YOUNG → Common words / athlete surnames",
  },
  {
    type: "Equipment, Gear & Venues",
    description:
      "Dual-meaning gear like Club (golf stick or soccer team) and Bat (baseball gear or animal) gives Connections Sports Edition editors endless ways to plant believable decoys.",
    examples: "CLUB, IRON, WEDGE, DRIVER → Golf clubs",
  },
];

const FAQ_ITEMS = [
  {
    question: "What is NYT Connections Sports Edition?",
    answer:
      "NYT Connections Sports Edition is the daily sports-themed edition of Connections produced with The Athletic. Just like classic Connections, you sort 16 tiles into four color-coded groups of four, but every clue, trap, and category in Connections Sports Edition draws from the world of sports.",
  },
  {
    question: "How does Connections Sports Edition differ from classic NYT Connections?",
    answer:
      "The 4×4 grid and four-mistake rule stay identical, yet NYT Connections Sports Edition focuses exclusively on sports vocabulary—teams, players, positions, stats, venues, and sports idioms—creating tighter cross-sport overlaps.",
  },
  {
    question: "Can I play archived NYT Connections Sports Edition boards here?",
    answer:
      "Yes. Alongside today's playable board, you can browse our Connections Sports Edition archive to replay over 780 past sports puzzles by date and review every category breakdown.",
  },
  {
    question: "When does a new Connections Sports Edition puzzle release?",
    answer:
      "A fresh NYT Connections Sports Edition puzzle releases daily at midnight Eastern Time (ET). Check the date banner above the board to see whether you are playing today's live edition or a selected archive board.",
  },
  {
    question: "Do I need deep sports trivia to solve NYT Connections Sports Edition?",
    answer:
      "General sports familiarity helps, yet wordplay still decides many Connections Sports Edition puzzles. Recognizing mascot meanings, compound sports phrases, and multi-sport terms often solves purple groups without niche stats knowledge.",
  },
  {
    question: "Why do I get \"One away\" so often in Connections Sports Edition?",
    answer:
      "Cross-sport red herrings are built into nearly every NYT Connections Sports Edition grid—five tiles may look like NBA franchises or golf terms when one belongs to a purple wordplay set. Shuffle the grid and count every candidate before guessing.",
  },
  {
    question: "Where can I play NYT Connections Sports Edition?",
    answer:
      "You can play today's NYT Connections Sports Edition board right on this page, explore past dates in our Connections Sports Edition archive, or visit The Athletic and NYT Games.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  const latest = await getLatestSportsPuzzle();
  const shortDate = latest ? dayjs(latest.date).format("MMM D, YYYY") : null;

  return constructMetadata({
    page: "SportsEdition",
    title: shortDate
      ? `NYT Connections Sports Edition (${shortDate}): Play, Hints & Archive`
      : "NYT Connections Sports Edition Today: Play, Hints & Archive",
    exactTitle: true,
    description:
      "Play today's NYT Connections Sports Edition board free, explore spoiler-free Connections Sports Edition strategy tips, and replay 780+ past Sports Edition puzzles by date.",
    keywords: [
      "NYT Connections Sports Edition",
      "connections sports edition",
      "connections sports edition answers",
      "connections sports edition hints",
      "nyt connections sports",
      "nyt sports connections",
    ],
    locale: locale as Locale,
    path: `/connections-sports-edition`,
    canonicalUrl: `/connections-sports-edition`,
  });
}

export default async function ConnectionsSportsEditionPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { date } = await searchParams;
  const [sportsPuzzle, recentSports] = await Promise.all([
    date ? getSportsPuzzleByDate(date) : getLatestSportsPuzzle(),
    getRecentSportsPuzzles(8),
  ]);
  if (date && !sportsPuzzle) notFound();
  const isToday = sportsPuzzle?.date === editionDate();
  const number = sportsPuzzle ? sportsNumber(sportsPuzzle.date) : null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 grid-bg">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "NYT Connections Sports Edition",
            url: `${BASE_URL}/connections-sports-edition`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Header */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
          <span className="text-lg">⚽</span>
          <span>NYT Connections Sports Edition</span>
          {sportsPuzzle && (
            <>
              <span className="mx-1">&middot;</span>
              <span>
                {dayjs(sportsPuzzle.date).format("MMMM D, YYYY")}
                {number && ` · #${number}`}
              </span>
            </>
          )}
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          NYT Connections Sports Edition
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Play today&apos;s NYT Connections Sports Edition board right here.
          Sort 16 sports-related tiles into four color-coded categories, watch
          for cross-sport red herrings, or replay past Connections Sports
          Edition boards by date.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href={
              date && sportsPuzzle
                ? `/connections-sports-edition/archive?month=${sportsPuzzle.date.slice(0, 7)}`
                : "/connections-sports-edition/archive"
            }
            rel={date && sportsPuzzle ? "nofollow" : undefined}
            className="rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Browse Connections Sports Edition Archive
          </Link>
          <Link
            href="/connections-hint-today"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Classic Connections
          </Link>
          <Link
            href="/connections-practice"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Practice Mode
          </Link>
          <Link
            href="/connections-categories/sports"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-700 dark:hover:text-blue-400"
          >
            Sports Categories
          </Link>
        </div>
      </header>

      {/* Game Area — dark themed like NYT Athletic */}
      {sportsPuzzle ? (
        <section className="rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-8 mb-8 shadow-sm">
          <h2 className="text-center font-heading text-lg font-bold text-white mb-1">
            {isToday
              ? "Play Today's NYT Connections Sports Edition"
              : "Play an Archived Connections Sports Edition Board"}
          </h2>
          <p className="text-center text-xs text-slate-400 mb-1">
            {dayjs(sportsPuzzle.date).format("MMMM D, YYYY")}
          </p>
          <SportsConnectionsGame
            key={sportsPuzzle.date}
            groups={sportsPuzzle.answers}
          />
        </section>
      ) : (
        <section className="rounded-2xl border border-slate-700 bg-slate-900 p-8 mb-8 shadow-sm text-center">
          <span className="text-4xl mb-4 block">🏟️</span>
          <h2 className="font-heading text-lg font-bold text-white mb-2">
            NYT Connections Sports Edition Guide
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            A verified Connections Sports Edition board is currently
            unavailable. Explore the strategy guide below or play classic
            Connections.
          </p>
          <Link
            href="/connections-hint-today"
            className="mt-4 inline-block rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Play Classic Connections →
          </Link>
        </section>
      )}

      {/* Recent Sports Puzzles */}
      {recentSports.length > 0 && (
        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm mb-8">
          <h2 className="font-heading text-base font-bold text-foreground mb-3">
            Recent Connections Sports Edition Puzzles
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
            {recentSports.map((p) => (
              <Link
                key={p.date}
                href={`/connections-sports-edition?date=${p.date}`}
                rel="nofollow"
                className="rounded-lg border border-border p-3 text-center text-sm font-medium text-blue-600 hover:underline"
              >
                {dayjs(p.date).format("MMM D, YYYY")}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── SEO Content ── */}

      {/* Strategy Tips */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          NYT Connections Sports Edition Strategy Guide
        </h2>
        <p className="mt-2 text-muted-foreground">
          Winning consistently at Connections Sports Edition calls for a
          cross-league mindset. Use these four sports-specific habits before
          submitting your first quartet.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {STRATEGY_TIPS.map((tip) => (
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

      {/* Four Color Tiers */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Four Difficulty Colors in Connections Sports Edition
        </h2>
        <p className="mt-2 text-muted-foreground">
          Every NYT Connections Sports Edition grid follows the same
          yellow-to-purple difficulty ladder as the classic game, adapted to
          sports trivia and wordplay.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SPORTS_COLOR_TIERS.map((item) => (
            <div
              key={item.tier}
              className={`rounded-xl border ${item.border} bg-card p-5`}
            >
              <span
                className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-bold ${item.badge}`}
              >
                {item.tier}
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What Is Sports Edition */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          What Is NYT Connections Sports Edition?
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            NYT Connections Sports Edition launched as a dedicated daily spin-off
            of Connections tailored to sports fans. The core mechanics stay
            identical—16 tiles, four groups of four, and four allowed
            mistakes—yet every tile on a Connections Sports Edition grid links
            to athletics, leagues, venues, or sports slang.
          </p>
          <p>
            What makes NYT Connections Sports Edition uniquely tricky is dense
            cross-sport overlap. A single word regularly spans three or four
            sports: &ldquo;Drive&rdquo; fits golf, basketball, and football;
            &ldquo;Match&rdquo; fits tennis, soccer, and boxing; &ldquo;Birdie&rdquo;
            or &ldquo;Eagle&rdquo; bridge golf scores and mascots. Connections
            Sports Edition thrives on turning those shared terms into convincing
            five-word traps.
          </p>
          <p>
            The four color tiers match classic NYT Connections—yellow is most
            direct and purple is trickiest. In NYT Connections Sports Edition,
            purple groups frequently hinge on athlete surnames that double as
            ordinary words, franchises grouped by literal mascot meanings, or
            fill-in-the-blank sports idioms that only click after clearing the
            easier rows.
          </p>
        </div>
      </section>

      {/* How It Differs */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How Connections Sports Edition Differs from Classic Connections
        </h2>
        <div className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-3 bg-muted/30 p-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <span>Aspect</span>
            <span className="text-center">Classic Connections</span>
            <span className="text-center">Connections Sports Edition</span>
          </div>
          {[
            ["Vocabulary", "Any English words", "Sports-related vocabulary only"],
            ["Knowledge needed", "General & pop culture", "Multi-sport awareness"],
            ["Common traps", "Double-meaning words", "Cross-sport term overlaps"],
            ["Purple group", "Wordplay & phrasing", "Sports wordplay & hidden links"],
            ["Target audience", "Word puzzle fans", "Sports & puzzle fans"],
            ["Archive depth", "1,200+ classic boards", "780+ archived sports boards"],
          ].map(([aspect, classic, sports]) => (
            <div
              key={aspect}
              className="grid grid-cols-3 border-t border-border p-3 text-sm"
            >
              <span className="font-medium text-foreground">{aspect}</span>
              <span className="text-center text-muted-foreground">
                {classic}
              </span>
              <span className="text-center text-muted-foreground">
                {sports}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Common Category Types */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Common NYT Connections Sports Edition Category Types
        </h2>
        <p className="mt-2 text-muted-foreground">
          These four recurring themes show up week after week across Connections
          Sports Edition boards. Learning them cuts down on one-away guesses.
        </p>
        <div className="mt-6 space-y-4">
          {SPORTS_CATEGORIES.map((cat) => (
            <div
              key={cat.type}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-heading text-base font-bold text-foreground mb-2">
                {cat.type}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground mb-3">
                {cat.description}
              </p>
              <div className="rounded-lg bg-muted/30 px-4 py-2.5 text-xs font-medium text-muted-foreground">
                Example: {cat.examples}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Who Should Play */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Who Enjoys This Daily Sports Variant Most?
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-100 bg-card p-5 dark:border-emerald-900/30">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Sports Fans Who Love Word Games
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              If you follow multiple leagues and enjoy daily word puzzles,
              this daily sports board turns your athletic vocabulary into a
              rewarding daily challenge.
            </p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/30">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Classic NYT Connections Solvers
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Already finished today&apos;s classic puzzle? The athletic spin-off
              gives you a fresh second 4×4 board where your elimination and
              pattern habits transfer immediately.
            </p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-card p-5 dark:border-amber-900/30">
            <h3 className="font-heading text-sm font-bold text-foreground mb-2">
              Casual Viewers &amp; Trivia Learners
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Deep stats knowledge is optional—many groups reward spotting
              wordplay, literal mascots, and everyday equipment names rather
              than obscure box-score trivia.
            </p>
          </div>
        </div>
      </section>

      {/* Cross-Sport Walkthrough */}
      <section className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Untangle Cross-Sport Overlaps Step by Step
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            The biggest difference between winning on your first try and burning
            all four mistakes on a sports grid is slowing down when familiar
            terms cluster together. Suppose a grid shows EAGLE, BIRDIE, FALCON,
            HAWK, IRON, DRIVER, PUTTER, and WEDGE. At a glance, four birds and
            four golf clubs appear obvious—yet EAGLE works both as a golf score,
            a bird of prey, and an NFL franchise from Philadelphia.
          </p>
          <p>
            Before clicking Submit, scan every remaining tile for hidden links
            such as league cities, championship trophies, Hall of Fame last
            names, or dual-meaning verbs like &ldquo;pitch,&rdquo;
            &ldquo;strike,&rdquo; &ldquo;serve,&rdquo; and &ldquo;check.&rdquo;
            Checking whether five tiles share one league theme tells you
            immediately that one word is acting as bait for a blue or purple
            category.
          </p>
          <p>
            Whenever you hit a &ldquo;One away&rdquo; alert, step back and test
            each tile in a different sport entirely. Does &ldquo;love&rdquo;
            mean zero in tennis or an NBA forward&apos;s surname? Does
            &ldquo;heat&rdquo; mean a track qualifying race or Miami&apos;s
            basketball franchise? Running that two-second cross-league check
            before every guess protects your streak across even the trickiest
            weekend boards.
          </p>
          <p>
            Once you finish today&apos;s grid, spend thirty seconds reviewing
            any category that surprised you, then open an archived date from
            last month to see how recurring sports phrasing, nickname sets, and
            equipment overlaps reappear across the calendar.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white sm:p-8">
        <h2 className="font-heading text-lg font-bold">
          Want More After NYT Connections Sports Edition?
        </h2>
        <p className="mt-2 text-sm text-blue-100">
          Switch to today&apos;s classic Connections puzzle, replay 780+ boards
          in the Connections Sports Edition archive, or train in unlimited
          practice mode.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/connections-hint-today"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Classic Connections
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
          NYT Connections Sports Edition FAQ
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Quick answers about playing Connections Sports Edition, archive
          replays, and daily release times.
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
          Explore More
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/connections-hint-today", title: "Classic Hints", desc: "Today's regular puzzle", icon: Lightbulb },
            { href: "/connections-categories/sports", title: "Sports Categories", desc: "Sports in the archive", icon: Target },
            { href: "/connections-practice", title: "Practice Mode", desc: "Unlimited puzzles", icon: Sparkles },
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
