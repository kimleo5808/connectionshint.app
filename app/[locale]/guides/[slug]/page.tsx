import { BASE_URL } from "@/config/site";
import { getGuideBySlug, GUIDE_SLUGS, GUIDES } from "@/data/guides";
import { Locale, LOCALES } from "@/i18n/routing";
import { Link as I18nLink } from "@/i18n/routing";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import { ArrowLeft, BookOpen, Clock, GraduationCap } from "lucide-react";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = Promise<{ locale: string; slug: string }>;

function getStudySurfaces(slug: string) {
  if (slug === "category-types") {
    return [
      {
        href: "/connections-categories",
        title: "Category Explorer",
        description: "Browse real historical NYT Connections categories grouped by theme.",
      },
      {
        href: "/connections-patterns",
        title: "Pattern Library",
        description: "Drill fill-in-the-blank, wordplay, and common trap structures.",
      },
      {
        href: "/most-common-connections-words",
        title: "Most Common Words",
        description: "See which tiles repeat most often across 1,200+ archived boards.",
      },
      {
        href: "/connections-word-finder",
        title: "Word Finder",
        description: "Look up any word to see every past category it belonged to.",
      },
      {
        href: "/connections-practice",
        title: "Play Unlimited Practice",
        description: "Test these category types on 1,275+ free past Connections boards.",
      },
      {
        href: "/connections-categories/sports",
        title: "Sports Category Archive",
        description: "Study real sports-themed groups and cross-league decoys.",
      },
      {
        href: "/connections-printable",
        title: "Printable Connections Sheets",
        description: "Print clean 4x4 word boards for offline practice or classrooms.",
      },
      {
        href: "/connections-maker",
        title: "Custom Puzzle Maker",
        description: "Build your own 4x4 categories and share a playable board link.",
      },
    ];
  }

  if (slug === "common-mistakes") {
    return [
      {
        href: "/connections-patterns/common-traps",
        title: "Common Traps",
        description: "See how one-away boards create believable fake groups.",
      },
      {
        href: "/connections-difficulty",
        title: "Difficulty Guide",
        description: "Understand why some boards stay sticky even with good habits.",
      },
      {
        href: "/connections-hint",
        title: "Archive Review",
        description: "Practice on real historical puzzles after reading the guide.",
      },
    ];
  }

  if (slug === "why-so-hard" || slug === "advanced-techniques") {
    return [
      {
        href: "/connections-difficulty",
        title: "Difficulty Guide",
        description: "Study the site's difficulty framework and hardest recent boards.",
      },
      {
        href: "/connections-patterns/wordplay",
        title: "Wordplay Pattern Page",
        description: "Focus on boards that stop behaving like normal topic matches.",
      },
      {
        href: "/connections-patterns/fill-in-the-blank",
        title: "Fill-in-the-Blank Pattern Page",
        description: "Train phrase recognition on boards where the wording stays hidden.",
      },
    ];
  }

  return [
    {
      href: "/connections-patterns",
      title: "Pattern Library",
      description: "Learn the main category styles that repeat across the archive.",
    },
    {
      href: "/connections-difficulty",
      title: "Difficulty Guide",
      description: "See what actually makes a board hard once the obvious group is gone.",
    },
    {
      href: "/connections-hint",
      title: "Archive Review",
      description: "Use real past puzzles to practice the ideas from this guide.",
    },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return constructMetadata({
    page: "Guide",
    title: guide.metaTitle,
    exactTitle: true,
    description: guide.description,
    keywords: guide.keywords,
    locale: locale as Locale,
    path: `/guides/${slug}`,
    canonicalUrl: `/guides/${slug}`,
  });
}

export default async function GuidePage({ params }: { params: Params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedGuides = GUIDES.filter((g) => g.slug !== slug).slice(0, 3);
  const studySurfaces = getStudySurfaces(slug);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Guides", url: `${BASE_URL}/guides` },
          { name: guide.title, url: `${BASE_URL}/guides/${slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: guide.metaTitle,
          description: guide.description,
          image: `${BASE_URL}/og.png`,
          author: {
            "@type": "Organization",
            name: "Connections Hint",
            url: BASE_URL,
          },
          publisher: {
            "@type": "Organization",
            name: "Connections Hint",
            logo: { "@type": "ImageObject", url: `${BASE_URL}/logo.png` },
          },
          datePublished: "2025-01-10",
          dateModified: "2026-12-12",
          learningResourceType: "Tutorial",
          educationalLevel:
            guide.level === "beginner"
              ? "Beginner"
              : guide.level === "advanced"
                ? "Advanced"
                : "Intermediate",
          inLanguage: "en-US",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${BASE_URL}/guides/${slug}`,
          },
        }}
      />
      {guide.faqs && guide.faqs.length > 0 && (
        <JsonLd data={faqPageSchema(guide.faqs)} />
      )}

      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <I18nLink
          href="/guides"
          prefetch={false}
          className="flex items-center gap-1 transition-colors hover:text-blue-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Guides
        </I18nLink>
        <span>/</span>
        <span className="text-foreground">{guide.title}</span>
      </nav>

      {/* Header */}
      <header className="relative overflow-hidden rounded-2xl border border-blue-200/70 bg-gradient-to-br from-blue-50 via-white to-blue-50 p-6 sm:p-8 dark:border-blue-900/40 dark:from-zinc-900 dark:via-zinc-900 dark:to-blue-950/30">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-500" />
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Guide
            </span>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            {guide.icon} {guide.title}
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            {guide.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
              <GraduationCap className="h-3.5 w-3.5" />
              {guide.levelLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
          </div>
        </div>
      </header>

      {/* Table of Contents */}
      <nav className="mt-6 rounded-xl border border-blue-100 bg-card p-5 dark:border-blue-900/40">
        <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          In This Guide
        </h2>
        <ul className="mt-3 space-y-1.5">
          {guide.sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-foreground transition-colors hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 dark:hover:text-blue-400"
              >
                <span>{section.icon}</span>
                <span>{section.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Quick-reference matrix for our top-performing Category Types guide */}
      {slug === "category-types" && (
        <section
          aria-label="Connections category types quick reference"
          className="mt-8 rounded-2xl border border-blue-200/70 bg-card p-5 shadow-sm dark:border-blue-900/40 sm:p-6"
        >
          <h2 className="font-heading text-xl font-bold text-foreground">
            Quick Reference: NYT Connections Category Types by Color Tier
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Use this cheat sheet to match what you see on the 4&times;4 grid against the five recurring NYT Connections category families.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="py-2.5 pr-4 font-semibold">Color Tier</th>
                  <th className="py-2.5 pr-4 font-semibold">Most Common Category Types</th>
                  <th className="py-2.5 pr-4 font-semibold">Typical NYT Examples</th>
                  <th className="py-2.5 font-semibold">Fastest Way to Spot</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-amber-600 dark:text-amber-400">Yellow</td>
                  <td className="py-3 pr-4 text-foreground">Direct Synonyms &amp; Basic Taxonomies</td>
                  <td className="py-3 pr-4 text-muted-foreground">WET WEATHER (Hail, Rain, Sleet, Snow)</td>
                  <td className="py-3 text-muted-foreground">Group identical parts of speech first</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-emerald-600 dark:text-emerald-400">Green</td>
                  <td className="py-3 pr-4 text-foreground">Functional Sets &amp; Narrower Topics</td>
                  <td className="py-3 pr-4 text-muted-foreground">THINGS WITH TEETH (Comb, Gear, Saw, Zipper)</td>
                  <td className="py-3 text-muted-foreground">Check shared action, location, or trait</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-blue-600 dark:text-blue-400">Blue</td>
                  <td className="py-3 pr-4 text-foreground">Pop Culture, Trivia &amp; Lateral Links</td>
                  <td className="py-3 pr-4 text-muted-foreground">NBA TEAMS / CLUE CHARACTERS / MAGAZINES</td>
                  <td className="py-3 text-muted-foreground">Test proper nouns &amp; secondary meanings</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-purple-600 dark:text-purple-400">Purple</td>
                  <td className="py-3 pr-4 text-foreground">Fill-in-the-Blank, Homophones &amp; Wordplay</td>
                  <td className="py-3 pr-4 text-muted-foreground">___ LIGHT / BIG CATS MINUS FIRST LETTER</td>
                  <td className="py-3 text-muted-foreground">Ignore meaning; test phrases, spelling &amp; sounds</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
            <I18nLink
              href="/connections-practice"
              prefetch={false}
              className="rounded-full bg-blue-600 px-3.5 py-1.5 text-white transition-colors hover:bg-blue-700"
            >
              Drill These Types in Practice Mode &rarr;
            </I18nLink>
            <I18nLink
              href="/connections-categories"
              prefetch={false}
              className="rounded-full border border-border bg-background px-3.5 py-1.5 text-foreground transition-colors hover:border-blue-400"
            >
              Browse All Historical Categories
            </I18nLink>
            <I18nLink
              href="/connections-practice/purple-groups"
              prefetch={false}
              className="rounded-full border border-border bg-background px-3.5 py-1.5 text-foreground transition-colors hover:border-purple-400"
            >
              Purple Wordplay Drill
            </I18nLink>
          </div>
        </section>
      )}

      {/* Content Sections */}
      <div className="mt-8 space-y-10">
        {guide.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-foreground">
              <span>{section.icon}</span>
              {section.title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {section.content}
            </p>

            {section.subsections && (
              <div className="mt-5 space-y-4">
                {section.subsections.map((sub, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-blue-100/80 bg-card p-5 dark:border-blue-900/30"
                  >
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {sub.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {sub.content}
                    </p>
                    {sub.items && (
                      <ul className="mt-3 space-y-1.5">
                        {sub.items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* FAQ */}
      {guide.faqs && guide.faqs.length > 0 && (
        <section id="faq" className="mt-12 scroll-mt-24">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            {guide.faqHeading ?? "Frequently Asked Questions"}
          </h2>
          <div className="mt-5 space-y-4">
            {guide.faqs.map((item) => (
              <div
                key={item.question}
                className="rounded-xl border border-blue-100/80 bg-card p-5 dark:border-blue-900/30"
              >
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Guides */}
      <div className="mt-12 rounded-2xl border border-blue-100 bg-card p-6 dark:border-blue-900/40">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Study This Next
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Use this guide as the concept layer, then jump into the archive and
          pattern pages to practice on real boards.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {studySurfaces.map((item) => (
            <I18nLink
              key={item.href}
              href={item.href}
              prefetch={false}
              className="group rounded-xl border border-blue-100 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-blue-900/40 dark:hover:border-blue-700/60"
            >
              <h3 className="font-heading text-sm font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </I18nLink>
          ))}
        </div>
      </div>

      <div className="mt-12 border-t border-blue-100 pt-8 dark:border-blue-900/40">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Related Guides
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {relatedGuides.map((g) => (
            <I18nLink
              key={g.slug}
              href={`/guides/${g.slug}`}
              prefetch={false}
              className="group rounded-xl border border-blue-100 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-blue-900/40 dark:hover:border-blue-700/60"
            >
              <div className="text-2xl">{g.icon}</div>
              <h3 className="mt-2 font-heading text-sm font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {g.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                {g.description}
              </p>
            </I18nLink>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-center text-white">
        <h2 className="font-heading text-xl font-bold">
          Ready to practice?
        </h2>
        <p className="mt-1 text-sm text-blue-100">
          Apply these strategies to today&apos;s puzzle!
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <I18nLink
            href="/connections-hint-today"
            prefetch={false}
            className="rounded-xl bg-white px-5 py-2 text-sm font-bold text-blue-700 transition-all hover:bg-blue-50"
          >
            Today&apos;s Hints
          </I18nLink>
          <I18nLink
            href="/connections-practice"
            prefetch={false}
            className="rounded-xl border-2 border-white/30 px-5 py-2 text-sm font-bold text-white transition-all hover:bg-white/10"
          >
            Play Unlimited Archive
          </I18nLink>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const slug of GUIDE_SLUGS) {
      params.push({ locale, slug });
    }
  }
  return params;
}
