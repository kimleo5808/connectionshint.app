import Link from "next/link";
import { LessonContents, LessonFigure, LessonTable } from "../lessons/LessonPage";
import page from "../lessons/lessons.module.css";
import styles from "./results.module.css";

function Strip({ row }: { row: string }) {
  const names: Record<string,string> = {Y:"yellow",G:"green",B:"blue",P:"purple"};
  return <span className={styles.strip} role="img" aria-label={[...row].map(c=>names[c]).join(", ")}>
    {[...row].map((c,i)=><i key={i} data-color={c} aria-hidden="true">{c}</i>)}</span>;
}

export const RESULTS_FAQ = [
  {
    question: "What do the colored squares mean in NYT Connections results?",
    answer: "In NYT Connections results, each row represents one submitted guess and each colored square reflects the difficulty tier of the word you picked: yellow is most straightforward, green is medium, blue is harder, and purple is trickiest. Four matching squares in a row mean you solved that group.",
  },
  {
    question: "How can I tell if NYT Connections results show a win or a loss?",
    answer: "A winning NYT Connections results grid always contains four solid single-color rows (yellow, green, blue, and purple) with at most three mixed mistake rows. A loss contains four mixed rows and fewer than four solid rows.",
  },
  {
    question: "How do Connections results show a One Away guess?",
    answer: "In Connections results, any mixed row containing three squares of one color and one square of a different color (such as three yellow and one blue) marks a One Away near miss—meaning three selected words belonged together.",
  },
  {
    question: "Can I analyze Connections results without typing emoji?",
    answer: "Yes. Our Connections results reader accepts both pasted NYT emoji squares and plain letters—Y for yellow, G for green, B for blue, and P for purple—one four-letter guess per line.",
  },
  {
    question: "Do shared NYT Connections results spoil the puzzle words?",
    answer: "No. Shared NYT Connections results only display color tiers and submission order, never tile words, categories, or elapsed time. That lets friends compare Connections results safely before everyone finishes the daily board.",
  },
];

