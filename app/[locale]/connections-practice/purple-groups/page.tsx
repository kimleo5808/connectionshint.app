import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonContents, LessonFigure, LessonPage, LessonTable } from "@/components/connections/lessons/LessonPage";
import { GoldenPhrases, HiddenEndings } from "@/components/connections/lessons/LessonDiagrams";
import { PurpleDrill } from "@/components/connections/lessons/PurpleDrill";
import styles from "@/components/connections/lessons/lessons.module.css";
import { purpleLessons } from "@/data/connections/purple-drills";
import { getPuzzleByDate } from "@/lib/connections-data";
import { JsonLd, faqPageSchema } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import { LOCALES } from "@/i18n/routing";

const path = "/connections-practice/purple-groups";
const image = "/images/connections-purple-group-bowling.webp";

const PURPLE_FAQ = [
  {
    question: "What makes NYT Connections purple groups the hardest category?",
    answer: "NYT Connections purple groups rely on wordplay rather than literal definitions. Instead of synonyms or shared topics, Connections purple groups commonly use fill-in-the-blank phrases, hidden words at the starts or ends of tiles, homophones, letter additions or removals, and anagrams.",
  },
  {
    question: "How do I practice finding Connections purple groups first?",
    answer: "Use the interactive drill above to train specifically on NYT Connections purple groups across real 16-word archive boards. Filter by hidden endings, shared phrases, sound-alikes, or letter changes, or switch to the mixed set to diagnose Connections purple groups cold.",
  },
  {
    question: "Why should I look at the strangest tile first when hunting purple groups?",
    answer: "An unusual two-word phrase, odd spelling, or oddly specific noun rarely fits a straightforward yellow synonym set. Starting with that outlier helps you spot Connections purple groups before wasting guesses on red-herring overlaps.",
  },
  {
    question: "What are the most common patterns in NYT Connections purple groups?",
    answer: "Across past NYT Connections purple groups, fill-in-the-blank phrases (such as GOLDEN ___ or ___ HORSE) appear most often, followed by hidden words inside tiles, homophones and rhymes, single-letter swaps or removals, and full-word anagrams.",
  },
  {
    question: "How does solving Connections purple groups first help with Reverse Rainbow?",
    answer: "A Reverse Rainbow requires submitting purple, blue, green, and yellow in strict descending order. Building reliable pattern recognition on NYT Connections purple groups lets you lock in the trickiest quartet first while all 16 tiles are still visible.",
  },
];

export function generateStaticParams() {
  return LOCALES.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return constructMetadata({ locale, page: "Purple groups", path, canonicalUrl: path,
    title: "NYT Connections Purple Groups – Free Wordplay Practice",
    exactTitle: true,
    description: "Practice NYT Connections purple groups on real 16-word boards. Spot hidden words, sound-alikes, shared phrases, and letter changes in Connections purple groups.",
    keywords: ["NYT Connections purple groups", "Connections purple groups", "purple groups", "purple Connections practice"], images: [image] });
}

