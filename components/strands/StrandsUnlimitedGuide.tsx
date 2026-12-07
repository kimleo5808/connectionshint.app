import Link from "next/link";
import { LessonContents, LessonFigure, LessonTable } from "../connections/lessons/LessonPage";
import lesson from "../connections/lessons/lessons.module.css";
import styles from "./strands-unlimited.module.css";

export const STRANDS_UNLIMITED_FAQ = [
  {
    question: "Where can I play Strands Unlimited free without a subscription or sign-up?",
    answer:
      "You can play Strands Unlimited free right here on ConnectionsHint with zero login, no subscription, and no daily countdown. Every board uses a classic 6x8 (48-letter) grid with an edge-to-edge golden Spangram and instant switching to the next unplayed puzzle.",
  },
  {
    question: "What is a Spangram in Strands Unlimited?",
    answer:
      "A Spangram is the signature theme word or phrase in Strands Unlimited that summarizes the entire board and stretches continuously from one border to the opposite border (left-to-right or top-to-bottom). Once solved, the Spangram locks in amber gold and divides the remaining 6x8 grid into neat regions.",
  },
  {
    question: "How many letters are on a Strands Unlimited board, and are any left over?",
    answer:
      "Every Strands Unlimited board contains exactly 48 letters arranged in 6 columns by 8 rows. Every single letter belongs to either a blue theme word or the golden Spangram—no letters are wasted and no two theme paths overlap.",
  },
  {
    question: "How does the 3-word hint meter work in Strands Unlimited?",
    answer:
      "Finding any three valid non-theme words of at least 4 letters fills the 3-segment Hint Meter and unlocks one hint. Pressing Use Hint highlights the exact letters of an unsolved theme word in dashed blue rings, and pressing it a second time marks the starting letter for free.",
  },
  {
    question: "Can words bend diagonally or cross over each other in Strands Unlimited?",
    answer:
      "Words in Strands Unlimited can twist and bend freely in all eight directions—horizontally, vertically, and diagonally—without staying in straight lines. However, no cell is reused within a word, and final theme word paths never overlap or cross each other.",
  },
  {
    question: "What is the difference between Strands Unlimited and official NYT Strands?",
    answer:
      "Official NYT Strands publishes one daily puzzle per day and locks its past archive behind a paid Games subscription. ConnectionsHint's Strands Unlimited NYT-style hub lets you play 36 handcrafted 6x8 themed boards back-to-back for free with category filters, unplayed-only tracking, and private local stats.",
  },
  {
    question: "Can I play Strands Unlimited by both dragging and tapping on mobile or desktop?",
    answer:
      "Yes. You can either click and drag smoothly across adjacent letters to trace a word in one stroke, or tap/click letters one by one and tap the final letter (or press Submit Word) to lock it in on phones, tablets, and laptops.",
  },
  {
    question: "Do I need an account to save my Strands Unlimited streak and solved boards?",
    answer:
      "No account is required. ConnectionsHint stores your solved board IDs, win streak, zero-hint wins, and Spangram-first stats privately in your browser's localStorage so Unplayed only automatically serves fresh boards.",
  },
];

interface StrandsUnlimitedGuideProps {
  totalBoards: number;
  categoryCounts: Record<string, number>;
}

