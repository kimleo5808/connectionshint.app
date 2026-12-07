import { LessonContents, LessonFigure, LessonTable } from "@/components/connections/lessons/LessonPage";
import lesson from "@/components/connections/lessons/lessons.module.css";
import type { FrequencyRow } from "@/lib/connections-word-frequency";
import { LEVEL_COLORS } from "@/types/connections";
import styles from "./frequency.module.css";

export const COMMON_WORDS_FAQ = [
  {
    question: "How are the most common Connections words ranked on this page?",
    answer:
      "The most common Connections words are ranked by how many distinct past NYT Connections boards included that exact tile. Opening any row shows its yellow, green, blue, and purple split plus the latest matching dates.",
  },
  {
    question: "Why do the most common Connections words keep coming back?",
    answer:
      "Short English nouns and verbs with multiple meanings—such as RING, JACK, BALL, and PITCH—work across literal groups, idioms, and purple wordplay, making them the most common Connections words for puzzle editors to reuse.",
  },
  {
    question: "Can I filter common Connections words by difficulty color or year?",
    answer:
      "Yes. Use the year and group color filters above the table to see the most common Connections words inside a single calendar year or within one difficulty tier such as purple or blue.",
  },
  {
    question: "Do category titles count toward the most common Connections words list?",
    answer:
      "No. Only the sixteen playable tiles printed on each classic NYT board count toward the most common Connections words index. Words mentioned only inside a category heading are excluded.",
  },
  {
    question: "How does studying common Connections words improve daily solving?",
    answer:
      "Reviewing the most common Connections words trains you to test secondary meanings immediately instead of locking onto the first literal definition you see, which cuts down on red herring mistakes.",
  },
];