export default async function PurplePracticePage() {
  const boards = await Promise.all(purpleLessons.map(lesson => getPuzzleByDate(lesson.date)));
  const drills = purpleLessons.flatMap((lesson, index) => {
    const board = boards[index];
    return board ? [{ ...lesson, board }] : [];
  });
  if (!drills.length) notFound();
  const guide = (
    <article className={styles.article}>
      <LessonContents links={[["spot", "Spot Connections purple groups"], ["endings", "Hidden endings in purple groups"], ["phrases", "Shared phrases"], ["sound", "Sound-alike purple groups"], ["letters", "Letter changes & anagrams"], ["choice", "Choose between purple groups"], ["faq", "Purple groups FAQ"]]}
        illustration={<LessonFigure file="/images/purple-meaning-of-keys.webp" alt="Piano keys, a brass key and a pair of islands connected by a bridge" caption="In NYT Connections purple groups like puzzle #8, the word “keys” connects a piano, a locksmith and Florida." />} />
      <h2 id="spot">How to spot NYT Connections purple groups</h2>
      <p>To spot NYT Connections purple groups quickly, pick a tile that feels unusually specific. A two-word name, an odd spelling or a word with several pronunciations gives you something concrete to test against the rest of the board when hunting Connections purple groups.</p>
      <h3>Look at word endings in Connections purple groups</h3>
      <p>Start at the last letter and read back until you have a short word. Try that on another tile. In many NYT Connections purple groups, the hidden endings have different lengths and still share one clean theme.</p>
      <details><summary>Open the worked example from puzzle #1255</summary>
        <div className={styles.spread}>
          <div>
            <h4>How VALLEY hides ALLEY</h4>
            <p>VALLEY looks like a landform. Cover the V and you get ALLEY. Now look at the ends of KINGPIN, MASKED BALL and PENNY LANE. PIN, BALL, LANE and ALLEY all belong in a bowling set—a classic example of Connections purple groups.</p>
            <p>Try saying each whole phrase first, then just its ending. PENNY LANE can pull you toward music until you hear LANE on its own.</p>
          </div>
          <LessonFigure file={image} alt="A purple bowling ball rolling along a lane toward white pins" caption="Pin, ball, lane and alley are the four words hidden at the ends of these tiles in Connections purple groups." />
        </div>
      </details>
      <h3>Test both sides of a shared phrase</h3>
      <p>Say a possible partner word before each tile, then after it. In fill-in-the-blank Connections purple groups, all four phrases need to work in the same direction. The <Link href="/connections-patterns/fill-in-the-blank">fill-in-the-blank guide</Link> has another worked example.</p>
      <h3>Listen for a different spelling</h3>
      <p>Read an odd-looking tile aloud. If its sound suggests a familiar object, try to turn three more tiles into objects of the same kind. Use the sound-alikes drill above to isolate homophone Connections purple groups.</p>
      <h3>Change one letter consistently</h3>
      <p>Keep the same position in all four words when testing letter-swap NYT Connections purple groups. If your first two candidates need a new initial, try changing the initial of a third before spending a guess. For a whole game across all four colors, open <Link href="/connections-practice">classic practice mode</Link>.</p>
      <p>Once you can solve NYT Connections purple groups first, try the <Link href="/connections-reverse-rainbow">reverse rainbow challenge</Link> and see if you can call the other three colors in order.</p>
      <LessonTable caption="Four ways to test an unusual tile in Connections purple groups" headers={["Technique", "Try this", "Archive example"]} rows={[
        ["Hidden ending", "Read from the right edge.", <span key="end">BEL<strong>FAST</strong></span>],
        ["Shared phrase", "Put one word before each tile.", "Golden rule"],
        ["Sound-alike", "Say it aloud.", "WON → one"],
        ["Letter change", "Remove a letter.", "FAIR → FIR"],
      ]} />
      <h3>Give the oddest tile a partner</h3>
      <p>On a fresh board, read all sixteen tiles before selecting any. Then pick the one you would have the hardest time explaining to somebody else. A long compound, a short everyday verb or a strangely particular name often unlocks Connections purple groups. Find a second tile on which you can perform the same operation. That pair gives you a hypothesis you can actually test.</p>
      <p>For instance, suppose the first word ends in a color. Check whether a second one ends in a different color. If your next candidate merely reminds you of a colorful object, put it aside. You have already learned something about the boundary of these purple groups, even if you end up dropping the idea entirely.</p>

      <h2 id="endings">Hidden words inside longer Connections purple groups</h2>
      <HiddenEndings />
      <h3>Read from the last letter backward</h3>
      <p>Try <Link href="/connections-hint/2026-05-16">puzzle #1070</Link> as a worked example of NYT Connections purple groups away from the practice set. BASSOON is a musical instrument and BELFAST is a place. Their ordinary meanings take you in different directions. Read just their right edges and you can find SOON and FAST. Now you have two ways to suggest urgency and a reason to keep searching the board.</p>
      <p>NESQUICK supplies QUICK. THERMOSTAT supplies STAT, the brisk instruction to do something immediately. Each extracted word ends on the final letter of its tile. The cuts fall in different places. Trying to remove a fixed number of letters would make strong Connections purple groups look inconsistent, even though the actual rule holds for every member.</p>
      <h4>What makes hidden-word purple groups convincing?</h4>
      <p>Ask two questions when checking Connections purple groups. Can you point to the exact letters you are reading? Do the pieces you have kept belong to a category you can name? Nearly any long word contains a short word somewhere inside it. Requiring a shared position and a shared meaning gives you a much sharper test than simply circling anything familiar.</p>
      <h3>When the endings share a spelling property</h3>
      <p>In <Link href="/connections-hint/2026-11-11">puzzle #1249</Link>, the end of AFTERNOON gives you NOON. RHEOSTATS ends with STATS. Say them aloud and you will hear little in common. Write them down and read each one backward. Both are palindromes. That observation unlocks one of the cleverest NYT Connections purple groups by showing what to look for in PATOOT and SHREDDER.</p>
      <p>Try drawing a vertical line in each full word where its palindrome begins. You get TOOT from PATOOT and REDDER from SHREDDER. A good dividing line leaves every letter of the short word in order. This pencil exercise is especially helpful on Connections purple groups with repeated letters that make boundaries hard to see on a small screen.</p>

      <h2 id="phrases">Build shared-phrase NYT Connections purple groups</h2>
      <h3>Use the distinctive pair to supply the missing word</h3>
      <GoldenPhrases />
      <p>FLEECE, GIRLS, PARACHUTE and RULE form one of the classic NYT Connections purple groups in <Link href="/connections-hint/2024-04-18">puzzle #312</Link>. Start with the combination you recognize most readily. If “golden rule” comes to mind, put GOLDEN before each of the other tiles. The Golden Fleece belongs to a story, The Golden Girls is a television title, and a golden parachute is a financial expression. Their subject matter wanders, but the placement is consistent.</p>
      <p>If PARACHUTE was your first anchor, you might initially think of things that open. Test that idea against FLEECE and RULE. Neither gives you a clean example. In fill-in-the-blank Connections purple groups, a phrase that neatly explains a difficult pair offers more to work with than a broad association.</p>
      <h4>Check that the partner stays on the same side</h4>
      <p>Write the missing word on a slip of paper and place each candidate beside it. In <Link href="/connections-hint/2024-04-07">puzzle #301</Link>, CHARLEY, CRAZY, DARK and GIFT all take HORSE after them. A dark horse and a gift horse belong to very different expressions. If you can move the same slip along the row without changing sides or adding a small linking word, your Connections purple groups candidate holds together.</p>
      <h3>Let one unfamiliar phrase remain provisional</h3>
      <p>You may know three expressions in NYT Connections purple groups and have never heard the fourth. Set the uncertain tile beside the other three and look for a rival on the board. With the horse example, “charley horse” is a phrase for a muscle cramp. Someone who usually calls it a cramp can still reach the answer through the other phrases and then learn why the last one fits.</p>

      <h2 id="sound">Hear sound-alike Connections purple groups aloud</h2>
      <h3>Read once for meaning and once for sound</h3>
      <p>In <Link href="/connections-hint/2023-09-20">puzzle #101</Link>, the four spoken sounds behind ATE, FOR, TOO and WON are eight, four, two and one. ATE and WON look like past-tense verbs. That observation is perfectly sound until FOR and TOO enter the picture. Saying tiles in a different order helps your ear catch homophone Connections purple groups before your eyes settle on parts of speech.</p>
      <p>Cover the printed tiles and ask a friend to read them aloud. Which spellings would you write down if you had only the sound? This is an unusually effective drill for short-word NYT Connections purple groups because familiarity can make their first spelling feel inevitable. Restore the printed version afterward so you can explain both halves of the trick.</p>
      <h3>Distinguish a rhyme from a homophone</h3>
      <LessonTable caption="Hear the difference in two archived Connections purple groups" headers={["Sound rule", "Printed tile", "What you hear"]} rows={[
        [<Link key="101" href="/connections-hint/2023-09-20">Homophone · #101</Link>, "ATE", "Eight"],
        [<Link key="900" href="/connections-hint/2025-11-27">Rhyme · #900</Link>, "SWELLING SEA", "Spelling Bee"],
      ]} />
      <p>A homophone substitutes for the sound of the whole word. A rhyme shares an ending and leaves room for a different beginning. Compare the number board with <Link href="/connections-hint/2025-11-27">puzzle #900</Link>. There, HURDLE points toward Wordle and SWELLING SEA toward Spelling Bee. The longer title gives you the rhythm as well as an ending to listen for in audio Connections purple groups.</p>
      <p>Once you hear one match, try saying the whole tile and its proposed partner in quick succession. The rest of that group includes GRANDS and CONFECTIONS. They suggest Strands and Connections. A grid full of apparent synonyms can hide NYT Connections purple groups that emerge only when you stop reading silently.</p>

      <h2 id="letters">Letter changes and anagrams in Connections purple groups</h2>
      <h3>Remove a letter and read what survives</h3>
      <p>In <Link href="/connections-hint/2026-02-02">puzzle #967</Link>, FAIR, MARPLE, POPULAR and PSALM disguise trees. Remove A from FAIR to uncover FIR. Remove R from MARPLE to uncover MAPLE. Notice what you can preserve from your first success in letter-deletion Connections purple groups: the operation stays the same, while the extra letter and its position are free to change.</p>
      <p>Work through the other two slowly. POPULAR becomes POPLAR once U disappears. PSALM becomes PALM once S disappears. Someone scanning only the beginning or end of each tile would miss these NYT Connections purple groups. Finding two convincing trees gives you permission to test the interior letters of the other candidates one at a time.</p>
      <h4>When a promising word has too many letters left</h4>
      <p>Write down exactly what you crossed out. If your first example removes one letter and your fourth requires two deletions and a spelling change, set the fourth aside. That mismatch is a useful clue in Connections purple groups. Another tile may satisfy the narrower rule, or the quartet may rely on rearranging all the letters instead.</p>
      <h3 id="instrument-anagrams">Keep every letter for anagram purple groups</h3>
      <div className={styles.spread}>
        <LessonFigure file="/images/purple-anagram-instruments.webp" alt="A tuba, bugle and viola with its bow on lavender paper" caption="ABUT, BULGE and VOILA rearrange into instruments in one of the toughest NYT Connections purple groups (#780)." />
        <div>
          <p>In <Link href="/connections-hint/2025-07-30">puzzle #780</Link>, ABUT becomes TUBA when rearranged. BULGE becomes BUGLE. Try GROAN on a piece of paper, crossing off each letter as you use it. ORGAN accounts for all five. VOILA becomes VIOLA. Anagram Connections purple groups become easier to hear once the first pair suggests musical instruments.</p>
          <p>For a fresh test of anagram Connections purple groups, try <Link href="/connections-hint/2024-11-07">puzzle #515</Link>. MONTE can become MONET and YOGA can become GOYA. Here the destination is a family of painters. Separating the mechanical step, rearranging letters, from recognizing names helps you see exactly where you need a hint.</p>
        </div>
      </div>
      <h2 id="choice">How to choose between two plausible Connections purple groups</h2>
      <h3>Check what the leftover words would have to do</h3>
      <p>Imagine finding three musical terms and a fourth tile that needs an elaborate explanation. Before committing, scan the twelve words you would leave behind. If that fourth tile is also a straightforward member of another quartet, park it there temporarily. Try the rule for Connections purple groups on the tile that takes its place. You can compare the two arrangements without spending a guess.</p>
      <p>Sometimes NYT Connections purple groups are broader than a spelling trick. In <Link href="/connections-hint/2023-06-19">puzzle #8</Link>, PIANO, FLORIDA, CRYPTOGRAPHY and LOCKSMITH all lead to keys. Picture a keyboard, the Florida Keys, an encryption key and a key in a lock. One familiar word ties together four different contexts, so spelling transformations would be a long detour on this particular board.</p>
      <h3>Make your review useful for future Connections purple groups</h3>
      <p>After checking a group, pick the tile that cost you the most time. Reconstruct your first reading and the precise detail that changed it. “I kept hearing an instrument until I saw SOON at the end of BASSOON” is a more useful note for future NYT Connections purple groups than copying down four answers. It tells you what to try the next time a musical name turns up in an unlikely place.</p>
      <p>Use a technique filter above when you want to drill one particular blind spot in Connections purple groups. Use the mixed set when choosing the technique is itself the part you find difficult. On your next attempt, pause once before asking for a hint and name the operation you are about to test. Whether the guess works or fails, you will know what you just learned.</p>

      <h2 id="faq">NYT Connections Purple Groups FAQ</h2>
      {PURPLE_FAQ.map(({ question, answer }) => (
        <div key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </div>
      ))}
    </article>
  );
  return <LessonPage parent={{ label: "Practice mode", path: "/connections-practice" }} path={path} tone="purple"
    guidePreview={{ file: "/images/purple-anagram-instruments.webp", label: "Anagrams into instruments", anchor: "instrument-anagrams" }}
    title="NYT Connections Purple Groups"
    intro="Practice NYT Connections purple groups by picking four tiles to find the trickiest category first."
    guide={guide}>
    <JsonLd data={faqPageSchema(PURPLE_FAQ)} />
    <PurpleDrill drills={drills} />
  </LessonPage>;
}
