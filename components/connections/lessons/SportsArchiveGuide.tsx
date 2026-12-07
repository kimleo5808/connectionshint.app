import { LessonContents, LessonFigure, LessonTable } from "./LessonPage";
import styles from "./lessons.module.css";

const replay = (date: string) => "/connections-sports-edition?date=" + date;
const contents: [string, string][] = [
  ["choosing", "Choose a board without spoilers"],
  ["ballpark", "A souvenir helmet and four golf shots"],
  ["scoring", "Two ways to read a score"],
  ["ties", "How four sports settle a tie"],
  ["names", "Read a team name twice"],
  ["practice", "Build a three-board practice session"],
  ["faq", "Connections Sports Edition Archive FAQ"],
];

export const SPORTS_ARCHIVE_FAQ = [
  {
    question: "How do I replay a past board in the Connections Sports Edition archive?",
    answer:
      "Pick any shaded date in the Connections Sports Edition archive calendar above or type a Connections Sports Edition puzzle number into the lookup box. Each dated link opens that exact 16-word board spoiler-free so you can solve it before seeing categories.",
  },
  {
    question: "Why do Connections Sports Edition numbers differ from classic NYT Connections?",
    answer:
      "Connections Sports Edition launched later than the classic daily puzzle and maintains its own numbering sequence. Always enter the puzzle number printed on a Connections Sports Edition result grid—or pick the calendar date directly inside our Connections Sports Edition archive.",
  },
  {
    question: "What does a crossed-out date mean in the Connections Sports Edition archive?",
    answer:
      "A shaded date in the Connections Sports Edition archive is playable right now, a plain date is upcoming, and a crossed-out date means no verified text board is stored for that day while keeping calendar weekday columns aligned.",
  },
  {
    question: "Can I share a specific Connections Sports Edition archive board with a friend?",
    answer:
      "Yes. Open any past date from the Connections Sports Edition archive and copy the URL containing its ?date= parameter. Both players will load the exact same Connections Sports Edition grid regardless of time zone.",
  },
  {
    question: "Are Connections Sports Edition archive puzzles free to play?",
    answer:
      "Yes. Every shaded board in our Connections Sports Edition archive is free to replay in your browser with progressive hints available if you get stuck on cross-sport trivia or purple wordplay.",
  },
];

