import Link from "next/link";
import { WordResultLink } from "@/components/connections/lessons/WordResultLink";
import { LessonContents, LessonFigure, LessonPage, LessonTable } from "@/components/connections/lessons/LessonPage";
import { FlukeTimeline, NiceMeaningMap } from "@/components/connections/lessons/LessonDiagrams";
import styles from "@/components/connections/lessons/lessons.module.css";
import { getAllPuzzles } from "@/lib/connections-data";
import { normalizeArchiveWord } from "@/lib/connections-word-frequency";
import { faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import { LEVEL_COLORS } from "@/types/connections";

const path = "/connections-word-finder";
const image = "/images/connections-word-finder-bass.webp";
const examples = ["BASS", "NICE", "SPRING"];
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
type Params = Promise<{ locale: string }>;

const WORD_FINDER_FAQ = [
  {
    question: "How does this NYT Connections word finder search past puzzles?",
    answer:
      "This NYT Connections word finder scans every published board in the archive for an exact match to the tile you enter, then lists each puzzle number, date, and collapsible group answer.",
  },
  {
    question: "Can the Connections word finder look up multi-word tiles?",
    answer:
      "Yes. Type the full multi-word phrase printed on the tile—such as MASKED BALL or CALLING CARD—and the Connections word finder normalizes extra spaces and apostrophes automatically.",
  },
  {
    question: "Will using the NYT Connections word finder spoil the full puzzle?",
    answer:
      "No. Every match in this NYT Connections word finder keeps the category title and partner words hidden behind a Reveal toggle, so you can open the dated board or review one group without spoiling the rest.",
  },
  {
    question: "Why does a single word appear multiple times in the Connections word finder?",
    answer:
      "NYT Connections frequently recycles versatile words like BASS, SPRING, or LEAD under completely different meanings. The Connections word finder puts all past appearances side by side so you can compare how each puzzle used the tile.",
  },
  {
    question: "When should I use an NYT Connections word finder instead of a board solver?",
    answer:
      "Use an NYT Connections word finder when you remember one or two words and want to track down the exact past board or study word history. Use the full board solver when you have all sixteen tiles from a puzzle in front of you.",
  },
];

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Promise<{ word?: string | string[] }>;
}) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const rawWord = Array.isArray(query.word) ? query.word[0] : query.word;
  const hasWordParam = Boolean(rawWord && rawWord.trim());
  return constructMetadata({
    locale,
    page: "Word finder",
    path,
    canonicalUrl: path,
    title: "NYT Connections Word Finder – Search Past Puzzles",
    exactTitle: true,
    noIndex: hasWordParam,
    description:
      "Use our free NYT Connections word finder to look up any word or phrase across past boards. Find puzzle dates, reveal groups, and compare meanings with this Connections word finder.",
    keywords: [
      "NYT Connections word finder",
      "Connections word finder",
      "search past Connections puzzles by word",
      "Connections word lookup",
    ],
    images: [image],
  });
}

