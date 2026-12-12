import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonContents, LessonFigure, LessonPage, LessonTable } from "@/components/connections/lessons/LessonPage";
import { GuessPatterns } from "@/components/connections/lessons/LessonDiagrams";
import { SwapComparison } from "@/components/connections/lessons/SwapComparison";
import { OneAwayDemo } from "@/components/connections/lessons/OneAwayDemo";
import styles from "@/components/connections/lessons/lessons.module.css";
import { getPuzzleByDate } from "@/lib/connections-data";
import { JsonLd, faqPageSchema } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import { LOCALES } from "@/i18n/routing";

const path = "/guides/connections-one-away";
const image = "/images/connections-one-away-bee-and-lemon.webp";

const ONE_AWAY_FAQ = [
  {
    question: "What does Connections One Away mean in NYT Connections?",
    answer: "In NYT Connections, One Away means exactly three of your four selected words belong to the same hidden category and one word belongs to a different group. Connections One Away does not reveal which tile is the outsider or which color group you nearly solved.",
  },
  {
    question: "Does getting Connections One Away count as a mistake?",
    answer: "Yes. Every NYT Connections One Away message deducts one of your four mistakes just like a plain miss. The only guess that costs zero mistakes is repeating a four-tile combination you already submitted earlier.",
  },
  {
    question: "What does getting Connections One Away twice mean?",
    answer: "If you swap one tile and see Connections One Away twice, either the three stationary words are the true trio (and both swapped tiles are outsiders), or two stationary words plus both swapped tiles belong to the group while the third stationary word is the real outsider.",
  },
  {
    question: "Can one guess be NYT Connections One Away from two categories at once?",
    answer: "No. Because every tile belongs to exactly one category, a four-word submission can contain at most one trio (3+1). A 2+2 split triggers a plain miss with no Connections One Away banner.",
  },
  {
    question: "What is the best strategy after seeing Connections One Away with one life left?",
    answer: "Stop swapping randomly. First check whether you can solve another untouched category to shrink the board. When only eight tiles remain, inspect the four unselected words—they are also Connections One Away from their own group, which often exposes the mismatch instantly.",
  },
];

export function generateStaticParams() {
  return LOCALES.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return constructMetadata({ locale, page: "One Away", path, canonicalUrl: path,
    title: "Connections One Away – What It Means & How to Solve It",
    exactTitle: true,
    description: "Learn what NYT Connections One Away means with an interactive demo. Test tile swaps, decode getting Connections One Away twice, and protect your final mistake.",
    keywords: ["Connections one away", "NYT Connections one away", "what does one away mean in NYT Connections", "Connections one away twice"], images: [image] });
}