export default function SportsArchiveGuide() {
  return <article className={styles.article} aria-label="Connections Sports Edition archive field guide">
    <h2>A field guide to the Connections Sports Edition archive</h2>
    <p>Someone sends you a grid of colored squares after finishing Connections Sports Edition, and by the time you check your phone, the daily board has already rolled over. Find that exact edition inside the Connections Sports Edition archive calendar above and replay it spoiler-free before asking what their last row meant. If you came here to sharpen your cross-sport instincts, the worked Connections Sports Edition boards below each highlight a classic decision you can try yourself.</p>
    <LessonContents links={contents} illustration={<LessonFigure file="/images/sports-archive-helmet.webp"
      alt="Ice cream in a miniature batting helmet beside a serving of ballpark fries."
      caption="On the February 19 Connections Sports Edition board, the helmet belongs at the concession stand."/>}/>
    <h2 id="choosing">Choose a Connections Sports Edition archive board without spoilers</h2>
    <h3>Start with the date on the result</h3>
    <p>If a friend says they played Connections Sports Edition on Tuesday, ask which date appeared above their board. A message sent just after midnight often refers to yesterday&apos;s edition. Open that month in the Connections Sports Edition archive and choose the shaded day. The calendar lists every playable Connections Sports Edition date without revealing a single category, so you can share the dated link and start with the exact same sixteen words.</p>
    <p>If the shared grid shows a number, use the number printed on the Connections Sports Edition result. Classic NYT Connections follows its own separate numbering sequence. Entering a classic puzzle number into the Connections Sports Edition archive can open a valid sports board from an entirely different month, so always double-check the edition date displayed above the grid.</p>
    <h4>What an unavailable day tells you</h4>
    <p>A crossed-out date in the Connections Sports Edition archive means no complete, verified text board exists for that day. An upcoming date appears plain. Missing dates stay visible so weekday columns never shift. For early preview editions of Connections Sports Edition, sharing the exact calendar date is the cleanest way to match boards across time zones.</p>
    <h3>Pick the kind of Connections Sports Edition challenge you want</h3>
    <LessonTable caption="Three starting points in the Connections Sports Edition archive" headers={["If you enjoy…","Open this board","Try this before submitting"]} rows={[
      ["Everyday language", <a href={replay("2025-02-19")}>February 19, 2025</a>, "Give CHIP two meanings."],
      ["Scorekeeping", <a href={replay("2025-03-11")}>March 11, 2025</a>, "Say the numbers aloud as an umpire might."],
      ["Rules across sports", <a href={replay("2026-03-23")}>March 23, 2026</a>, "Picture the moment at the end of regulation."],
    ]}/>
    <p>To test any Connections Sports Edition archive example blind, open its date before reading the walkthrough below. Once a quartet clicks, compare your own mental heading with the official category. A tight match confirms your read, while a looser label shows exactly where a decoy tile could have slipped in.</p>

    <h2 id="ballpark">What is CHIP doing at the ballpark?</h2>
    <p>On <a href={replay("2025-02-19")}>February 19, 2025</a>, CHIP looks right at home beside FRIES and NACHOS. If your first mental image is a stadium concession stand, keeping those words together feels natural—except this board holds more food associations than one four-word group can fit.</p>
    <h3>Make the golfer finish the sentence</h3>
    <p>Try saying “the golfer played a…” before each candidate on this board. CHIP works, and so do DRIVE, PUNCH and PUTT. A punch shot may be the least familiar of the four: picture a golfer keeping a low shot under a tree branch. That single image locks PUNCH into golf and lets you check whether the ballpark food row still needs CHIP.</p>
    <p>FRIES, ICE CREAM, NACHOS and TENDERS form the published category of food served in a miniature baseball helmet. Even if you have never eaten out of a souvenir helmet, removing CHIP to golf leaves four unmistakable ballpark snacks standing together.</p>
    <figure className={styles.diagram}><figcaption>Two readings of one tile</figcaption>
      <div className={styles.mapRoot}>CHIP</div><ul className={styles.branches}>
        <li><strong>At the concession stand</strong><span>A snack. FRIES and NACHOS make this tempting.</span></li>
        <li><strong>On the golf course</strong><span>A shot. DRIVE, PUNCH and PUTT complete the group.</span></li>
      </ul>
    </figure>
    <h4>Try the same test with DRIVE</h4>
    <p>DRIVE can name a football possession or a basketball cut to the basket. Test either reading against the rest of the grid, then compare it with golf shots. Counting valid companions matters far more than counting dictionary meanings—you need the interpretation that leaves the other twelve tiles solvable.</p>
    <p>This Connections Sports Edition puzzle hides a second sports-fan trap. LIONS, TIGERS and BEARS scream pro-team mascots until you read them aloud in order and notice OH MY sitting patiently on the board—completing a famous quote rather than an animal franchise list.</p>

    <h2 id="scoring">Two scoreboards in the Connections Sports Edition archive</h2>
    <p>The <a href={replay("2025-03-11")}>March 11, 2025 board</a> rewards anyone who reads scores aloud. LOVE, 15 and 40 echo a tennis chair umpire, and DEUCE belongs in the exact same voice. Rather than hunting an arithmetic sequence, listen for four calls heard in one sport.</p>
    <h3>Listen for a state or an event</h3>
    <p>The nearby basketball row asks a slightly different question. Picture an announcer calling a made shot: BASKET, BUCKET, FIELD GOAL and MAKE all name the same scoring event. Distinguishing a live score state (tennis) from a completed shot (basketball) keeps both rows clean.</p>
    <LessonTable caption="Three tests for a scoring word" headers={["Prompt","A tile that passes","What it explains"]} rows={[
      ["What might the tennis umpire call?", "DEUCE", "A state of the game can have a spoken name."],
      ["What did the basketball player get?", "A BUCKET", "A successful shot can have an informal name."],
      ["Whose story does this number belong to?", "24", "A number can identify a player as well as a score."],
    ]}/>
    <h4>Give the extra number a chance</h4>
    <p>Number 24 is a classic Connections Sports Edition decoy. Sitting beside 15 and 40, another numeral looks tempting for tennis—yet 24 belongs with GIANTS, SAY HEY KID and THE CATCH for baseball legend Willie Mays. Parking 24 beside Willie Mays immediately opens room for DEUCE in tennis.</p>
    <p>After finishing this board from the Connections Sports Edition archive, cover the category titles and describe each quartet to a non-sports friend. Hearing what an umpire calls versus what a fan shouts after a shot turns sports jargon into clean, shareable clues.</p>

    <h2 id="ties">How four sports settle a tie</h2>
    <div className={styles.spread}><LessonFigure file="/images/sports-archive-curling.webp" alt="Curling stones on the rings beside an inset of a hockey puck and net."
      caption="An extra end and a shootout take different forms yet both decide a tie."/>
      <div><h3>Look for a shared job across sports</h3>
        <p>On <a href={replay("2026-03-23")}>March 23, 2026</a>, baseball fans spot EXTRA INNINGS right away and hunt for three more baseball phrases. Pause the game clock instead: regulation just ended level. How do different leagues break a deadlock?</p>
        <p>EXTRA END comes from curling, OVERTIME extends regulation, and SHOOTOUT switches to tie-breaking attempts. All four tiles resolve a tied contest even though one uses a different format from extra periods.</p>
      </div></div>
    <figure className={styles.diagram}><figcaption>From one game situation to four tiles</figcaption>
      <div className={styles.mapRoot}>Tied score</div><ul className={styles.branches}>
        <li><strong>Extend play</strong><span>Extra innings · Extra end · Overtime</span></li>
        <li><strong>Take attempts</strong><span>Shootout</span></li>
      </ul></figure>
    <h4>Use the outlier to improve the label</h4>
    <p>If your working label was “extra periods,” SHOOTOUT forces a sharper revision: “ways to decide a tie.” Updating a narrow heading to cover the fourth valid tile is a core skill across the entire Connections Sports Edition archive.</p>
    <p>That same Connections Sports Edition board sets up a sound-alike trap with SHOTGUN. Rather than joining SHOOTOUT, SHOTGUN lines up beside WILDCAT, WISHBONE and the single letter I as classic football offensive formations.</p>

    <h2 id="names">When a team name doubles as a Connections Sports Edition clue</h2>
    <h3>Keep the exact word on the tile</h3>
    <p>Look back at the March 23 Connections Sports Edition board and consider CARDINALS. ARIZONA and ST. LOUIS form a clean pro-sports pair while LOUISVILLE and BALL STATE complete the quartet from college athletics. Restricting your search to one pro league misses half of many Connections Sports Edition categories—the shared nickname bridges both levels.</p>
    <p>Next open <a href={replay("2025-02-23")}>February 23, 2025</a> in the Connections Sports Edition archive and read CECIL, PRINCE, CATCHER and SHORTSTOP. A catcher and shortstop are fielders, while Cecil Fielder and Prince Fielder share that exact surname. Wordplay mixing positions with athlete last names is a signature purple twist in Connections Sports Edition.</p>
    <h4>Try a clue that works for all four fielders</h4>
    <p>Suppose a partner knows baseball positions but not Cecil or Prince Fielder. Asking which word belongs on the back of both players&apos; jerseys unlocks the surname connection while leaving both first names for them to pair with infield positions.</p>
    <p>Inspecting leftovers pays off on that same Connections Sports Edition puzzle. PITCH tempts baseball solvers until you pair it with GROUNDS, FIELD and TURF as soccer playing surfaces—a clean cross-sport meaning swap.</p>
    <h4>Make the location do some work</h4>
    <p>On <a href={replay("2025-03-28")}>March 28, 2025</a>, GRITTY and the PHILLIE PHANATIC carry a Philadelphia fan halfway to a quartet, while SWOOP and FRANKLIN finish the city&apos;s mascot lineup. Asking what kind of arena figure joins the first pair helps identify unfamiliar names in the Connections Sports Edition archive.</p>

    <h2 id="practice">Build a three-board Connections Sports Edition archive session</h2>
    <h3>Save the word with two homes</h3>
    <p>Start with February 19 from the Connections Sports Edition archive before checking answers. Write two sentences using one ambiguous tile two ways and circle the reading that attracts three partners. Comparing opening instincts with a friend reveals how differently two sports fans read the same sixteen tiles.</p>
    <h3>Write the narrowest clue you can defend</h3>
    <p>On March 11, write a spoiler-free hint for the tennis row. “Sports numbers” lets 24 sneak in and drops LOVE, whereas “what a tennis umpire announces during a game” fits all four Connections Sports Edition tiles precisely.</p>
    <h3>Explain the least familiar member</h3>
    <p>Finish your Connections Sports Edition archive practice with March 23. Explain your least familiar tile—like EXTRA END—in a complete sentence about a tied curling match. Connecting unfamiliar terms to game situations sticks far better than memorizing isolated trivia.</p>
    <h4>Compare notes after both players finish</h4>
    <p>Ask each player which tile forced a mid-round pivot—a football fan spots WISHBONE immediately while a hockey or curling fan spots tie-breakers first. Combining those perspectives makes future Connections Sports Edition boards much faster to crack.</p>
    <p>Ready for a fresh puzzle? Scroll back up to the Connections Sports Edition archive calendar and pick any shaded date. If three tiles click and the fourth keeps failing, drill swap logic in our <a href="/guides/connections-one-away">one-away guide</a>, or visit <a href="https://www.nytimes.com/athletic/connections-sports-edition/">The Athletic&apos;s Sports Edition</a> for today&apos;s publisher board.</p>

    <h2 id="faq">Connections Sports Edition Archive FAQ</h2>
    {SPORTS_ARCHIVE_FAQ.map(({ question, answer }) => (
      <div key={question}>
        <h3>{question}</h3>
        <p>{answer}</p>
      </div>
    ))}
  </article>;
}
