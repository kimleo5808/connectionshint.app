import Link from "next/link";
import { LessonContents, LessonFigure, LessonTable } from "../lessons/LessonPage";
import styles from "../lessons/lessons.module.css";

export const MAKER_FAQ = [
  {
    question: "How does this NYT Connections puzzle maker share custom boards?",
    answer:
      "This NYT Connections puzzle maker encodes your title, sixteen tiles, and four hidden group names directly inside the generated URL hash. Anyone who opens your link gets a shuffled playable board without signing up or creating an account.",
  },
  {
    question: "Is the Connections puzzle maker free for classrooms and family game nights?",
    answer:
      "Yes. Our Connections puzzle maker is completely free to use, lets you create unlimited custom boards, and works across desktop and mobile browsers for teachers, friends, and family events.",
  },
  {
    question: "Can I test my board inside the NYT Connections puzzle maker before sharing?",
    answer:
      "Yes. Click Playtest in the NYT Connections puzzle maker to try your shuffled 4×4 grid as a solver, check whether red herrings trigger \"One away\" cleanly, and revise any ambiguous group before generating the final player link.",
  },
  {
    question: "What makes a fair red herring in a custom Connections puzzle maker board?",
    answer:
      "A fair decoy lets a solver spot a tempting four-word overlap—like putting BASS with singing voices—while leaving one extra tile that forces a clean swap. Using this Connections puzzle maker to test alternate solving orders confirms there is only one complete solution.",
  },
  {
    question: "Can I edit a puzzle after sending a link from the NYT Connections puzzle maker?",
    answer:
      "Updating a group in the NYT Connections puzzle maker generates a fresh share link while leaving your earlier link intact, so you can compare drafts with testers or fix a single clue without breaking older games.",
  },
];