export default function StrandsUnlimitedGuide({
  totalBoards,
  categoryCounts,
}: StrandsUnlimitedGuideProps) {
  return (
    <article className={lesson.article} aria-label="Strands Unlimited Free rules, Spangram strategy, and FAQ">
      {/* GEO Quick-Answer Box */}
      <div className={styles.tldrBox}>
        <strong>Quick Summary · ConnectionsHint Strands Unlimited</strong>
        <p>
          <strong>Strands Unlimited</strong> on <strong>ConnectionsHint</strong> lets you play{" "}
          <strong>{totalBoards} handcrafted 6×8 (48-letter) NYT-style Strands puzzles</strong> free in your browser with
          no daily cap and zero sign-up. Trace eight-way paths by dragging or tapping to uncover every{" "}
          <strong>blue theme word</strong> and the edge-to-edge <strong>golden Spangram</strong>, charge hints with{" "}
          <strong>3 non-theme words</strong>, and filter by category or <strong>Unplayed only</strong>.
        </p>
      </div>

      <LessonContents
        links={[
          ["what-is", "What is Strands Unlimited?"],
          ["how-to-play", "How to play Strands Unlimited"],
          ["spangram", "Mastering the golden Spangram"],
          ["comparison", "Strands Unlimited vs official NYT Strands"],
          ["strategies", "5 strategies for zero-hint wins"],
          ["more-games", "More free unlimited word games"],
          ["faq", "Strands Unlimited FAQ"],
        ]}
        illustration={
          <LessonFigure
            file="/images/strands-unlimited-hero-grid.webp"
            alt="Overhead editorial illustration of a ceramic Strands letter grid with a golden edge-to-edge Spangram path, ocean-blue connected theme word clusters, and a brushed brass infinity symbol"
            caption={`Play Strands Unlimited across ${totalBoards} verified 6×8 boards—every letter used, one golden Spangram per puzzle, and instant endless restarts.`}
          />
        }
      />

      {/* Section 1 */}
      <h2 id="what-is">What Is Strands Unlimited?</h2>
      <p>
        <strong>Strands Unlimited</strong> is an endless, browser-based edition of the beloved 6×8 thematic word-search
        game popularized by NYT Games. Instead of stopping after a single daily puzzle, you can play{" "}
        <strong>Strands Unlimited</strong> back-to-back across {totalBoards} handcrafted boards spanning Food &amp;
        Drink ({categoryCounts["Food & Drink"] ?? 9}), Nature &amp; Space ({categoryCounts["Nature & Space"] ?? 9}),
        Culture &amp; Arts ({categoryCounts["Culture & Arts"] ?? 9}), and Everyday ({categoryCounts["Everyday"] ?? 9})
        themes.
      </p>
      <p>
        Unlike a classic newspaper word search that prints a word list in the margin,{" "}
        <strong>unlimited Strands</strong> gives you only one clever theme clue at the top of the grid. Every answer is
        hidden in winding paths across 48 letters, turning pattern spotting and vocabulary into a tactile deduction loop.
      </p>

      <h3>How Strands Unlimited Removes the Daily Reset</h3>
      <p>
        The official daily board resets once every 24 hours, which leaves puzzle fans waiting until midnight after a
        five-minute solve. On <strong>ConnectionsHint</strong>, finishing a grid unlocks an instant{" "}
        <strong>Next Unplayed Board</strong> button so one warm-up round can seamlessly turn into a full streak session.
      </p>
      <p>
        Every board you finish is recorded privately in your browser, meaning leaving <strong>Unplayed only</strong>{" "}
        checked keeps fresh themes rotating automatically without repeating puzzles you already cleared.
      </p>

      <h3>Why Every 6×8 Grid Uses All 48 Letters</h3>
      <p>
        A true <strong>Strands Unlimited NYT</strong>-style grid is never padded with random filler letters. Each of
        our {totalBoards} boards is mathematically verified so its 6 columns by 8 rows—all 48 cells—partition cleanly
        into 5 to 8 theme words plus one spanning <strong>Spangram</strong> with zero overlapping cells and zero crossed
        diagonals.
      </p>
      <p>
        That full-board guarantee is what makes late-game deduction so rewarding: once you lock four or five blue words,
        the leftover pockets physically reveal where the remaining answers must bend.
      </p>

      <h3>Who Strands Unlimited Is Built For (and When to Try Connections or Wordle)</h3>
      <p>
        Choose <strong>Strands Unlimited</strong> when you enjoy visual scanning, Boggle-style path tracing, and
        thematic discovery where there is no penalty for testing extra words. Because wrong guesses never cost you a
        life, a <strong>strand unlimited</strong> session feels relaxed yet mentally crisp.
      </p>
      <p>
        Craving four-mistake tension and sneaky purple wordplay instead? Jump into{" "}
        <Link href="/connections-unlimited">NYT Connections Unlimited</Link> for 1,268+ archived 4×4 boards. Prefer
        tight six-guess letter elimination? Open <Link href="/wordle-unlimited">Wordle Unlimited Free</Link> for endless
        4 to 11-letter rounds.
      </p>

      {/* Section 2 */}
      <h2 id="how-to-play">How to Play Strands Unlimited (Step-by-Step Rules)</h2>
      <p>
        Even if you have never tried an NYT-style <strong>Strands Unlimited</strong> board before, the core loop clicks
        on your very first word. Follow these four steps to clear any 6×8 puzzle cleanly.
      </p>

      <h3>Step 1: Read the Theme Clue at the Top</h3>
      <p>
        Start by studying the short phrase inside the <strong>Today&rsquo;s Theme</strong> banner above the grid—such as{" "}
        <em>&ldquo;Morning perk-me-up&rdquo;</em> or <em>&ldquo;Out of this world.&rdquo;</em> Sometimes the clue is
        literal, while other times it hides a playful idiom or double meaning that points toward the category.
      </p>

      <h3>Step 2: Drag or Tap Adjacent Letters in Eight Directions</h3>
      <p>
        Words in <strong>unlimited Strands</strong> must be at least <strong>4 letters long</strong> and can change
        direction after any letter—moving up, down, left, right, or diagonally across adjacent circles. You can either
        press and drag in one continuous sweep across the grid, or tap letters one by one and tap the last letter (or
        press <strong>Submit Word</strong>) to check your chain.
      </p>
      <p>
        Made a slip while dragging? Slide backward onto the previous letter (or click it) to step back cleanly without
        restarting the whole path.
      </p>

      <h3>Step 3: Lock Blue Theme Words and the Golden Spangram</h3>
      <p>
        Whenever your traced path matches one of the hidden answers, the board locks it permanently with a smooth
        connector ribbon:
      </p>
      <ul>
        <li>
          <strong>Ocean Blue Ribbon (Theme Word):</strong> A valid puzzle answer belonging to the day&rsquo;s category.
        </li>
        <li>
          <strong>Amber Gold Ribbon (Spangram):</strong> The master theme phrase stretching across two opposite borders
          of the 6×8 grid.
        </li>
        <li>
          <strong>Full Clear:</strong> Once every theme word and the golden Spangram are locked, all 48 cells glow in
          blue and gold and your board stats update automatically.
        </li>
      </ul>

      <h3>Step 4: Earn Hints Using Non-Theme Words</h3>
      <p>
        Stuck on an obscure clue? Any valid 4+ letter English word you trace on the board that is <em>not</em> part of
        the theme still helps you move forward by charging your built-in Hint Meter.
      </p>

      <h4>How the 3-Word Hint Meter Works</h4>
      <p>
        Each valid off-theme word fills one of the three amber segments in the <strong>Hint Meter</strong> panel beside
        the <strong>Strands Unlimited</strong> grid. After three extra words, one hint becomes ready—and you can bank
        multiple hints across a tough board if needed.
      </p>

      <h4>What Happens When You Press Hint Twice</h4>
      <p>
        Clicking <strong>Use Hint</strong> once encircles the exact letters of an unsolved theme word in crisp dashed
        blue rings, leaving the fun of ordering the path to you. Still puzzled by where it starts? Click the hint button
        a second time (<strong>Show Start Letter</strong>) to highlight the word&rsquo;s opening letter in solid blue at
        no extra charge.
      </p>

      {/* Section 3 */}
      <h2 id="spangram">Mastering the Golden Spangram in Unlimited Strands</h2>
      <p>
        Every seasoned <strong>Strands Unlimited NYT</strong> solver agrees on one shortcut: spotting the{" "}
        <strong>Spangram</strong> early is the fastest way to crack an entire 6×8 board without burning a single hint.
      </p>

      <LessonFigure
        file="/images/strands-unlimited-spangram.webp"
        alt="Top-down minimalist editorial diagram of a 6x8 ceramic disc grid split cleanly in two by an amber-gold Spangram path touching left and right edge markers, with light blue word clusters above and darker blue clusters below"
        caption="Because a Spangram connects two opposite edges without crossing other words, locking it splits the 48-letter board into two compact, independent zones."
      />

      <h3>What Makes a Spangram Different From Regular Theme Words</h3>
      <p>
        While regular blue theme words name specific examples inside a category (for instance, <code>ESPRESSO</code>,{" "}
        <code>LATTE</code>, and <code>MOCHA</code>), the golden Spangram names the overarching bucket itself (such as{" "}
        <code>COFFEESHOP</code> or <code>SOLARSYSTEM</code>).
      </p>
      <p>
        Structurally, the Spangram is the only word on a <strong>Strands Unlimited</strong> grid required to touch{" "}
        <strong>two opposite sides</strong> of the board—either column 1 to column 6 horizontally, or row 1 to row 8
        vertically.
      </p>

      <h3>Why Finding the Spangram Early Splits the Board in Half</h3>
      <p>
        Because theme words in <strong>unlimited Strands</strong> cannot jump across a locked ribbon, solving the
        Spangram acts like a glowing wall across the board. Suddenly, instead of hunting through 48 open letters, you
        only have to solve two compact halves of roughly 16 to 22 letters each.
      </p>

      <h4>Single-Word vs. Two-Word Spangrams</h4>
      <p>
        Many players overlook Spangrams because they expect a single dictionary word. In both official NYT Strands and{" "}
        <strong>Strands Unlimited</strong>, Spangrams frequently combine two familiar words without a space—like{" "}
        <code>MOVIENIGHT</code>, <code>OCEANLIFE</code>, <code>NATIONALPARK</code>, or <code>CAMPINGTRIP</code>.
      </p>

      <h4>Edge-Scanning Trick for Faster Spangram Solves</h4>
      <p>
        Before scanning the middle of the board, sweep your eyes strictly down the leftmost column and across the top
        row. Look for natural starting pairs of a category name (like <code>CO-</code>, <code>BA-</code>,{" "}
        <code>FL-</code>, or <code>ST-</code>) and trace inward to see whether a ribbon naturally bridges to the
        opposite border.
      </p>

      {/* Section 4 */}
      <h2 id="comparison">Strands Unlimited vs. Official NYT Strands</h2>
      <p>
        Wondering how ConnectionsHint&rsquo;s <strong>Strands Unlimited</strong> stacks up against the daily New York
        Times Games edition? Here is an honest feature-by-feature breakdown so you can choose the best mode for every
        session.
      </p>

      <LessonTable
        caption="Side-by-side comparison of ConnectionsHint Strands Unlimited vs. Official NYT Strands."
        headers={["Feature", "Strands Unlimited (ConnectionsHint)", "Official NYT Strands"]}
        rows={[
          ["Daily puzzle limit", "Unlimited play across 36 handcrafted boards", "1 official puzzle per day (midnight reset)"],
          ["Grid format", "Classic 6×8 (48 letters, zero leftover tiles)", "Classic 6×8 (48 letters, zero leftover tiles)"],
          ["Spangram rule", "Golden edge-to-edge Spangram every board", "Golden edge-to-edge Spangram every board"],
          ["Hint charging", "3 valid 4+ letter non-theme words = 1 Hint", "3 valid 4+ letter non-theme words = 1 Hint"],
          ["Input controls", "Smooth pointer drag + tap-to-chain + Submit", "Drag or tap-to-chain"],
          ["Category & unplayed filter", "4 theme categories + Unplayed only checkbox", "Single daily board (archive requires subscription)"],
          ["Cost & login", "100% free, zero account or paywall", "Daily free; past archive needs Games subscription"],
          ["Stats & emoji share", "Local Solved, Streak, No-Hint, Span 1st + 🔵🟡💡", "Account stats + daily emoji summary"],
        ]}
      />

      <h3>Which Mode Fits Your Daily Puzzle Routine?</h3>
      <p>
        Many puzzle solvers pair the daily NYT release with <strong>Strands Unlimited</strong> so they never run out of
        clean 6×8 boards during lunch breaks, commutes, or weekend marathons.
      </p>

      <div className={styles.verdictGrid}>
        <div className={styles.verdictCard}>
          <h4>Best for Endless Spangram Practice</h4>
          <p>
            Play <strong>Strands Unlimited</strong> on ConnectionsHint to drill edge-to-edge Spangram recognition across
            dozens of curated themes and track your personal <em>Span 1st</em> counter.
          </p>
        </div>
        <div className={styles.verdictCard}>
          <h4>Best for Boggle-Style Warm-Ups</h4>
          <p>
            Filter by Food &amp; Drink or Nature &amp; Space for brisk, stress-free <strong>unlimited Strands</strong>{" "}
            sessions where zero mistakes end the game.
          </p>
        </div>
        <div className={styles.verdictCard}>
          <h4>Best for Shared Daily NYT Rituals</h4>
          <p>
            Open official NYT Strands each morning when friends want to compare the exact same daily emoji grid, then
            return here for endless unplayed boards.
          </p>
        </div>
      </div>

      {/* Section 5 */}
      <h2 id="strategies">Five Proven Strategies to Solve Strands Unlimited Without Hints</h2>
      <p>
        Clearing a <strong>Strands Unlimited</strong> board with zero hints—and locking the Spangram first—becomes far
        more consistent once you apply a repeatable scanning routine.
      </p>

      <LessonFigure
        file="/images/strands-unlimited-hints-flow.webp"
        alt="Warm cream editorial diagram showing three smooth gray pebbles flowing via dotted lines into a glowing three-segment golden lightbulb ring that illuminates five dashed blue circles on a grid"
        caption="Every three non-theme words charge the Hint Meter, giving you a safety net whenever a theme clue feels cryptic."
      />

      <h3>1. Start With the &ldquo;Boggle Sweep&rdquo; When a Theme Feels Cryptic</h3>
      <p>
        If the top clue does not immediately spark obvious words, stop staring at the headline and treat the 6×8 board
        like a quick game of Boggle. Tracing three ordinary four-letter words clears mental fog, banks an instant hint
        charge, and often causes a genuine theme word to jump off the screen by accident.
      </p>

      <h3>2. Hunt Rare Letters and Common Suffixes (-ING, -TION, -ER)</h3>
      <p>
        High-value letters like <code>Q</code>, <code>X</code>, <code>Z</code>, <code>J</code>, <code>K</code>, and{" "}
        <code>V</code> can only combine with a tiny set of neighbors. Spot a <code>Q</code> next to a <code>U</code> or
        an <code>I-N-G</code> tail tucked in a corner, and you will frequently unravel an entire 7- or 8-letter theme
        word in reverse.
      </p>

      <h3>3. Trace Isolated Corners After Locking One Blue Word</h3>
      <p>
        Every time a blue ribbon locks onto your <strong>Strands Unlimited</strong> grid, immediately inspect the four
        corners of the board. Because corners only have three neighbors, trapped corner letters must either begin or
        end a neighboring word—eliminating half the guesswork at once.
      </p>

      <h3>4. Use Process of Elimination on the Final 10–14 Letters</h3>
      <p>
        When only two theme words remain in an <strong>unlimited Strands</strong> puzzle, count the remaining white
        circles carefully. Since every single cell must be used and valid words contain at least 4 letters, a 12-cell
        pocket can only split into sizes like 6+6, 7+5, or 8+4—never leaving a stranded 2- or 3-letter island behind.
      </p>

      <h3>5. Protect Zero-Hint Streaks by Testing Edge Paths First</h3>
      <p>
        Want to build a clean <strong>No-Hint</strong> record? Pause before tapping <strong>Use Hint</strong> and check
        whether an unclaimed pair of opposite edges still connects through open cells. Even tracing just four or five
        letters of the golden Spangram usually reveals the full category name instantly.
      </p>

      <LessonTable
        caption="Quick troubleshooting guide for common mid-board roadblocks in Strands Unlimited."
        headers={["Board Situation", "Fastest Way to Break Through"]}
        rows={[
          ["Cryptic pun theme clue", "Run a 20-second Boggle sweep for 3 extra words to charge 1 Hint and unlock the category."],
          ["Stuck with 1 corner letter isolated", "Work backward from that corner; it must connect directly into the adjacent unsolved word."],
          ["Found 3 blue words, still no Spangram", "Trace the narrowest open corridor running from left-to-right or top-to-bottom."],
          ["Repeated letters causing path confusion", "Remember final paths never cross diagonally—pick the route that leaves clean connected pockets."],
          ["Active hint rings still look scrambled", "Tap Show Start Letter (second hint press) to lock down the exact opening circle for free."],
        ]}
      />

      {/* Section 6 */}
      <h2 id="more-games">Explore More Free Unlimited NYT-Style Word Games</h2>
      <p>
        Love keeping your vocabulary sharp across multiple puzzle styles? ConnectionsHint brings the complete trio of
        endless daily-style word games together under one fast, ad-light roof:
      </p>
      <ul>
        <li>
          <Link href="/connections-unlimited">NYT Connections Unlimited</Link> — Play 1,268+ real archived 4×4
          Connections boards with unplayed filtering and optional relaxed lives.
        </li>
        <li>
          <Link href="/wordle-unlimited">Wordle Unlimited Free</Link> — Endless 4 to 11-letter Wordle boards featuring
          Hard Mode, high-contrast tiles, live guess charts, and custom friend links.
        </li>
        <li>
          <Link href="/connections-hint-today">Today&rsquo;s NYT Connections Hints</Link> — Spoiler-free progressive
          nudges for today&rsquo;s official Connections board whenever you want a gentle assist.
        </li>
        <li>
          <Link href="/connections-vs-wordle">Connections vs Wordle Guide</Link> — Compare daily puzzle formats, skill
          profiles, and morning warm-up routines side by side.
        </li>
      </ul>

      {/* Section 7 */}
      <h2 id="faq">Strands Unlimited FAQ</h2>
      <p>
        Direct answers to the most common questions about playing <strong>Strands Unlimited</strong>, Spangrams, hints,
        and 6×8 grid rules on ConnectionsHint.
      </p>
      {STRANDS_UNLIMITED_FAQ.map((item) => (
        <div key={item.question}>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </div>
      ))}
    </article>
  );
}