export default async function WordFinder({ searchParams }: {
  searchParams: Promise<{ word?: string | string[] }>;
}) {
  const { word } = await searchParams;
  const term = normalizeArchiveWord((Array.isArray(word) ? word[0] : word) || "") || "BASS";
  const boards = await getAllPuzzles();
  const matches = boards.flatMap(board => board.answers
    .filter(group => group.members.some(member => normalizeArchiveWord(member) === term))
    .map(group => ({ date: board.date, id: board.id, group })));

  const guide = (
    <article className={styles.article}>
      <LessonContents links={[
        ["bass", "The five BASS boards"],
        ["find-a-board", "Find a half-remembered puzzle"],
        ["nice", "NICE as a name"],
        ["spring", "The many jobs of SPRING"],
        ["compare", "Compare two results"],
        ["search-help", "Search tips"],
        ["faq", "Word finder FAQ"],
      ]}
        illustration={<LessonFigure file={image} alt="A freshwater bass beside a four-string bass guitar" caption="BASS can name the fish or the instrument. The other tiles decide which reading fits in the Connections word finder." />} />

      <h2 id="bass">How an NYT Connections word finder tracks one word across different groups</h2>
      <p>A tile keeps its spelling from one puzzle to the next, while the other three words decide which meaning applies. Running BASS through this NYT Connections word finder makes a great test because the same four letters even change sound.</p>
      <LessonTable caption="BASS across five archive boards in the Connections word finder" headers={["Puzzle", "Group", "Other tiles"]} rows={[
        [<Link key="171" href="/connections-hint/2023-11-29">#171</Link>, "Instruments", "HARP, HORN, ORGAN"],
        [<Link key="202" href="/connections-hint/2023-12-30">#202</Link>, "Heteronyms", "DOVE, DESERT, WIND"],
        [<Link key="289" href="/connections-hint/2024-03-26">#289</Link>, "Instruments", "BASSOON, HARP, RECORDER"],
        [<Link key="395" href="/connections-hint/2024-07-10">#395</Link>, "Fish", "FLUKE, PERCH, PIKE"],
        [<Link key="812" href="/connections-hint/2025-08-31">#812</Link>, "Heteronyms", "AXES, COORDINATE, DOES"],
      ]} />
      <p>Start with the clue you remember from playing and test it in the Connections word finder. If somebody read the tile aloud two ways, the heteronym rows narrow your choice to the December 2023 and August 2025 boards. If your strongest memory was the word PERCH, the fish row takes you straight to the puzzle you meant.</p>
      <h3>When pronunciation changes the answer</h3>
      <p>Say the fish name so it rhymes with “mass,” then the instrument so it rhymes with “face.” That switch earns BASS a place with DOVE in <Link href="/connections-hint/2023-12-30">#202</Link> and with DOES in <Link href="/connections-hint/2025-08-31">#812</Link>. Both groups are heteronyms you can spot quickly with an NYT Connections word finder.</p>
      <h3>Pick the right BASS board from a single memory</h3>
      <p>Suppose you remember a music puzzle with BASS and HARP. In the NYT Connections word finder, you can find both tiles together in two of these results. Open the groups one at a time. HORN and ORGAN complete the quartet in November 2023. BASSOON and RECORDER complete it in March 2024. Remembering even one of those instruments settles which puzzle you played.</p>
      <p>The two heteronym results reward a different memory. Perhaps someone at the breakfast table read WIND aloud as a breeze and another person heard it as the instruction on an old clock. That conversation points to puzzle #202. If the discussion was about whether DOES meant female deer or what somebody does, open #812.</p>
      <p>You can also stop at the dates returned by the Connections word finder. If you are sending a puzzle to someone who has never played it, follow the numbered link and share the dated board with its hints folded. Your friend gets the original challenge, and you avoid having to explain why four particular words belong together before they have even begun.</p>

      <h2 id="find-a-board">How to find a half-remembered puzzle with the Connections word finder</h2>
      <h3>Start with the tile you could quote</h3>
      <p>Imagine remembering a Beatles reference, something about bowling and a two-word place name. These memories have different jobs. The Beatles association helps you recall the lettering. Bowling is your memory of the solution. PENNY LANE is the actual tile and the strongest thing to type into this NYT Connections word finder. Open its dated result and look for the other words you recognize.</p>
      <p>If you remember KINGPIN as well, you have a second way to confirm the match. Look it up separately in the Connections word finder and compare puzzle dates. You can do this before revealing either category. Two remembered tiles appearing on the same day give you a much better lead than a general impression that the puzzle had something to do with music.</p>
      <h3>Use the smallest clue that distinguishes two dates</h3>
      <p>A useful detail can be surprisingly modest. For the two instrument groups above, “there was a keyboard instrument” is enough to identify the earlier board. “There was something my class learned to play at school” might bring RECORDER to mind and suggest the later one. Your clue can be personal as long as it leads back to something printed on the board.</p>
      <p>If the first result in the NYT Connections word finder feels familiar, take a moment to check a second tile. A category can recur years later. The date beside a result belongs to the edition that contained that exact tile, and the numbered link takes you back to the full set of sixteen. That is where you can check a neighboring group or a memorable red herring.</p>

      <h2 id="nice">Reading NICE as praise, a city and a sound in the NYT Connections word finder</h2>
      <NiceMeaningMap />
      <h3>What did you hear when you read the tile?</h3>
      <p>Read NICE as a reaction to good news. In <Link href="/connections-hint/2024-06-05">puzzle #360</Link>, COOL, SICK and SWEET can all serve as enthusiastic responses. The tone of voice brings the four together. A later board, <Link href="/connections-hint/2024-09-21">#468</Link>, puts NICE beside IMPRESSIVE, PROPS and WELL DONE. Imagine saying each one to a friend who just finished a difficult job.</p>
      <p>Now open <Link href="/connections-hint/2026-03-08">puzzle #1001</Link> from the Connections word finder list. LIMA, OSAKA and PHOENIX change how you read that same string of letters. Here Nice is the French city, pronounced roughly like “niece” in English. A puzzle board gives every tile capital letters, so the typography offers little help distinguishing an everyday adjective from a place name.</p>
      <h4>When both readings matter</h4>
      <p>In <Link href="/connections-hint/2025-04-02">puzzle #661</Link>, the partners are HERB, JOB and READING. Calling the group “French cities” would leave you with three awkward explanations. Try reading each tile once as an ordinary word and once as a proper name. JOB moves from employment to the Biblical name. READING can describe what you are doing or name an English town.</p>
      <p>Those three NYT Connections word finder results make a useful listening exercise. Ask a friend to read NICE aloud with its partners hidden. Then read out one partner from a group and let them try again. A change in pronunciation may settle the city example. For the praise examples, the sound stays put and the speaker’s intention does the work.</p>

      <h2 id="spring">How SPRING changes jobs across the NYT Connections word finder archive</h2>
      <div className={styles.spread}>
        <LessonFigure file="/images/word-history-spring.webp" alt="Water rises from rocks beside a coiled metal watch spring and gear" caption="A water source in #104 becomes a mechanical part in #931. The Connections word finder tracks every meaning of SPRING." />
        <div>
          <h3>Trace a noun from a landscape to a machine</h3>
          <p>In <Link href="/connections-hint/2023-09-23">puzzle #104</Link>, FOUNTAIN, TAP and WELL are companions for SPRING. Think of places from which water flows. In <Link href="/connections-hint/2024-03-31">#294</Link>, the companions become MINERAL, STILL and TAP. Water still matters, but the question has changed. These are descriptions you might encounter when choosing water to drink. A familiar companion like TAP can survive the change in category.</p>
          <p>Open <Link href="/connections-hint/2024-05-04">#328</Link> through the NYT Connections word finder and picture a lock taken apart on a workbench. The other pieces include a CYLINDER, a PIN and a TUMBLER. Here you could pick up the spring with your fingers. In <Link href="/connections-hint/2025-04-21">#680</Link>, a corkscrew and a piece of fusilli invite you to trace that same coil in the air. The physical object is familiar, while the relevant feature has shifted to its shape.</p>
        </div>
      </div>
      <h3>Try the tile as a verb</h3>
      <p>Another set in the Connections word finder places SPRING beside BOUND, LEAP and VAULT. Put “over the puddle” after each word and imagine the motion. You can use that little sentence to find <Link href="/connections-hint/2023-12-10">puzzle #182</Link> again. It also explains why saving a label like “spring means a season” would tell you very little about this board.</p>
      <h4>What a missing partner can supply</h4>
      <p>FUNKY, POPCORN, RUBBER and SPRING look peculiar side by side until you add CHICKEN after each. A spring chicken supplies an age expression, a rubber chicken suggests a comedy prop, and popcorn chicken belongs on a menu. All four complete the same blank in <Link href="/connections-hint/2026-03-02">puzzle #995</Link>. The absent word explains the solution, while SPRING is the exact term that finds this appearance in an NYT Connections word finder.</p>

      <h2 id="compare">How to compare two Connections word finder results</h2>
      <h3>Follow one companion into another puzzle</h3>
      <FlukeTimeline />
      <p>Take FLUKE from the fish group in #395 and run it through the NYT Connections word finder on its own. In <Link href="/connections-hint/2025-05-19">puzzle #708</Link>, FLIPPER and BLUBBER point to the body of a whale. MELON looks strange until you recognize another anatomical term in that context. A memory of “something in the ocean” could describe both dates, but the companion words separate a list of fish from parts of an animal.</p>
      <p>You can take that comparison one step further in <Link href="/connections-hint/2025-12-17">#920</Link>. Cover the first letter of FLUKE and LUKE remains. LABEL leaves ABEL, MADAM leaves ADAM, and TRUTH leaves RUTH. Someone recalling the Biblical theme might naturally search for LUKE. To recover this particular tile through the Connections word finder, the initial F matters. The puzzle number is a handy bookmark once you have found it.</p>
      <h3>Recognize a repeated set even when its title changes</h3>
      <p>COMB, GEAR, SAW and ZIPPER appear together in <Link href="/connections-hint/2023-09-04">#85</Link> and <Link href="/connections-hint/2024-12-12">#550</Link>. Both groups depend on teeth. Searching COMB in this NYT Connections word finder and seeing nearly the same result twice is an accurate reflection of the archive. Open the full boards to identify which one contains the other twelve tiles you remember.</p>
      <p>Try a small challenge before opening another result. Can you find an appearance of COMB where it names an action? Imagine searching every inch of a field, then look for three other verbs that could describe a careful search. <Link href="/connections-hint/2024-10-14">Puzzle #491</Link> lets you check your prediction. The everyday hair tool supplies the spelling, but changing its part of speech gets you to the explanation.</p>

      <h3>Does a word’s history in the NYT Connections word finder predict its next group?</h3>
      <p>A list of appearances from the Connections word finder can give you ideas to test. With LEAD, two useful starting points are the heavy metal and the verb meaning to guide. In <Link href="/connections-hint/2023-07-16">puzzle #35</Link>, IRON, TIN and ZINC support the metal reading. In <Link href="/connections-hint/2023-11-16">#158</Link>, DIRECT, GUIDE and STEER all tell someone how to get somewhere or how to take charge. You can test those readings against a new board without opening an answer.</p>
      <p>A third result shows the limit of that approach. In <Link href="/connections-hint/2024-05-10">#334</Link>, a dog owner could take a LEAD on a walk. Try the metal and the verb here and neither helps explain why COLLAR, HALTER and HARNESS belong together. Spotting two of those companions is enough to send you looking for a piece of equipment.</p>
      <h4>Make a note you can test on another day</h4>
      <p>Choose two appearances in the NYT Connections word finder and write one short question beside each. For the metal, ask whether the other three tiles could be entries on a periodic table. For the walking equipment, ask whether you could reasonably use each item when taking a dog outside. Both questions let a future board supply fresh evidence. A note that simply says “try LEAD with TIN again” works on far fewer puzzles.</p>
      <p>If you share your finding, include the puzzle number and the partner that changed your mind. “Look at LEAD beside HALTER in #334” gives another player a precise place to start. They can decide how much of the answer to reveal, then return to this NYT Connections word finder and investigate a different appearance themselves.</p>

      <h2 id="search-help">What can I look up in this NYT Connections word finder?</h2>
      <LessonTable caption="Choose a lookup from the clue you remember" headers={["You remember", "Use", "Try this"]} rows={[
        ["A tile or a phrase", <a key="finder" href="#word">Connections word finder</a>, "Enter MASKED BALL in full."],
        ["An approximate date", <Link key="archive" href="/connections-hint">Date archive</Link>, "Browse the month you played."],
        ["A word you see often", <Link key="rankings" href="/most-common-connections-words">Word frequency rankings</Link>, "Compare repeat counts by year and color."],
        ["The full grid", <Link key="solver" href="/connections-solver">Board solver</Link>, "Enter the sixteen tiles together."],
      ]} />
      <h3>Search a whole tile in the Connections word finder</h3>
      <p>Enter the word or multiword phrase as it appeared on the board. Uppercase and lowercase both work inside this NYT Connections word finder. A result records the group on that date, so keep its name folded if you want to replay the puzzle.</p>
      <p>Typing masked ball with extra spaces between the words still finds MASKED BALL. Typing BALL finds appearances of BALL as a complete tile. If a phrase contained a hyphen, keep it. Curly and straight apostrophes are treated alike, so you can copy a tile from a message without retyping its apostrophe.</p>
      <h3>What should I do with an empty result?</h3>
      <p>When the NYT Connections word finder returns zero matches, first ask whether your memory is of a printed word, a category title or a word you supplied to complete a phrase. If it is a title, go back to one of its four examples. If it is a word you said aloud, check whether a sound-alike was on the board. Even a singular ending can distinguish two tiles, so try the exact form you remember seeing.</p>
      <h3>Find a board another way</h3>
      <p>Have all sixteen words? The <Link href="/connections-solver">Connections solver</Link> can match the board alongside this Connections word finder. If you remember when you played, <Link href="/connections-hint">browse puzzles by date</Link>.</p>

      <h2 id="faq">NYT Connections Word Finder FAQ</h2>
      {WORD_FINDER_FAQ.map((item) => (
        <div key={item.question}>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </div>
      ))}
    </article>
  );
  return <LessonPage parent={{ label: "Puzzle archive", path: "/connections-hint" }}
    title="NYT Connections Word Finder" path={path} tone="archive"
    guidePreview={{ file: "/images/word-history-spring.webp", label: "The meanings of SPRING", anchor: "spring" }}
    intro="Remember a word but forgot the puzzle? Use this NYT Connections word finder to search exact tiles across past boards and uncover every group connection."
    guide={guide}>
    <JsonLd data={faqPageSchema(WORD_FINDER_FAQ)} />
    <section className={styles.panel} aria-label="NYT Connections word finder search">
      <form action={path} method="get">
        <label htmlFor="word" className="font-semibold">Search the Connections word finder by exact tile or phrase</label>
        <div className={styles.search}>
          <input key={term} id="word" name="word" type="search" defaultValue={word ? term : ""} placeholder="Try BASS or MASKED BALL" required />
          <button className={styles.primary}>Find word</button>
        </div>
      </form>
      <div className={styles.examples}>Try a word in the Connections word finder:
        {examples.map(example => <Link key={example} prefetch={false} scroll={false} rel="nofollow" href={path + "?word=" + example}>{example}</Link>)}
      </div>
      <div className={styles.results}>
        <h2 className="break-words">{term} · {matches.length} {matches.length === 1 ? "appearance" : "appearances"}</h2>
        {matches.length ? <ul>{matches.map(({ date, id, group }) => <li key={date + group.level}>
          <div className={styles.resultRow}>
            <WordResultLink date={date} id={id} />
            <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
          </div>
          <details key={term}><summary>Reveal group for #{id}</summary>
            <p><strong className="capitalize">{LEVEL_COLORS[group.level]} group</strong> · {group.group}</p>
            <p>{group.members.join(" · ")}</p>
          </details>
        </li>)}</ul> : <p className="mt-2">No exact tile matched in {boards.length.toLocaleString("en-US")} boards in this NYT Connections word finder. Check the spelling or try the full phrase printed on the tile.</p>}
      </div>
    </section>
  </LessonPage>;
}