export default function MakerGuide() {
  return <article className={styles.article} aria-label="How to use the NYT Connections puzzle maker">
    <h2>How to build a solvable board in this NYT Connections puzzle maker</h2>
    <p>Try writing down four words that go with music, then imagine a friend hunting for those four in a grid of sixteen. What persuades them to pick TENOR and leave BASS behind? That single decision is the craft behind any great NYT Connections puzzle maker board. Load <em>The Sunday Set</em> inside the Connections puzzle maker above to trace one original puzzle from its first tempting trap to its finished answer key.</p>
    <LessonContents links={[
      ["first-group","Write a group that holds together"],["red-herring","Test the two readings of BASS"],
      ["four-rows","Build the other three groups"],["playtest","Run a blind playtest"],
      ["audience","Adapt the board for your players"],["share","Send the playable version"],
      ["faq","Puzzle maker FAQ"],
    ]} illustration={<LessonFigure file="/images/connections-maker-worktable.webp"
      alt="Hands moving a tile among groups of colored paper squares on a cutting mat."
      caption="Move one tile at a time in the Connections puzzle maker and check what happens to the group it leaves behind."/>}/>

    <h2 id="first-group">Write the group name before the fourth tile in your Connections puzzle maker</h2>
    <h3>Give your solver a sentence they can finish</h3>
    <p>Start with a subject you could explain across a kitchen table before typing into the NYT Connections puzzle maker. For the yellow group in our example, the sentence is “You could catch a freshwater fish called a ___.” CARP, PIKE and PERCH fit without extra explanation, and BASS fits too. That creates a clean answer key for your Connections puzzle maker draft: you can repeat the same sentence four times and mean it every time.</p>
    <p>Now try a first draft labeled “A day at the lake.” A bass might swim there, a rod might catch it, a sandwich might sit on the bank and a boat might pass overhead. A player could defend almost any picnic word with a little imagination. Narrowing the label to freshwater fish gives anyone playing your NYT Connections puzzle maker board a clear rule for deciding when a guess is complete.</p>
    <h4>What to do with a word you love</h4>
    <p>Suppose the word you really wanted was REEL. Put it aside while you finish the fish. Later you might discover three dances to go with it, or three other things you do with a fishing line. Keeping one word in reserve gives a future Connections puzzle maker board a starting point and saves the current group from having to explain a fishing tool as a fish.</p>
    <h3>Know which words carry the clue</h3>
    <p>Read the four fish names to a friend, one at a time. PIKE could be a weapon and PERCH could be a place to sit. CARP is especially helpful because it gives the listener a way into the fish reading. When several words have two lives in an NYT Connections puzzle maker grid, one recognizable anchor does more for the player than a long hint on the reveal screen.</p>

    <h2 id="red-herring">The BASS test for a fair red herring in an NYT Connections puzzle maker</h2>
    <div className={styles.spread}>
      <LessonFigure file="/images/connections-maker-bass.webp" alt="A blue paper largemouth bass faces a wooden double bass."
        caption="BASS can point to fish or music. The other fifteen tiles in the NYT Connections puzzle maker decide which reading works."/>
      <div><h3>Give the tempting word somewhere to go</h3>
        <p>On the shuffled example board inside this Connections puzzle maker, put BASS beside ALTO, TENOR and SOPRANO. All four can name singing voices, so a player who sees this has made a sharp observation. The pressure comes from BARITONE still sitting on the grid. Switch BARITONE in for BASS and the fish group gains the exact word it needed.</p>
        <p>Say the fish name aloud, then say the name of the instrument in the picture. The spelling holds still while the sound changes. On a printed Connections puzzle maker board, the solver chooses a pronunciation. That small freedom makes BASS a far richer crossing point than a word that only relates to music through one song lyric.</p>
      </div>
    </div>
    <h3>Could a player swap two tiles and still be right?</h3>
    <p>Consider an earlier green draft containing DRUM, FLUTE, HARP and OBOE under “musical instruments.” A freshwater drum is a fish, and a bass can be an instrument. Exchange DRUM and BASS and a player can still complete both groups legitimately. Testing for hidden swaps is the fastest way to catch ambiguity inside an NYT Connections puzzle maker.</p>
    <LessonTable caption="One Connections puzzle maker revision that preserves the trap" headers={["Draft","Green group","What the swap leaves behind"]} rows={[
      ["Early idea","DRUM · FLUTE · HARP · OBOE","DRUM can take the vacant place among the fish. Both arrangements work."],
      ["Playable example","ALTO · BARITONE · SOPRANO · TENOR","Moving BASS into voices leaves a voice with nowhere to go among the fish."],
    ]}/>
    <h4>Leave the interesting mistake in place</h4>
    <p>You could remove ambiguity by cutting BASS completely, yet our NYT Connections puzzle maker example takes a stronger route by refining the green category instead. The tempting guess survives, and the leftover tiles give a careful solver proof to pivot. When editing inside the Connections puzzle maker, try adjusting the neighboring group before dropping the clever word that inspired your puzzle.</p>

    <h2 id="four-rows">Give each of the four rows a different job in the Connections puzzle maker</h2>
    <h3>Use a physical object for a change of pace</h3>
    <p>After fish and voices, picture opening a hardcover book. You can run a finger down its SPINE, slide off its JACKET, lift the ENDPAPER and turn to the TITLE PAGE. Someone who does not recognize ENDPAPER immediately can still work from the other three. Building one concrete visual row inside your NYT Connections puzzle maker board gives solvers a tangible anchor.</p>
    <p>BOOK would be a tempting addition here, yet it changes the relationship from parts to the whole object—and placed beside PILLOW, SHOW and SUIT, it also starts asking for CASE. Before locking a clever tile into the Connections puzzle maker, check every job it might accidentally perform across adjacent rows.</p>
    <h3>Read the purple row in a fixed direction</h3>
    <p>PILLOW, SHOW, STAIR and SUIT each form a familiar compound word when CASE goes on the right. Read each completed word aloud: pillowcase, showcase, staircase, suitcase. The four objects share almost nothing until the missing suffix appears—classic purple design for any NYT Connections puzzle maker board.</p>
    <figure className={styles.diagram}>
      <figcaption>Keep the missing piece on the same side in your Connections puzzle maker purple row</figcaption>
      <div className={styles.phraseGrid}>{["Pillow","Show","Stair","Suit"].map(word=><div key={word}><strong>{word}</strong><span>+ case</span></div>)}</div>
    </figure>
    <h4>Decide whether an expression is familiar enough</h4>
    <p>Imagine adding TROPHY to complete “trophy case.” The phrase is familiar, yet it stays two words while the other three close into single compounds. You can allow that intentionally if your label matches, or keep four single compounds for a tighter finish. Small consistencies make every NYT Connections puzzle maker reveal feel earned.</p>

    <h2 id="playtest">Playtest your NYT Connections puzzle maker board before sharing</h2>
    <figure className={styles.diagram}>
      <figcaption>Three steps inside the NYT Connections puzzle maker</figcaption>
      <ol className={styles.timeline}>
        <li><strong>Write</strong><span>Name each color group and enter its four tiles in the Connections puzzle maker.</span></li>
        <li><strong>Playtest</strong><span>Try a tempting wrong guess on the shuffled grid.</span></li>
        <li><strong>Share</strong><span>Copy the player link and verify it in a fresh tab.</span></li>
      </ol>
    </figure>
    <h3>Try to break your favorite group first</h3>
    <p>Press Playtest in the NYT Connections puzzle maker and submit BASS, ALTO, TENOR and SOPRANO. You should see the one-away alert. Next replace BASS with BARITONE and submit again. Testing that deliberate trap verifies your puzzle far better than clicking your four groups in the order you typed them.</p>
    <p>Then attack the remaining tiles in reverse order. Suppose your friend solves book parts first and spots the CASE endings right after. Do eight words still give clear evidence to split fish from voices? Testing two distinct solve paths inside the Connections puzzle maker catches boards that only make sense from the author’s perspective.</p>
    <h3>Ask one question after a blind solve</h3>
    <p>Send a tester your NYT Connections puzzle maker link and let them finish—or run out of guesses—before explaining anything. Ask which four words they most expected the game to accept, and write down their selection. A single quirky guess may be personal, whereas four tiles backed by a crisp shared label deserve a second look.</p>
    <h4>Use their answer to choose an edit</h4>
    <p>A tester who spots the fish yet stalls on ENDPAPER might benefit from a more familiar book part. A tester who constructs a second complete solution has uncovered a structural flaw no hint can fix. Make one edit inside the Connections puzzle maker and retest that exact corner rather than rewriting all four rows at once.</p>
    <h4>Try the reveal with the group name covered</h4>
    <p>Show a tester only the four book tiles after the game and ask what category name they expected. “Pieces of a book” confirms your NYT Connections puzzle maker row landed cleanly; “Things in a library” deserves a closer check on how they read JACKET.</p>
    <p>That distinction guides your edit. A brief discovery about dust jackets can delight experienced players, while swapping JACKET for COVER softens the board for newcomers. Choose the version that matches the audience playing your Connections puzzle maker link.</p>

    <h2 id="audience">Tune your NYT Connections puzzle maker board for the audience</h2>
    <LessonTable caption="Adapting a custom board in the Connections puzzle maker" headers={["Setting","Start with","Check with a tester"]} rows={[
      ["Family evening","Four people, places or objects everyone at the table knows.","Can the newest guest recognize the category from the tiles?"],
      ["Classroom","A concept students have worked with in more than one example.","Can students explain the rule in their own words?"],
      ["A puzzle-loving friend","An ordinary word with two credible readings.","Does one reading give a good home to every leftover tile?"],
    ]}/>
    <h3>For a class, turn the reveal into a question</h3>
    <p>Teachers using this NYT Connections puzzle maker can adapt the green vocal group and ask students to rank the revealed voices from lowest to highest. Pair specialist vocabulary with familiar anchors so students practice spotting conceptual relationships rather than memorizing isolated terms.</p>
    <h3>For a family, let a newcomer into the joke</h3>
    <p>Picture a holiday board built in the Connections puzzle maker with a row of items left behind on past family trips. Inside jokes are fun only if newer guests still have an everyday connection they can discover first, turning the reveal into a shared story around the table.</p>
    <h4>Pick a title that suits the occasion</h4>
    <p>Test your puzzle title like a spoiler filter. “Friday after dinner” identifies the game without hinting at answers, whereas “Four cases for the choir” gives seasoned solvers two mechanisms before their first click. Check your title beside the shuffled grid in this NYT Connections puzzle maker before sending it out.</p>

    <h2 id="share">Share the playable link from this NYT Connections puzzle maker</h2>
    <h3>What does the player link include?</h3>
    <p>Every link generated by this NYT Connections puzzle maker stores your title, sixteen tiles, and four group assignments inside the URL. Friends open a shuffled board and play immediately with no account required, seeing each category name only as they solve it.</p>
    <p>If playtesting sends you back to the Connections puzzle maker, adjust the row and generate a new link. Earlier links keep working unchanged, making it easy to A/B test two drafts with different friends and compare where each player makes their first confident submission.</p>
    <h4>What if someone opens an incomplete link?</h4>
    <p>Always copy the full URL from the share field in the NYT Connections puzzle maker, including everything after the hash symbol. Verify delivery by pasting the address into a fresh browser tab and confirming your title appears above sixteen ungrouped tiles.</p>
    <p>Ready to craft your own board? <a href="#editor">Return to the NYT Connections puzzle maker</a> above and start with one clean quartet you can explain in a sentence. To sharpen your red-herring instincts, explore the <Link href="/guides/connections-one-away">one-away guide</Link> or practice tricky structures on our <Link href="/connections-practice/purple-groups">purple group drill</Link>.</p>

    <h2 id="faq">NYT Connections Puzzle Maker FAQ</h2>
    {MAKER_FAQ.map((item) => (
      <div key={item.question}>
        <h3>{item.question}</h3>
        <p>{item.answer}</p>
      </div>
    ))}
  </article>;
}
