import Link from "next/link";
import { LessonContents, LessonFigure, LessonTable } from "../lessons/LessonPage";
import lesson from "../lessons/lessons.module.css";
import styles from "./scratchpad.module.css";

export const SCRATCHPAD_FAQ = [
  {
    question: "Does this NYT Connections scratchpad spoil today's answers?",
    answer: "No. Our NYT Connections scratchpad never reveals categories, colors, or solutions. It loads today's 16 tiles in alphabetical order so you can organize draft groups freely before submitting live guesses in the game.",
  },
  {
    question: "How do I move tiles in the Connections scratchpad?",
    answer: "In this free Connections scratchpad, you can tap two tiles to swap them, drag one tile onto another with a mouse, or use Tab plus Enter/Space on a keyboard. Your row notes stay attached to rows A through D while you test swaps.",
  },
  {
    question: "Can I paste my own 16 words into the Connections scratchpad?",
    answer: "Yes. Open the Paste your own 16 words panel above the NYT Connections scratchpad and separate multi-word tiles with commas, tabs, or new lines. Spaces inside phrases like FIRE TRUCK stay intact inside a single tile.",
  },
  {
    question: "Are my draft rows saved if I refresh the Connections scratchpad?",
    answer: "Yes. This Connections scratchpad saves each board's tile layout and row notes locally in your browser. Today's board, the two archive boards, and your pasted board each keep separate slots so you can switch freely.",
  },
  {
    question: "Why use an NYT Connections scratchpad instead of guessing directly?",
    answer: "An NYT Connections scratchpad lets you resolve five-word overlaps and check all four groups simultaneously before spending a single mistake. It is especially useful when protecting a streak or planning a Reverse Rainbow.",
  },
];

