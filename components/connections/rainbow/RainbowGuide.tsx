import Link from "next/link";
import { LessonContents, LessonFigure, LessonTable } from "../lessons/LessonPage";
import lesson from "../lessons/lessons.module.css";
import styles from "./rainbow.module.css";

const boardUrl = (id: number) => "/connections-reverse-rainbow?board=" + id + "#challenge";

export const RAINBOW_FAQ = [
  {
    question: "What is a Connections reverse rainbow?",
    answer: "A Connections reverse rainbow means solving an entire NYT Connections puzzle in strict descending difficulty order—purple first, blue second, green third, and yellow last—with zero mistakes. The four solid rows appear from hardest at the top to easiest at the bottom.",
  },
  {
    question: "Do you have to solve the board with zero mistakes for a Connections reverse rainbow?",
    answer: "Yes. A true NYT Connections reverse rainbow requires four consecutive clean submissions in purple, blue, green, yellow order. If you hit all four colors in descending order after a mixed guess, our Connections reverse rainbow tracker marks it as reverse order with mistakes.",
  },
  {
    question: "What is the best strategy for getting a Connections reverse rainbow?",
    answer: "Map out all four categories mentally or in a scratchpad before pressing Submit once. You can identify the yellow and green groups first to narrow down the remaining eight tiles, then hold them back while submitting purple and blue first for your Connections reverse rainbow.",
  },
  {
    question: "Why do green and yellow often ruin a Connections reverse rainbow?",
    answer: "Purple usually stands out through wordplay and blue through trivia, leaving green and yellow as the closest pair. To protect your Connections reverse rainbow on the final eight words, ask which label uses straightforward everyday nouns (yellow) versus a slightly narrower verb or idiomatic sense (green).",
  },
  {
    question: "Does Connections reverse rainbow practice here affect my NYT Games stats?",
    answer: "No. All eight historical boards in this NYT Connections reverse rainbow trainer run independently in your browser so you can retry runs freely without affecting your official NYT streak or Connections Bot score.",
  },
];