export default function ResultsGuide() {
  return <article className={page.article} aria-label="NYT Connections results explained guide">
    <h2>NYT Connections results explained: reading the colored squares</h2>
    <p>In NYT Connections results, each row records one submitted guess. Every square takes its color from the answer group that owns the selected word. Four squares of one color in Connections results mean a solved group, while any row with two or more colors records one mistake. Read Connections results from top to bottom to follow a friend&apos;s solve without spoiling a single word.</p>
    <LessonContents links={[["first-read","Read a five-row grid"],["near-miss","Find one-away rows"],["mixed","Decode mixed rows"],
      ["finish","Win, loss, or partial grid"],["compare","Compare two players"],["copy","Copy and share results"],["faq","Connections results FAQ"]]}
      illustration={<LessonFigure file="/images/result-grid-loupe.webp" alt="A magnifying glass over a blue tile beside three yellow tiles."
        caption="Three yellow squares and one blue square put this guess one word away from yellow."/>}/>

    <h2 id="first-read">Follow five-row NYT Connections results from guess one</h2>
    <p>Choose <strong>One away</strong> above to load a sample grid. The opening row contains three yellow squares and a blue square. Yellow is the group the player nearly solved, and blue supplied the outsider. From those NYT Connections results alone you know exactly how close the guess came without knowing any of the four words.</p>
    <h3>Why does the next row turn green?</h3>
    <p>The second row is solid green. The player solved all four green words while yellow was still on the board. They might have set a tricky yellow guess aside deliberately, or green jumped out on a fresh look. The rows record the exact order groups were submitted, leaving the story behind that switch for post-game discussion.</p>
    <p>Read the last three rows aloud as colors: yellow, purple, blue. Four distinct groups are now solved. Five total rows minus four solved groups leaves one mistake in these NYT Connections results. The one-away count is also one, because that opening mixed row is the same mistake—never double-count it.</p>
    <h4>What stays hidden between rows?</h4>
    <p>A player might tap three words, deselect, shuffle, and build a different quartet. Until they press Submit, that thinking leaves no row to share. That is why a result grid settles guess totals cleanly while leaving plenty to talk about afterward.</p>
    <LessonTable caption="Three questions answered by this example" headers={["What do you want to know?","Where to look","Answer"]} rows={[
      ["Which group was first solved?","The first solid row","Green, on guess two."],
      ["Which group was first nearly solved?","The first row with three matching squares","Yellow, on guess one."],
      ["Which group remained at the end?","The last solid row","Blue, on guess five."],
    ]}/>

    <h2 id="near-miss">What three matching squares tell you in Connections results</h2>
    <h3>Read the majority color first</h3>
    <p>Imagine a row reading green, purple, green, green. Move the purple square to the end when describing it and the meaning stays identical: three words belong to green and one belongs to purple. The printed position in NYT Connections results mirrors board order, not which tile was guessed last.</p>
    <p>To see how the squares map to real words, take <Link href="/connections-hint/2025-03-11">March 11, 2025</Link>, where green was things that ring. Selecting BELL, ALARM, PHONE and KEYS feels tempting because keys jingle on a key ring, yet KEYS belonged to purple—producing a three-green, one-purple row.</p>
    <h4>Two different guesses can create identical rows</h4>
    <p>Keep BELL and PHONE, swap ALARM for INTERCOM, and pick KING instead of KEYS. Because KING and KEYS both sit in purple on that board, your second guess creates the exact same three-green, one-purple line in NYT Connections results. Emoji squares preserve color counts and hide specific tiles.</p>
    <p>That explains why two identical mixed rows can appear back to back in a friend&apos;s shared grid. They swapped one purple tile for another purple tile—a valid new guess rather than a duplicate submission.</p>

    <h2 id="mixed">Read mixed rows by counting the largest group</h2>
    <figure className={page.diagram}><figcaption>Four mixed row patterns in NYT Connections results</figcaption>
      <ul className={styles.diagramList}>{[["YYBY","Three plus one · one away"],["GBGB","Two pairs"],["PBPY","One pair and two singles"],["PGYB","Four different groups"]].map(([row,label])=>
        <li key={row}><Strip row={row}/><strong>{label}</strong></li>)}</ul>
    </figure>
    <h3>Two pairs can look convincing</h3>
    <p>Consider a row with two greens and two blues. Internally, each pair might share a crisp link, and a story connecting them can sound persuasive until you submit. NYT Connections results record two pairs because the game strictly checks membership against the four published categories.</p>
    <p>For a row with two purples, one blue and one yellow, ask how many words share one actual group. The largest cluster is the purple pair, meaning at least two words must be replaced—just like a two-pair row, even though two pairs look more symmetrical.</p>
    <h4>Where one away ends</h4>
    <p>One square of every color spans all four groups. Keeping any one tile still requires swapping the other three, yet the game charges just one mistake. To practice recovering from near misses on live boards, try our <Link href="/guides/connections-one-away">one-away practice guide</Link>.</p>

    <h2 id="finish">Recognize wins, losses, and partial Connections results</h2>
    <p>In winning NYT Connections results, look for one solid row of each color. Exactly four solid rows mean a perfect game. With up to three mistakes mixed in, a winning grid can reach seven rows tall—so always inspect solid rows rather than guessing the outcome from height alone.</p>
    <LessonTable caption="How Connections results explained rules classify every grid" headers={["Rows you received","What you can report","What to check"]} rows={[
      ["Four different solid rows","All four groups solved without a miss in the pasted grid.","Count each group once."],
      ["Four mixed rows and no solid rows","The fourth mistake ended this game.","No groups were solved before the limit."],
      ["Two solid rows and one mixed row","Two groups solved and one miss shown.","More rows are needed for the final result."],
    ]}/>
    <h3>Three solid rows leave a single group behind</h3>
    <p>Once three groups leave the board, only four matching words remain. A mixed guess after three solid rows is impossible in genuine NYT Connections results. If a solid green row appears before another mixed row containing green, two separate grids were likely pasted together—our reader flags that automatically.</p>
    <h4>Check for clipped text before calling a loss</h4>
    <p>Two mixed rows at the bottom of a shared grid can look ominous, yet the player still had guesses left. Always check whether all four mistakes appear before assuming someone lost. Removing the final line from a four-miss example immediately turns those rows into a partial excerpt.</p>
    <h3>Can two six-row grids end differently?</h3>
    <p>Yes. Four solves plus two misses make six rows ending in a win, while two solves plus four misses also make six rows ending in a loss. Both grids take up the exact same height in a group chat.</p>
    <figure className={page.diagram}><figcaption>Two six-row paths with opposite outcomes</figcaption>
      <div className={styles.paths}>{([
        ["Win", ["Miss","Solve","Solve","Miss","Solve","Solve"]],
        ["Loss", ["Miss","Solve","Miss","Solve","Miss","Miss"]],
      ] as const).map(([label,turns]) => <div key={label}><b>{label}</b><ol>{turns.map((item,i)=>
        <li data-miss={item === "Miss"} key={i}>{item}</li>)}</ol></div>)}</div>
    </figure>
    <p>The same logic holds for four-row grids: four solid rows mean a flawless win, four mixed rows mean a quick loss, and two of each mean part of the message was clipped when copying.</p>

    <h2 id="compare">Compare two players&apos; Connections results with the same guess count</h2>
    <div className={page.spread}><LessonFigure file="/images/result-grid-tallies.webp"
      alt="Two manual tally counters in different colors, ready to compare two players’ guess totals."
      caption="A guess count measures total submissions while the rows reveal the exact path each solver took."/>
      <div><h3>Ask which group each player found first</h3>
        <p>Imagine two friends sharing perfect four-row NYT Connections results. One went yellow, green, blue, purple; the other achieved a reverse rainbow from purple down to yellow. Both finished cleanly with zero mistakes, yet their solve orders reveal completely different entry points into the puzzle.</p>
        <p>Now compare two five-row winning grids. One player hit a yellow one-away on turn one; the other solved two groups cleanly before splitting the final eight into two pairs. Both used one mistake, but each grid sparks a different post-game conversation.</p>
      </div></div>
    <h4>Why shared squares alone do not show speed or Bot ratings</h4>
    <p>Shared NYT Connections results carry no timer, username, or global solve-rate stats. A quick breakfast solve and a ten-minute careful solve can produce identical squares. For details on publisher ratings and Connections Bot, check <a href="https://thenewyorktimeshelpcenter.helpjuice.com/360011158491-New-York-Times-Games/28525912587924-Connections">the New York Times Help Center</a>.</p>

    <h2 id="copy">How to copy and share Connections results without spoilers</h2>
    <h3>Keep each guess on its own line</h3>
    <p>Tap Share Results after finishing the puzzle to copy your NYT Connections results cleanly. The header and puzzle number can stay above the squares, and our analyzer ignores extra text automatically. You can also type grids using Y, G, B and P when emoji keyboards are inconvenient.</p>
    <p>Try entering YYYB on line one and GGGG on line two above: the reader flags one yellow near miss followed by a clean green solve. Change that B to Y and watch the summary switch to two clean solves and zero mistakes.</p>
    <h3>Share your grid before talking about clues</h3>
    <p>If a friend has not played yet, send only your NYT Connections results and wait before mentioning words or categories. Afterward, compare which word each of you swapped on a one-away row—it tells a far richer story than row count alone.</p>
    <p>To log your daily wins long-term, record your outcome in our <Link href="/connections-streak">streak tracker</Link>, or <a href="#reader">return to the Connections results reader</a> above to inspect another emoji grid.</p>

    <h2 id="faq">NYT Connections Results FAQ</h2>
    {RESULTS_FAQ.map(({ question, answer }) => (
      <div key={question}>
        <h3>{question}</h3>
        <p>{answer}</p>
      </div>
    ))}
  </article>;
}