export default async function OneAwayPage() {
  const board = await getPuzzleByDate("2026-11-18");
  if (!board) notFound();
  const guide = (
    <article className={styles.article}>
      <LessonContents links={[["bee-guess", "Read the first guess"], ["count", "When the banner triggers"], ["twice", "Connections One Away twice"], ["other-board", "Three archive traps"], ["last-life", "Survive with one mistake left"], ["quiz", "Test your logic"], ["faq", "Connections One Away FAQ"]]}
        illustration={<LessonFigure file={image} alt="A bee hovering over honeycomb beside a yellow lemon" caption="Honeycomb and a lemon both suggest yellow, triggering a classic near-miss trap." />} />
      <h2 id="bee-guess">Why did this guess trigger NYT Connections One Away?</h2>
      <p>HONEY, BUZZ, COMB and YELLOW all bring a bee to mind, which is why the guess earns a Connections One Away banner. To decode NYT Connections One Away here, finish the exact same sentence with each tile: a bee produces honey, a buzz and comb. The sentence breaks down at yellow.</p>
      <h3>Why YELLOW feels right</h3>
      <p>YELLOW describes how a bee looks rather than what a bee makes. Elsewhere on the board it fits a lemon alongside JUICY, OVOID and SOUR. A convincing association often creates near misses when one word has a sharper home elsewhere.</p>
      <h4>Which swap resolves the group?</h4>
      <p>Replacing YELLOW with VENOM completes the four things bees produce. Test the swap in our interactive demo above, or view the full board from <Link href="/connections-hint/2026-11-18">puzzle #1256</Link>.</p>
      <h2 id="count">Which combinations trigger NYT Connections One Away?</h2>
      <GuessPatterns />
      <h3>Count membership across the four groups</h3>
      <p>Think of your four tiles as four seats at a table. Whenever three seats belong to one answer group and the fourth belongs elsewhere, the game flashes NYT Connections One Away. You get the exact same prompt regardless of tile order—selection sequence never hints which word to drop.</p>
      <p>Take JUICY, SOUR, YELLOW and HONEY on this board. Three describe a lemon while HONEY belongs with bee products. That guess triggers the exact same Connections One Away message even though it targets a different category. Only group membership drives the feedback.</p>
      <h3>What does a miss without the banner tell you?</h3>
      <p>Try HONEY, COMB, SOUR and YELLOW. Honey and comb belong to bees while sour and yellow belong to lemons. Because you hold two pairs instead of a trio, the game shows a plain miss with no NYT Connections One Away banner—valuable proof that no three tiles in your hand share a category.</p>
      <p>A plain miss can also draw one word from every group. DIJON, FRENCH, HONEY and YELLOW sound great for mustard, yet DIJON is a French city, FRENCH precedes FRY, HONEY comes from bees and YELLOW describes a lemon. Seeing no near-miss alert saves you from chasing a four-way red herring.</p>
      <h4>Can one guess be close to two groups at once?</h4>
      <p>No. Every tile has only one seat in the answer key. Being NYT Connections One Away from two categories simultaneously would require six tiles in a four-tile guess. Even if a word feels flexible, the game evaluates every submission strictly against each tile&apos;s single assigned group.</p>

      <h2 id="twice">What if you get Connections One Away twice?</h2>
      <LessonTable caption="Compare single-tile swaps after a near miss" headers={["Swap", "Feedback", "What changed"]} rows={[
        ["YELLOW → SOUR", "One away", "All three bee tiles stay in the hand."],
        ["HONEY → VENOM", "One away", "A new bee tile replaces an old one."],
        ["BUZZ → DIJON", "Miss", "The bee trio loses a member."],
        ["YELLOW → VENOM", "Solved", "All four tiles name things bees produce."],
      ]} />
      <h3>Keep track of the word you changed</h3>
      <p>Replace YELLOW with SOUR in the opening guess. HONEY, BUZZ and COMB still match, so you get Connections One Away twice. That repeated alert alone does not confirm whether you kept the right three or swapped two correct tiles.</p>
      <h3>Test the three tiles you kept</h3>
      <p>Reset the demo and replace HONEY with VENOM. Again you see Connections One Away twice—this time because BUZZ, COMB and VENOM match while YELLOW remains the outsider. A newly added tile can be completely correct even when the banner repeats.</p>
      <h3>Two logical explanations for repeating the banner</h3>
      <p>Write down the three stationary tiles and the two swapped tiles whenever you hit Connections One Away twice. Case 1: all three stationary words form the true trio and both swapped tiles are outsiders. Case 2: only two stationary words belong together, both swapped tiles fit them, and the third stationary word is the hidden outsider.</p>
      <p>Notice the mathematical bonus hidden in that pattern: if two guesses differ by a single tile and both earn NYT Connections One Away, they point to the exact same category. Knowing both guesses target one group keeps you from wandering across unrelated themes.</p>
      <h4>What happens when the banner disappears?</h4>
      <p>Reset to HONEY, BUZZ, COMB and YELLOW, then swap BUZZ for DIJON. Dropping from Connections One Away to a plain miss proves something concrete: BUZZ belonged to the original trio you just broke. Losing the banner locks BUZZ in as a confirmed member of that group.</p>
      <p>That deduction works even before you know the category name. Keep the removed tile marked as confirmed, compare the remaining three tiles, and never swap two tiles at once—changing two words destroys the controlled comparison.</p>

      <h2 id="other-board">Three archive Connections One Away traps</h2>
      <div className={styles.spread}>
        <LessonFigure file="/images/one-away-sub.webp" alt="A navy submarine and a long submarine sandwich shown side by side" caption="In puzzle #33, SUB triggers a classic trap between boats and sandwiches." />
        <div>
          <h3>A submarine sails into the sandwich group</h3>
          <p>In <Link href="/connections-hint/2023-07-14">puzzle #33</Link>, FERRY, TUG, YACHT and SUB look like four vessels—and trigger NYT Connections One Away. JUNK (a sailing vessel) completes the boats while SUB joins CLUB, CUBAN and MELT as sandwiches.</p>
          <p>A sharper definition of SUB alone cannot resolve this overlap because SUB truly means submarine. Testing both candidate rows together proves that moving SUB to sandwiches and bringing JUNK to boats solves all eight words cleanly.</p>
        </div>
      </div>
      <h3>A computer lends a file to the wrong quartet</h3>
      <p>In <Link href="/connections-hint/2025-11-27">puzzle #900</Link>, DESKTOP, DOCUMENTS, DOWNLOADS and FILES seem bulletproof—yet return Connections One Away. FILES belongs with DRILLS, ROUTERS and SAWS as workshop tools, leaving MUSIC to complete default computer folders.</p>
      <p>This board rewards tighter labels. “Things on a computer” is too loose; “names of default folders” immediately explains why MUSIC beats FILES.</p>
      <h3>Bowling hides a five-way overlap</h3>
      <p>Consider ALLEY, BALL, PIN and SPARE in <Link href="/connections-hint/2023-09-20">puzzle #101</Link>. Even a lifelong bowler gets Connections One Away here because SPARE joins BACKUP, COPY and EXTRA while LANE finishes bowling. Whenever five valid candidates collide, look outside the group to break the tie.</p>

      <h2 id="last-life">How to survive Connections One Away with one mistake left</h2>
      <h3>Give the least certain tile a second home</h3>
      <p>When facing NYT Connections One Away on your final life, inspect the tile requiring the longest explanation. Saying “bees produce honey, buzz and comb” flows naturally, whereas YELLOW shifts from output to appearance—pointing straight toward the lemon group.</p>
      <p>On overlap boards, your most obvious word often causes the miss. Put SUB or SPARE into a totally different sentence and scan the remaining tiles for partners that fit that alternate meaning.</p>
      <h3>Compare two repairs before submitting either</h3>
      <p>Write down your near-miss four, then test two single-tile replacements on paper. Favor the repair that both sharpens the target quartet and leaves a clean home for the word you evicted. If both repairs look tied, solve an unrelated category first to clear four tiles without risking your final guess.</p>
      <h3>With eight tiles left, examine the other four</h3>
      <SwapComparison />
      <p>Once two groups are solved, eight tiles remain. Put your Connections One Away guess (HONEY, BUZZ, COMB, YELLOW) on the left and the four unselected tiles (JUICY, OVOID, SOUR, VENOM) on the right. Whenever the left four are three-of-four, the right four are mathematically three-of-four as well.</p>
      <p>Reading the unselected four aloud often exposes the outsider twice as fast—VENOM jumps out beside JUICY, OVOID and SOUR immediately. Swapping VENOM and YELLOW repairs both groups in one move, turning an endgame Connections One Away scare into a clean win.</p>

      <h2 id="quiz">Can you predict these three outcomes?</h2>
      <div className={styles.quiz}>
      <h3>How many of these words name French cities?</h3>
      <p>Consider CANNES, DIJON, NICE and FRENCH. Counting actual cities gives three, triggering NYT Connections One Away. Replacing FRENCH with TOURS finishes the quartet even though TOURS looks like an English travel noun in all caps.</p>
      <h3>What happens when a second lemon word enters?</h3>
      <p>Start with HONEY, BUZZ, COMB and SOUR, then replace COMB with YELLOW. With two bee products and two lemon traits, the near-miss banner disappears—confirming that COMB belonged to the original bee trio.</p>
      <h3>Can “fry” change meaning between tiles?</h3>
      <p>Group DEEP, FRENCH, SMALL and VOCAL. Placing “fry” after each word completes four valid phrases despite shifting meanings, solving the purple group cleanly on the first try.</p>
      </div>
      <p>Put these NYT Connections One Away rules to work on <Link href="/connections-practice">full Connections practice boards</Link>, or explore more overlap traps in our <Link href="/connections-patterns/common-traps">common Connections traps guide</Link>.</p>

      <h2 id="faq">Connections One Away FAQ</h2>
      {ONE_AWAY_FAQ.map(({ question, answer }) => (
        <div key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </div>
      ))}
    </article>
  );
  return <LessonPage parent={{ label: "Puzzle guides", path: "/guides" }} path={path} tone="swap"
    guidePreview={{ file: "/images/one-away-sub.webp", label: "The submarine trap", anchor: "other-board" }}
    title="What Does NYT Connections One Away Mean?"
    intro="Connections One Away means three of your four selected words belong to the same group, leaving you to pinpoint which tile to swap."
    guide={guide}>
    <JsonLd data={faqPageSchema(ONE_AWAY_FAQ)} />
    <OneAwayDemo groups={board.answers} />
  </LessonPage>;
}