export function FrequencyGuide({ chart }: { chart: FrequencyRow[] }) {
  const scale = Math.max(1, ...chart.flatMap(row => row.colors));
  return <article className={lesson.article}>
    <LessonContents links={[
      ["ranking", "Read a frequency rank"],
      ["ring", "RING on three boards"],
      ["jack", "JACK in a different role"],
      ["color", "Compare group colors"],
      ["practice", "Try a blind comparison"],
      ["method", "What the archive counts"],
      ["faq", "Common words FAQ"],
    ]} illustration={<LessonFigure file="/images/word-frequency-ring.webp"
      alt="A gold ring, rotary telephone and service bell on a wooden counter"
      caption="One spelling can name an object, describe a sound or tell someone what to do—the hallmark of the most common Connections words." />} />

    <h2 id="ranking">How often do the most common Connections words come back?</h2>
    <p>Start with all years and all four colors to view the full list of the most common Connections words. The first row answers a precise question: which complete tile appears on the largest number of past puzzle dates in this archive. Open any row to see how those appearances divide among the colors, and use the three most recent dates as a starting point.</p>
    <h3>Read the number beside the word</h3>
    <p>Imagine finding BALL twice in an old puzzle recap. A writer might say it in the introduction and repeat it in the explanation. Those mentions give BALL just one appearance in the most common Connections words table if it was actually a tile on that board. If a word appeared only in a category title, the recap contributes nothing to its count.</p>
    <p>The spelling matters when comparing common Connections words. A masked ball is a ball, but MASKED BALL and BALL occupy different squares in the index. Type BALL into the filter and both spellings can surface if each has recurred in your selected range. Read the tile name before you compare counts, because the letters you enter can occur anywhere in it.</p>
    <h4>What a tie looks like</h4>
    <p>Two tiles on the same number of boards share a rank among the most common Connections words. If the first two tie, the next tile ranks third. Alphabetical order tells you where to find a word among its peers. Searching for part of its spelling leaves the rank in place, so the first result of a narrow search might be well outside the top ten.</p>
    <h4>Can common Connections words return the very next day?</h4>
    <p>BALL did. On <a href="/connections-hint/2025-01-03">January 3, 2025</a>, it appeared beside ARCH, HEEL and SOLE. You could point to each answer on a foot. On <a href="/connections-hint/2025-01-04">January 4</a>, it sat with CRUMPLE, SCRUNCH and WAD. Picture a loose sheet of paper in your hand and try each word as an instruction. Those two adjacent dates give BALL as much weight in the most common Connections words ranking as two dates a year apart.</p>
    <h3>Change one filter at a time</h3>
    <p>Choose a year and leave the color open to see which common Connections words recurred during that edition year. Then select blue. A word needs two blue appearances in that year to stay on the list. You can now answer two different questions about the same tile: was it among the most common Connections words overall, and did one color account for repeated uses?</p>

    <h2 id="ring">Three ways RING behaves among the most common Connections words</h2>
    <p>Cover the group names in the table and look at the companions. With DIAL and PHONE on the table, read RING as something one person can do to reach another. With CHAIN and BANGLE in view, picture something you might take off before washing your hands. As with most common Connections words, the shift comes from the other squares rather than the tile itself.</p>
    <LessonTable caption="Three RING appearances from the most common Connections words index" headers={["Archive board", "Other three tiles", "Reading of RING"]} rows={[
      [<a key="phone" href="/connections-hint/2025-02-27">#627 · Feb 27, 2025</a>, "CALL, DIAL, PHONE", "Contact someone by telephone"],
      [<a key="jewel" href="/connections-hint/2025-12-03">#906 · Dec 3, 2025</a>, "BANGLE, CHAIN, CHARM", "A piece of jewelry"],
      [<a key="box" href="/connections-hint/2026-04-14">#1038 · Apr 14, 2026</a>, "BELL, GLOVES, ROUND", "The space for a boxing match"],
    ]} />
    <h3>Why two convincing words can mislead</h3>
    <p>BELL and RING make an especially tempting pair, a trap that shows up often with common Connections words. Read them aloud and one seems to finish the thought started by the other. Now bring in GLOVES and ROUND from the same board. A doorbell supplies neither a standard pair of gloves nor a timed round. A boxing match gives each item a job you can explain without stretching the clue.</p>
    <p>Try replacing RING with one short definition in each row. “Call” works in the first. “Band” is closer in the second. In the third, a place makes more sense than either a call or a piece of jewelry. This substitution exercise works across all the most common Connections words and quickly reveals when a proposed category is too broad.</p>
    <h4>Can the same meaning come back?</h4>
    <p>Compare the two green finger groups on <a href="/connections-hint/2024-07-31">July 31, 2024</a> and <a href="/connections-hint/2026-10-02">October 2, 2026</a>. Both use LITTLE, MIDDLE and RING. The remaining tile changes from POINTER to INDEX. A higher total for RING in the most common Connections words ranking records both dates, even when the underlying sense repeats.</p>

    <h2 id="jack">JACK: another standout on the most common Connections words list</h2>
    <div className={lesson.spread}>
      <LessonFigure file="/images/word-frequency-jack.webp" alt="A playing card with a court figure, a steel scissor jack and a wedge of pale cheese"
        caption="Three things someone might mean by JACK, one of the most common Connections words in the archive." />
      <div><h3>Identify the kind of list</h3>
        <p>Consider the JACK in <a href="/connections-hint/2024-05-02">puzzle #326</a>. CHOCK, TIRE and WRENCH place it beside a car with a flat. Try the narrower heading “tools.” A tire gives you trouble immediately. Describing the four as things used to fix a flat accommodates both the equipment and the part being handled.</p>
        <p>In <a href="/connections-hint/2025-05-25">puzzle #714</a>, ACE, KING and QUEEN put JACK in a deck of cards. In <a href="/connections-hint/2025-06-25">puzzle #745</a>, BLUE, GOAT and SWISS point to cheese. Both groups were yellow, showing why common Connections words still require checking all four companions.</p>
      </div>
    </div>
    <h3>Try a frame that fits every companion</h3>
    <p>For the cheese board, imagine ordering a slice of each kind at a counter. “Swiss cheese” and “goat cheese” sound ordinary. Jack fits once you supply the familiar name Monterey Jack. On the card board you can draw a jack, an ace, a king or a queen. The verb you choose helps unlock many of the most common Connections words when nouns double as names or idioms.</p>
    <h4>A fourth reading that the illustration leaves open</h4>
    <p>When BILLY, BUCK and RAM sit beside JACK, none of the pictured objects is much help. Here JACK names a male donkey. Check <a href="/connections-hint/2025-09-05">puzzle #817</a> and see what happens if you try “farm animals” as your heading. Like other common Connections words, the shared detail about the sex of the animals explains those exact four names.</p>

    <h2 id="color">What group colors tell you about the most common Connections words</h2>
    <p>RING and JACK make a tidy comparison among the most common Connections words in 2025. Look at their totals first, then follow each color across the two rows of the chart. Yellow accounts for more of one word’s appearances, while blue accounts for the same number in both. Counting colors makes a difference visible even when overall repeat counts look identical.</p>
    <figure className={styles.chart}>
      <figcaption>Color split for two most common Connections words in 2025 (RING vs JACK)</figcaption>
      <table><thead><tr><th scope="col">Group</th>{chart.map(row => <th scope="col" key={row.word}>{row.word}</th>)}</tr></thead>
        <tbody>{Object.values(LEVEL_COLORS).map((color, index) => <tr key={color}>
          <th scope="row">{color}</th>{chart.map(row => <td key={row.word}>
            <div><span className={styles.barTrack} aria-hidden="true"><i data-color={color} style={{ width: (100 * row.colors[index] / scale) + "%" }} /></span>
            <strong>{row.colors[index]}</strong></div>
          </td>)}
        </tr>)}</tbody></table>
    </figure>
    <h3>A color belongs to a group on a date</h3>
    <p>Open the 2025 results for RING and compare the blue appearances in June and July. A crime ring is an organization. To ring at a front door is an action. Both groups carry blue in the archive. Even among the most common Connections words, filing a tile under a single “blue meaning” breaks down quickly.</p>
    <p>A zero in this chart has a narrow interpretation. It means that none of the included 2025 boards placed that spelling in that color. The archive tells you how common Connections words behaved in that window, not which color they must take next. Reopen all years if you want to see whether the zero survives a longer comparison.</p>
    <h4>Which denominator answers your question?</h4>
    <p>Three of RING’s six appearances in 2025 were yellow. That makes yellow half of the dates on which you saw RING that year. To work out how often you could have encountered a yellow RING across all 2025 games, divide three by the full puzzle count shown under the 2025 filter. Those two fractions answer different questions about the same repeated Connections words.</p>

    <h2 id="practice">A five-minute exercise with the most common Connections words</h2>
    <h3>Choose the word before you look at its categories</h3>
    <p>Pick a tile from the most common Connections words whose spelling you recognize and write two everyday uses of it. For PITCH, you might think about a singer trying to hit a note and a player throwing a ball. Give each use three possible companions. The choice of companions will tell you more about your guesses than the number of definitions you can recite.</p>
    <p>Open <a href="/connections-hint/2025-03-28">March 28, 2025</a> and <a href="/connections-hint/2026-03-17">March 17, 2026</a> with those guesses in mind. On the first date, CHUCK, PELT and SLING are alternative actions. They narrow the ballpark idea to the act of throwing. On the second date, KEY, SCALE and TONE name concepts you might discuss in a music lesson. Decide which of your proposed companions would actually belong.</p>
    <h4>Keep a note you can use again</h4>
    <p>For each date, record a companion that ruled out your first reading. Suppose you initially read PITCH as a sales presentation. SLING makes that reading difficult to sustain, even though you might pitch something to a customer. Keeping SLING next to the date gives you a concrete cue when common Connections words reappear later.</p>
    <p>Trade notes with another player using only the date, one of the most common Connections words, and a single companion. Give your partner PITCH and KEY first. Once they propose a category, add SCALE and see whether they can name the remaining member before opening the puzzle. Then switch roles with a different dated appearance of PITCH.</p>
    <LessonTable caption="Choose the right tool for studying common Connections words" headers={["Your question", "Where to look", "What to compare"]} rows={[
      ["Which tiles recur most?", <a key="rank" href="#rankings">Most common Connections words</a>, "Number of distinct puzzle dates"],
      ["When did I see one exact tile?", <a key="finder" href="/connections-word-finder">Connections word finder</a>, "Dates, groups and companions"],
      ["What else was on that board?", <a key="archive" href="/connections-hint">Puzzle archive</a>, "All four groups for one date"],
    ]} />

    <h2 id="method">How this most common Connections words index counts puzzles</h2>
    <h3>Where the dates come from</h3>
    <p>This most common Connections words ranking reads the classic daily Connections boards held in the Connections Hint archive. Each dated puzzle contributes once, and the current New York edition stays out until its date has passed. The period printed above the table shows the first and last eligible dates for your selected year, while Sports Edition and practice games remain separate.</p>
    <p>The date range matters when you compare two years of common Connections words. The 2023 archive begins in June, and a year still in progress ends with the latest eligible past puzzle. A word can lead a shorter period on fewer appearances than it takes to lead a longer one, so check the total puzzle count when comparing shares.</p>
    <h3>How the index treats spelling and pictures</h3>
    <p>Capitalization, repeated spaces and typographic versions of an apostrophe are normalized before counting the most common Connections words. Meaningful spelling differences stay visible: a plural has its own entry, and a complete phrase gets a line of its own if it recurs. A search for part of a spelling can return several lines, yet each line counts only that complete tile.</p>
    <p>Boards marked as picture editions are left out because an archive description of a drawing could introduce words the player never saw. Emoji boards also fall outside the most common Connections words index. On a mixed text board, an individual tile must contain at least one letter to qualify, while standalone digits or punctuation add no appearance.</p>
    <h4>Check a surprising result</h4>
    <p>Open any entry in the most common Connections words table and follow a dated puzzle link. Find the exact tile among its three companions and check its color. The full word history link opens a wider lookup across the archive, including dates outside your selected year, so carry your year and color filters with you if you want to reproduce a count.</p>

    <h2 id="faq">Most Common Connections Words FAQ</h2>
    {COMMON_WORDS_FAQ.map((item) => (
      <div key={item.question}>
        <h3>{item.question}</h3>
        <p>{item.answer}</p>
      </div>
    ))}
  </article>;
}