export default function ScratchpadGuide() {
  return (
    <article className={lesson.article} aria-label="NYT Connections scratchpad guide">
      <h2>How to use our NYT Connections scratchpad</h2>
      <p>An NYT Connections scratchpad gives you somewhere to organize possible groups while you think through the rest of the board. On this free Connections scratchpad, every tile has one seat: swap two words and you immediately see what the move does to both rows. There is no answer button anywhere on the Connections scratchpad, so once you like all four groups, simply take them back to your live game.</p>
      <p>Try the Connections scratchpad controls with a historical board if you want to save today&apos;s words for later. The NYT Connections scratchpad walkthroughs below discuss puzzles 5 and 8 from June 2023, both available in the board menu above. Arrange the words on the Connections scratchpad first or follow along swap by swap.</p>
      <LessonContents links={[
        ["moves", "Move tiles and keep a draft"],
        ["mustard", "Puzzle 5 and the spare condiment"],
        ["king", "Puzzle 8 and two ways to read KING"],
        ["last-eight", "Compare the final eight words"],
        ["paste", "Paste custom boards"],
        ["finish", "Take a finished draft to the game"],
        ["faq", "Connections scratchpad FAQ"],
      ]} illustration={<figure className={lesson.diagram}>
        <figcaption>What one swap changes</figcaption>
        <ol className={lesson.timeline}>
          <li><strong>Choose a tile</strong><span>Pick the word you have doubts about.</span></li>
          <li><strong>Choose its partner</strong><span>The two tiles trade places.</span></li>
          <li><strong>Read both rows</strong><span>Try each name on its new fourth member.</span></li>
        </ol>
      </figure>}/>

      <h2 id="moves">Move tiles and track ideas in the NYT Connections scratchpad</h2>
      <h3>Use a tap, a drag or the keyboard</h3>
      <p>Tap a tile once to mark it and tap a second tile to exchange their positions. You can also drag one word directly onto another with a mouse. On a keyboard, use Tab to reach the first tile, press Enter or Space, then repeat on the second. Selecting the first tile again cancels the pending move and leaves the row intact.</p>
      <p>Start your NYT Connections scratchpad draft with just two words you trust. If you see a pair that could both follow the same missing word, bring them into row A. Leave the other two seats in that row occupied for now—they make convenient slots to swap into later.</p>
      <h3>Give every row a name that can fail</h3>
      <p>Use the row note to write something a fourth word could prove wrong. “Things at a concert” admits tickets, drums, coats and people. “Instruments you strike” asks every tile to pass a stricter test. If the fourth candidate only passes after changing your note, the Connections scratchpad just saved you a mistake.</p>
      <p>The letters A through D on this free Connections scratchpad mark your four draft groups. Some solvers reserve row D for leftovers that lack a home, while others build their strongest idea in row A. You can edit any row note anytime—even after a promising row falls apart.</p>
      <h4>Keep your note when you undo a swap</h4>
      <p>Undo swap restores the previous tile positions on the current board while leaving your row notes intact. This lets you compare two arrangements against the exact same category labels. Switching boards or refreshing starts a fresh undo history while preserving your saved layout.</p>

      <h2 id="mustard">Puzzle 5: an extra condiment on the table</h2>
      <div className={lesson.spread}>
        <div>
          <h3>Build the lunch-counter row</h3>
          <p>Open Archive #5 in the NYT Connections scratchpad menu. KETCHUP, MAYO, RELISH and MUSTARD sit naturally together at a lunch counter. Place those four in row A and label it “condiments.” Trouble appears when you scan the remaining twelve tiles and spot TARTAR, a fifth condiment candidate.</p>
          <p>Write the rivals right into your row note: “Condiments, mustard or tartar?” That margin note keeps the tie visible while leaving all five words in play. Spotting a real five-word overlap early is where an NYT Connections scratchpad shines.</p>
        </div>
        <LessonFigure file="/images/scratchpad-mustard.webp" alt="A jar of mustard beside a mustard-yellow wooden playing piece." caption="Set the lunch counter beside a Clue board and MUSTARD has two plausible jobs."/>
      </div>
      <h3>Build a second row before spending a guess</h3>
      <p>Find GREEN, PLUM and SCARLET on the grid. Treat these as Clue characters: moving MUSTARD into row B gives you a clean fourth suspect. Try TARTAR in that same seat and the Clue label collapses. Building row B inside the NYT Connections scratchpad breaks the tie without risking a single mistake.</p>
      <figure className={lesson.diagram}>
        <figcaption>One swap fixes both draft rows</figcaption>
        <div className={styles.flow}>
          {[
            ["A before", "KETCHUP", "MAYO", "RELISH", "MUSTARD"],
            ["B before", "GREEN", "PLUM", "SCARLET", "TARTAR"],
            ["A after", "KETCHUP", "MAYO", "RELISH", "TARTAR"],
            ["B after", "GREEN", "PLUM", "SCARLET", "MUSTARD"],
          ].map(([label, ...words]) => <div key={label}><strong>{label}</strong><span>{words.map(w => <b key={w}>{w}</b>)}</span></div>)}
        </div>
      </figure>
      <p>Make that single exchange on the scratchpad and inspect the remaining eight tiles. HULU, NETFLIX, PEACOCK and PRIME form streaming services, while BLUE, DOWN, GLUM and LOW describe a sad mood. BLUE could have tempted you toward color names earlier, so sorting all four rows confirms every seat.</p>
      <h4>Use the archive to check your reasoning</h4>
      <p>Open the <Link href="/connections-hint/2023-06-16">puzzle 5 archive entry</Link> after completing your draft to compare your notes with the published groups. Check tile membership first, then notice how the official heading frames the rule cleanly for all four words.</p>

      <h2 id="king">Puzzle 8: two homes for KING and QUEEN</h2>
      <div className={lesson.spread}>
        <LessonFigure file="/images/scratchpad-king.webp" alt="A black chess king stands beside a small made-up bed on a chessboard." caption="In Archive #8, KING names both a chess piece and a mattress size."/>
        <div>
          <h3>Distinguish the game from its pieces</h3>
          <p>Switch to Archive #8 in the Connections scratchpad. Put CHESS, KING and QUEEN together and try naming the row “games you can play.” You play chess, whereas king and queen are pieces moved inside a game. Writing that draft label exposes the subtle category shift immediately.</p>
          <p>Look for three titles you can play in the exact same sense as chess. BACKGAMMON and CHECKERS fit right away, and GO joins them once you stop reading it as a verb. Drag GO into the fourth seat and every tile now names a board game.</p>
        </div>
      </div>
      <h3>Let the plainest words decide the label</h3>
      <p>Pull FULL and TWIN into row B before placing KING and QUEEN. Picture shopping for fitted sheets: all four words name mattress sizes. Using the NYT Connections scratchpad to park KING and QUEEN beside FULL and TWIN gives two everyday words a tight, unambiguous home.</p>
      <LessonTable caption="Three drafts from the June 19, 2023 board" headers={["Working note", "Test the words", "Decision"]} rows={[
        ["Chess-related", "CHESS, KING and QUEEN fit the scene in different roles.", "Keep looking for a single role."],
        ["Board games", "BACKGAMMON, CHECKERS, CHESS and GO are all game titles.", "Keep this row together."],
        ["Mattress sizes", "FULL, KING, QUEEN and TWIN all fit a bedding order.", "Give the two royal words these seats."],
      ]}/>
      <p>Check the remaining rows in the <Link href="/connections-hint/2023-06-19">puzzle 8 archive entry</Link> once your layout is complete. One row lists red objects including FIRE TRUCK and CHERRY, while the purple row links PIANO, FLORIDA, CRYPTOGRAPHY and LOCKSMITH through the word keys.</p>

      <h2 id="last-eight">Compare the final eight words</h2>
      <h3>Write down both explanations</h3>
      <p>Suppose you already trust rows A and B in your NYT Connections scratchpad and feel unsure about one word in rows C and D. Leave the first eight tiles untouched, write notes for both unfinished rows, and swap just the two disputed words. That gives you a clean side-by-side comparison where only one decision changes.</p>
      <p>Ask which row label became sharper and which word lost its only natural home. If both rows improve, keep the swap. If one row turns into random leftovers, press Undo swap and re-examine the three tiles you assumed were safe.</p>
      <h4>Work through a one-away clue on paper first</h4>
      <p>If your live game already flashed one away, line up those four submitted tiles in row A of this free Connections scratchpad. You know three belong together and one is an outsider. Place the candidate outsider in another row where it genuinely fits before burning another guess. You can also drill near misses with our <Link href="/guides/connections-one-away">one-away practice guide</Link>.</p>

      <h2 id="paste">Paste multi-word tiles into the NYT Connections scratchpad</h2>
      <h3>Choose separators that preserve each tile</h3>
      <p>Open “Paste your own 16 words” above the grid. If you copied four rows of four cells from a spreadsheet, tabs and line breaks split every tile cleanly. When typing by hand, separate each complete tile with a comma or new line so phrases stay intact.</p>
      <LessonTable caption="How the scratchpad parses pasted text" headers={["Your text", "Tiles created", "Why"]} rows={[
        ["FIRE TRUCK", "One", "A space stays inside a tile."],
        ["FIRE TRUCK, STOP SIGN", "Two", "A comma ends the first tile."],
        ["One spreadsheet row of four cells", "Four", "Each tab starts a new entry."],
        ["KING, king", "Duplicate warning", "Capitalization does not make a new word."],
      ]}/>
      <p>In puzzle 8, FIRE TRUCK and STOP SIGN each occupy one seat even though both contain two printed words. Splitting on commas or new lines keeps multi-word phrases intact so all sixteen tiles load cleanly.</p>
      <h4>Return to a saved draft</h4>
      <p>Check the date beneath the grid when opening today&apos;s board on the NYT Connections scratchpad. Fresh text editions load alphabetically so opening rows never leak hints. On image-tile editions, or while waiting for the next puzzle, both archive slots stay ready.</p>
      <p>Today&apos;s puzzle, both archive boards, and your pasted custom board each maintain an independent layout in this browser. Switching slots lets you test an archive example without disturbing your active NYT Connections scratchpad draft, and a friend on another device can organize the same puzzle independently to compare category notes.</p>

      <h2 id="finish">Take your Connections scratchpad draft back to the game</h2>
      <p>Before leaving the Connections scratchpad, hide or ignore your row notes and name all four groups from the tiles alone. Read row D as critically as row A, especially if row D formed out of leftovers. When every row holds up, submit your four groups in the live game—or look up an unknown board in our <Link href="/connections-solver">Connections solver</Link>. Your free Connections scratchpad stays ready whenever you need to test another swap.</p>

      <h2 id="faq">NYT Connections Scratchpad FAQ</h2>
      {SCRATCHPAD_FAQ.map(({ question, answer }) => (
        <div key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </div>
      ))}
    </article>
  );
}