export default function RainbowGuide() {
  return <article aria-label="Connections reverse rainbow strategy guide" className={lesson.article}>
    <h2>What is a Connections reverse rainbow?</h2>
    <p>A Connections reverse rainbow is a clean solve in descending color order. To earn an NYT Connections reverse rainbow, submit the purple group first, blue second, green third and yellow last, with all four guesses correct. You can spot the yellow words as soon as you open the board—just leave them on screen until the fourth submission. The order in which you press Submit is what the Connections reverse rainbow tracker records.</p>
    <p>Choose any of the eight historical boards above for Connections reverse rainbow practice. Puzzle 73 opens first. The two full walkthroughs below use different boards, so you can read either example and still play the opening Connections reverse rainbow challenge fresh. Each practice board uses the official color assignments recorded in our archive.</p>
    <LessonContents links={[
      ["score", "Connections reverse rainbow scoring"],
      ["plan", "Plan all 16 tiles first"],
      ["cricket", "Puzzle 9 and the extra insect"],
      ["coins", "Puzzle 50 and coin endings"],
      ["last-two", "Green vs yellow in reverse rainbow"],
      ["replay", "Review your reverse rainbow run"],
      ["faq", "Connections reverse rainbow FAQ"],
    ]} illustration={<figure className={lesson.diagram}>
      <figcaption>Three checks before Submit in a Connections reverse rainbow</figcaption>
      <ol className={lesson.timeline}>
        <li><strong>Membership</strong><span>Which four words belong together?</span></li>
        <li><strong>Color</strong><span>What color might the setter have given them?</span></li>
        <li><strong>Timing</strong><span>Is this the group your next step needs?</span></li>
      </ol>
    </figure>}/>

    <h2 id="score">Read the Connections reverse rainbow target and solve order</h2>
    <h3>Each step has a color and a position</h3>
    <p>Above the Connections reverse rainbow board, four labeled boxes show the target order. Select four tiles and submit them. If you find a group, the next box records the color you actually solved. For example, submitting a correct blue group first fills the purple position with “Got Blue.” You keep the group and can carry on playing to test how the rest of your NYT Connections reverse rainbow plan holds up.</p>
    <p>A mixed guess uses one of your four mistakes. It leaves every step in the Connections reverse rainbow tracker open that was open before. A group you later solve still occupies the next available step. That distinction matters when you see four matched boxes at the end and also see a miss beside the tracker. They describe two different parts of your Connections reverse rainbow attempt.</p>
    <LessonTable caption="How this Connections reverse rainbow challenge scores a finished attempt" headers={["What happened", "What the tracker saw", "Result"]} rows={[
      ["Four clean groups in target order", "Purple, blue, green, yellow. No misses.", "Reverse rainbow complete"],
      ["Same four colors after a mixed guess", "All four steps matched, with at least one miss.", "Reverse order complete with mistakes"],
      ["Four correct groups in another order", "At least one position received a different color.", "Board solved in a different order"],
      ["Fourth distinct wrong guess", "Only the groups you submitted correctly count.", "Round ended"],
    ]}/>
    <h4>Keep playing after a broken Connections reverse rainbow run</h4>
    <p>If your first guess turns out to be green, use the remaining puzzle as an experiment. Write down which group you thought was blue and check that prediction on your next turn. You might discover that you understood every connection and simply ranked one color differently. Retry run starts another Connections reverse rainbow attempt immediately, and Play Again appears at the end of the round.</p>
    <p>A one-away message uses a mistake too. It tells you that three selected words share a group while the fourth belongs elsewhere. Even if your goal was a clean NYT Connections reverse rainbow, there is still something to learn before restarting. Pick out the three you trust, name their rule and find the replacement so you test a specific correction next time.</p>

    <h2 id="plan">Plan a Connections reverse rainbow while all 16 tiles are visible</h2>
    <h3>Start with the words you recognize fastest</h3>
    <p>Read the whole board once and look for a group you can name in a few words. Say its four members quietly or jot them down. Those are four fewer words to consider for purple, even though they stay untouched until the end of your Connections reverse rainbow. This helps enormously when one familiar word keeps catching your eye every time you scan the grid.</p>
    <p>Give your next proposed group a short description too. Imagine telling someone what to buy in a shop. “Paint” might lead them to buy a brush, a drop cloth or a can of primer. “Types of paint” narrows the shopping list. A description precise enough to exclude a tempting fifth member gives you confidence before launching your Connections reverse rainbow submissions.</p>
    <h3>Separate confidence in membership from confidence in color</h3>
    <p>You might be certain that four names belong to jazz musicians and still wonder whether the puzzle calls them blue or purple. Keep both judgments separate during NYT Connections reverse rainbow planning. Membership is a language or knowledge question. Predicting color asks how that group sits alongside three particular alternatives on one particular board.</p>
    <p>One practical way to rehearse Connections reverse rainbow ranking is to tell a partner the category names without mentioning any colors. Let them rank those categories from hardest to easiest, then compare their proposed order with yours. When rankings differ, ask which group took longer to explain. That question often exposes a second meaning or spelling trick you silently supplied.</p>

    <h2 id="cricket">Connections reverse rainbow puzzle 9: CRICKET between two groups</h2>
    <div className={lesson.spread}>
      <div>
        <h3>Decide where the fifth insect goes</h3>
        <p>Open <Link href={boardUrl(9)}>Connections reverse rainbow puzzle 9</Link> and look for things with six legs. ANT, BEETLE, MANTIS and TERMITE make a tidy collection. CRICKET is an equally good match in everyday English. Picking any four insects leaves one on the table. Before submitting your first Connections reverse rainbow guess, give that spare insect a destination and verify it completes another row.</p>
        <p>Read FENCING, POLO and SQUASH as activities you could compete in. CRICKET gives those three a fourth sport. Try replacing it with MANTIS or TERMITE and the sports list stops making sense. You now have a clean reason to leave CRICKET out of the insect group before locking in your Connections reverse rainbow order.</p>
      </div>
      <LessonFigure file="/images/reverse-rainbow-cricket.webp" alt="A cricket insect on a wooden cricket bat beside a red cricket ball." caption="In Connections reverse rainbow puzzle 9, cricket names both a six-legged insect and a bat-and-ball sport."/>
    </div>
    <h3>Keep the sports group for your last move</h3>
    <p>The archive assigns insects to purple and sports to yellow. It is perfectly possible to see the insects first because they are familiar animals. There is no hidden letter operation to perform on ANT or BEETLE. The NYT Connections reverse rainbow challenge on this board comes from allocating CRICKET and handling extra meanings elsewhere in the grid.</p>
    <p>SQUASH can also sit beside vegetables in a kitchen. Collect BEET, CARROT, CORN and ONION before deciding what to do with it. They fill the blue row on their own. CAMI, HALTER, TANK and TEE fill the green row as tops. Now you can submit insects, vegetables, tops and sports to finish a clean Connections reverse rainbow.</p>
    <h4>Check the evidence after the round</h4>
    <p>The <Link href="/connections-hint/2023-06-20">archive entry for puzzle 9</Link> lets you verify the four published labels. If your order came out purple, blue, yellow, green, inspect the final pair. You already solved the harder allocation problem involving CRICKET and SQUASH. The next Connections reverse rainbow skill to sharpen is choosing which complete group to enter third.</p>

    <h2 id="coins">Connections reverse rainbow puzzle 50: hidden coin starts</h2>
    <div className={lesson.spread}>
      <LessonFigure file="/images/reverse-rainbow-coins.webp" alt="Copper and silver-colored coins beside a paintbrush and blue paint." caption="In Connections reverse rainbow puzzle 50, the coin names need endings while paint types appear as complete words."/>
      <div>
        <h3>Read DIM and NICK as beginnings</h3>
        <p>Try <Link href={boardUrl(50)}>Connections reverse rainbow puzzle 50</Link>. Alone, DIM might describe a lamp and NICK might describe a small cut. Extend the first word to dime and the second to nickel. PEN can begin penny and QUART can begin quarter. Each printed tile starts the name of a US coin—a textbook opener for an NYT Connections reverse rainbow.</p>
        <p>Make one more check before you submit. QUART is also a unit you might see on a measuring jug. FOOT, INCH, MILE and YARD already form a set of length units. A quart measures volume. That small distinction keeps it out of the yellow measurement group and locks in your purple Connections reverse rainbow row.</p>
      </div>
    </div>
    <h3>Choose between the frying pan and the paint box</h3>
    <p>OIL suggests a way to cook, and several tiles name foods that can be deep-fried. Read the food names together. FALAFEL, KATSU, SAMOSA and SCHNITZEL occupy the blue group. Adding OIL would change the role of one member from food to cooking medium. As a type of paint it joins ACRYLIC, TEMPERA and WATERCOLOR on equal terms.</p>
    <p>Enter the completed coin fragments first, then the fried foods, the paint types and the length units. That sequence reproduces the official NYT Connections reverse rainbow order for this edition. A painter might spot green first while a cook spots blue first, yet both can submit in reverse order. Compare them with the <Link href="/connections-hint/2023-07-31">published puzzle 50 groups</Link>.</p>

    <h2 id="last-two">Choose green before yellow to finish a Connections reverse rainbow</h2>
    <h3>Look at what each label asks a player to supply</h3>
    <p>Once purple and blue are gone during a Connections reverse rainbow, assign all eight remaining words before choosing another group. Tell yourself the label for each side. Does one set fit a phrase a child could hear at the grocery store? Does the other require a particular sense of a common verb? These questions help you predict green versus yellow, though recorded NYT Connections reverse rainbow orders can still surprise you.</p>
    <figure className={lesson.diagram}>
      <figcaption>Two perfect solves: Connections reverse rainbow vs swapped final pair</figcaption>
      <div className={styles.samples}>
        {[
          ["Reverse rainbow", "Purple", "Blue", "Green", "Yellow"],
          ["Last pair reversed", "Purple", "Blue", "Yellow", "Green"],
        ].map(([label, ...colors]) => <div key={label}><strong>{label}</strong><span>{colors.map(color =>
          <b key={color} data-color={color[0]}>{color}</b>
        )}</span></div>)}
      </div>
    </figure>
    <p>Notice that the two records in the figure contain exactly the same colors and zero mistakes. Only the final pair changes places. This is the most common diagnosis when players consistently solve boards yet miss a Connections reverse rainbow. Repeating a drill that only asks for purple gives you little practice making that decisive green-before-yellow call.</p>
    <h4>Try a fresh set of final pairs</h4>
    <p>On <Link href={boardUrl(200)}>Connections reverse rainbow puzzle 200</Link>, watch for the difference between things you could point to on a car and verbs that tell someone to move quickly. On <Link href={boardUrl(555)}>puzzle 555</Link>, compare names for a road with words for courage. Choose a color for each row and say why before you submit, then check which reasoning carried over across NYT Connections reverse rainbow boards.</p>
    <h3>Compare what a cook hears with what a speller sees</h3>
    <p>For another Connections reverse rainbow test, open <Link href={boardUrl(90)}>puzzle 90</Link>. SALMON makes an inviting partner for CARP. Try putting each into a sentence as a verb. You can carp about a decision, catfish someone online, flounder during a speech and smelt ore. All four verbs are also names for fish, while SALMON needs a different explanation.</p>
    <p>Read WALK and YOLK aloud. Each contains a written L that drops out of usual pronunciation. Try SALMON again, listening for that silent letter. You just separated purple from blue cleanly for your Connections reverse rainbow. Compare the sports calls and heat sources left on the board before choosing which set to reserve for last.</p>
    <h3>Keep a sound-alike from taking two seats</h3>
    <p>In <Link href={boardUrl(32)}>Connections reverse rainbow puzzle 32</Link>, someone reading the tiles aloud might make SOLE and SOUL sound identical. Look at the spelling before moving either one. HEEL, LACE and TONGUE give the underside of a shoe somewhere to go, making SOLE a candidate for yellow even though you might also say rubber sole.</p>
    <p>Now read SOUL with RUBBER in front of it. The album title <i>Rubber Soul</i> sits alongside rubber band, rubber cement and rubber duckie. Those four expressions give purple its own use for the other spelling. Submitting that row first leaves all four shoe parts available for the final step of your Connections reverse rainbow.</p>

    <h2 id="replay">Review your Connections reverse rainbow result and pick another board</h2>
    <LessonTable caption="Where to go next in Connections reverse rainbow practice" headers={["What you noticed", "Try next", "What to watch"]} rows={[
      ["An animal or food had two homes", <Link key="nine" href={boardUrl(9)}>Puzzle 9</Link>, "The fifth plausible member of a category."],
      ["A word sounded right in two rows", <Link key="thirteen" href={boardUrl(13)}>Puzzle 13</Link>, "The difference between spelling and pronunciation."],
      ["A familiar word hid a longer one", <Link key="fifty" href={boardUrl(50)}>Puzzle 50</Link>, "Whether all four tiles work in the same direction."],
      ["A specialist topic felt easy to you", <Link key="tennis" href={boardUrl(555)}>Puzzle 555</Link>, "How your knowledge changes which group you spot first."],
    ]}/>
    <p>After your Connections reverse rainbow run, open Read my result grid to see the guesses in chronological order. A single-color row records a solved group and a mixed row records a mistake. If you have a result copied from another classic game, paste it into the <Link href="/connections-results">result grid reader</Link> and read the solid rows from top to bottom. For a clean NYT Connections reverse rainbow you should see four solid rows in purple-blue-green-yellow order.</p>
    <p>For untimed Connections reverse rainbow planning, copy a board into the <Link href="/connections-scratchpad">Connections scratchpad</Link>. Give the promising groups working names and arrange the tiles until every word has a place, then return here to make your four submissions. Practice here is independent of your NYT Games account.</p>
    <p>To see how long each group takes when you can choose any order, open <Link href="/timed-connections">Timed Connections</Link>. The stopwatch records a split for each group you solve.</p>

    <h2 id="faq">Connections Reverse Rainbow FAQ</h2>
    {RAINBOW_FAQ.map(({ question, answer }) => (
      <div key={question}>
        <h3>{question}</h3>
        <p>{answer}</p>
      </div>
    ))}
  </article>;
}
