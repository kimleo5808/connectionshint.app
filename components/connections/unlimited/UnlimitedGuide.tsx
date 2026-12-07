import Link from "next/link";
import { LessonContents, LessonFigure, LessonTable } from "../lessons/LessonPage";
import lesson from "../lessons/lessons.module.css";
import styles from "./unlimited.module.css";

export const UNLIMITED_FAQ = [
  {
    question: "Where can I play NYT Connections Unlimited for free without a subscription?",
    answer:
      "You can play NYT Connections Unlimited free right here on ConnectionsHint with zero login, no subscription, and no daily cap. Every board in our Connections Unlimited archive comes from real historical puzzles so you can solve back-to-back games immediately.",
  },
  {
    question: "How many puzzles are available in Connections Unlimited on ConnectionsHint?",
    answer:
      "ConnectionsHint includes over 1,260 playable text boards in Connections Unlimited, spanning Puzzle #1 from June 12, 2023 through the latest daily editions. You can filter by Easy, Medium, or Hard difficulty or jump directly to any numbered board.",
  },
  {
    question: "Can I keep playing after making 4 mistakes in Connections Unlimited?",
    answer:
      "Yes. Switch the top bar of Connections Unlimited from Standard (4 Lives) to Relaxed (∞ Lives) to keep guessing past four mistakes without losing the board or spoiling the remaining categories.",
  },
  {
    question: "How does Connections Unlimited avoid repeating puzzles I already solved?",
    answer:
      "Leave the Unplayed only checkbox enabled beside the Connections Unlimited board. ConnectionsHint stores solved puzzle numbers privately in your browser's localStorage and automatically deals only fresh, unplayed boards.",
  },
  {
    question: "What is the difference between Connections Unlimited and official NYT Connections?",
    answer:
      "Official NYT Connections releases one free puzzle per day and places its past archive behind a Games subscription. ConnectionsHint's Connections Unlimited is an independent web hub that lets you play past Connections boards endlessly for free, with optional unlimited lives and spoiler-free progressive hints.",
  },
  {
    question: "What is the difference between Connections Unlimited and Connections Practice on this site?",
    answer:
      "Use Connections Unlimited for rapid, full-screen endless runs with Unplayed-only tracking and a Relaxed unlimited-lives toggle. Use our Connections Practice page when you prefer a side-by-side layout with an always-open progressive hint panel.",
  },
  {
    question: "Do I need an account to save my Connections Unlimited progress?",
    answer:
      "No account is required. Connections Unlimited saves your played puzzle list locally in your browser so your progress stays private on your device. You can reset your played list in one click anytime.",
  },
  {
    question: "Are the puzzles in NYT Connections Unlimited real archive games or random word generators?",
    answer:
      "Every board in ConnectionsHint's NYT Connections Unlimited is a real archived 16-word puzzle crafted with genuine red herrings, double meanings, and wordplay—not a random dictionary generator.",
  },
];

interface UnlimitedGuideProps {
  totalBoards: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  firstDateLabel: string;
  latestDateLabel: string;
}

export default function UnlimitedGuide({
  totalBoards,
  easyCount,
  mediumCount,
  hardCount,
  firstDateLabel,
  latestDateLabel,
}: UnlimitedGuideProps) {
  const totalFormatted = totalBoards.toLocaleString("en-US");

  return (
    <article className={lesson.article} aria-label="NYT Connections Unlimited guide, modes, and FAQ">
      {/* GEO Quick-Answer Box */}
      <div className={styles.tldrBox}>
        <strong>Quick Summary · ConnectionsHint Connections Unlimited</strong>
        <p>
          <strong>Connections Unlimited</strong> on <strong>ConnectionsHint</strong> lets you play{" "}
          <strong>{totalFormatted} real archived NYT Connections puzzles</strong> ({firstDateLabel} – {latestDateLabel})
          free in your browser with zero daily limit and no login. Switch between{" "}
          <strong>Standard (4 Lives)</strong> and <strong>Relaxed (∞ Lives)</strong>, enable{" "}
          <strong>Unplayed only</strong> to skip boards you have already solved, and open spoiler-free hints only when
          you want a nudge.
        </p>
      </div>

      <LessonContents
        links={[
          ["what-is", "What is NYT Connections Unlimited?"],
          ["how-to-play", "How to play Connections Unlimited"],
          ["modes", "Standard vs Relaxed lives & unplayed filter"],
          ["comparison", "Connections Unlimited vs official NYT"],
          ["difficulty", "Four color tiers across the archive"],
          ["strategies", "Strategies to build longer streaks"],
          ["faq", "NYT Connections Unlimited FAQ"],
        ]}
        illustration={
          <LessonFigure
            file="/images/connections-unlimited-hero-board.webp"
            alt="Overhead editorial illustration of a 4x4 ceramic tile grid beneath yellow, green, blue, and purple bars next to a brass infinity emblem"
            caption={`Play Connections Unlimited across ${totalFormatted} real 16-word boards with four color-coded categories and zero daily lockout.`}
          />
        }
      />

      {/* Section 1 */}
      <h2 id="what-is">What Is NYT Connections Unlimited?</h2>
      <p>
        <strong>NYT Connections Unlimited</strong> is an endless web edition of the 16-word grouping game that removes
        the 24-hour wait between daily puzzles. On ConnectionsHint, you can play Connections Unlimited back-to-back
        across {totalFormatted} real archived boards without creating an account or hitting a paywall.
      </p>
      <p>
        Each board challenges you to divide 16 words into four hidden categories of four. Unlike basic clones that
        assemble random dictionary lists, every grid in Connections Unlimited preserves the layered overlaps, cultural
        references, and purple wordplay that make the classic game addictive.
      </p>

      <h3>How Connections Unlimited Differs From the Daily Puzzle</h3>
      <p>
        The standard daily game gives every solver a single board at midnight and locks the screen once four mistakes
        occur. When you play Connections Unlimited on ConnectionsHint, finishing one grid unlocks an instant{" "}
        <strong>Next Unplayed Board</strong> button so a five-minute break can turn into a five-board session.
      </p>
      <p>
        You also stay in control of the pace. Filter the pool by Easy, Medium, or Hard difficulty, jump straight to a
        specific puzzle number from #1 onward, or toggle Relaxed Lives whenever you want to finish a tricky grid on your
        own instead of being forced into an early reveal.
      </p>

      <h3>Real Archive Boards vs. Random Word Generators</h3>
      <p>
        Many unlimited connections websites rely on automated word lists where categories feel repetitive or vague.
        ConnectionsHint powers Connections Unlimited exclusively with {totalFormatted} verified historical boards dating
        back to {firstDateLabel}.
      </p>
      <p>
        That archive depth guarantees authentic puzzle craft on every deal: clean synonym rows for Yellow, domain sets
        for Green, crisp trivia for Blue, and fill-in-the-blank or homophone twists for Purple.
      </p>

      <h4>Who Connections Unlimited Is Best For (and Better Alternatives)</h4>
      <p>
        Connections Unlimited is ideal if you already finished today&apos;s puzzle and want more boards, if you want to
        catch up on past games without a subscription, or if you want endless reps to sharpen your daily win rate.
      </p>
      <p>
        It is not the best fit if you only want clues for today&apos;s edition—visit{" "}
        <Link href="/connections-hint-today">today&apos;s Connections hints</Link> instead. If you want to design custom
        puzzles for friends, open our <Link href="/connections-maker">Connections puzzle maker</Link>, and for younger
        readers try our ad-free <a href="/connections-for-kids">Connections for Kids</a> boards.
      </p>

      {/* Section 2 */}
      <h2 id="how-to-play">How to Play Connections Unlimited (Step-by-Step)</h2>
      <p>
        Learning how to play Connections Unlimited takes less than thirty seconds, and the rules mirror classic
        four-by-four word grouping. Follow these four steps above to clear your first board cleanly.
      </p>

      <h3>Step 1 — Choose Your Difficulty Pool and Mistake Mode</h3>
      <p>
        Before tapping a word, pick <strong>All</strong>, <strong>Easy</strong>, <strong>Medium</strong>, or{" "}
        <strong>Hard</strong> in the right-hand panel of Connections Unlimited. Then choose{" "}
        <strong>Standard (4 Lives)</strong> for authentic tension or <strong>Relaxed (∞ Lives)</strong> for stress-free
        solving.
      </p>

      <h3>Step 2 — Scan All 16 Words Before Selecting Four</h3>
      <p>
        Read every tile from top left to bottom right before clicking. Spotting a five-word cluster early—such as five
        possible birds or five kitchen tools—saves you from guessing blindly on your opening turn.
      </p>

      <h3>Step 3 — Submit Your Quartet and Decode Feedback</h3>
      <p>
        Select four tiles that share one exact connection and press <strong>Submit</strong>. A solved category locks in
        above the board in Yellow, Green, Blue, or Purple; a <strong>One away...</strong> banner confirms that three of
        your four words belong together.
      </p>

      <h4>Using Shuffle, Deselect All, and Spoiler-Free Hints</h4>
      <p>
        Tap <strong>Shuffle</strong> anytime to break visual tunnel vision caused by neighboring tiles, or press{" "}
        <strong>Deselect All</strong> to clear your selection at zero cost. If a final eight-word split stalls your
        session, expand the collapsed <strong>Spoiler-Free Hints</strong> drawer to reveal a single starter word before
        ever exposing a full category.
      </p>

      {/* Section 3 */}
      <h2 id="modes">Game Modes Built Into Connections Unlimited</h2>
      <div className={lesson.spread}>
        <div>
          <h3>Standard 4-Mistake Mode vs. Relaxed Unlimited-Lives Mode</h3>
          <p>
            One of the biggest frustrations players share on puzzle forums is losing a board on mistake four right when
            the final theme clicks. Connections Unlimited on ConnectionsHint solves that with a live one-click toggle
            above every grid.
          </p>
          <p>
            Keep <strong>Standard (4 Lives)</strong> active when you want to test real daily-game discipline and build a
            clean session streak. Flip to <strong>Relaxed (∞ Lives)</strong> when tackling tough Hard boards so you can
            test hypotheses, learn from mistakes, and finish all four groups without forced spoilers.
          </p>
        </div>
        <LessonFigure
          file="/images/connections-unlimited-modes.webp"
          alt="Side-by-side editorial illustration comparing Standard 4-life mode with a stopwatch on the left and Relaxed infinite-lives mode with pastel tiles on the right"
          caption="Switch freely between Standard (4 Lives) for classic streak tension and Relaxed (∞ Lives) for frustration-free finishing in Connections Unlimited."
        />
      </div>

      <h3>Unplayed-Only Deduplication and Puzzle # Jump</h3>
      <p>
        Random unlimited connections sites often repeat boards within a single afternoon. Whenever{" "}
        <strong>Unplayed only</strong> is checked on ConnectionsHint, every completed puzzle ID is recorded locally in
        your browser so <strong>Deal Next Unplayed Board</strong> always serves a brand-new grid.
      </p>
      <p>
        Want to race a friend on the exact same board or replay a famous archive edition? Enter any number from{" "}
        <strong>#1</strong> to the latest puzzle in the <strong>Jump to Puzzle #</strong> box—or share the URL with{" "}
        <code>?puzzle=500</code> so both players load the identical 16 words.
      </p>

      <h4>Local Session Streaks With Zero Sign-Up</h4>
      <p>
        Your live <strong>Streak</strong>, <strong>Session Wins</strong>, and <strong>Solved / {totalFormatted}</strong>{" "}
        counter update automatically after every round without requiring an email address or account. For a full
        day-by-day calendar record of your official daily solves, pair this page with our{" "}
        <Link href="/connections-streak">NYT Connections streak tracker</Link>.
      </p>

      {/* Section 4 */}
      <h2 id="comparison">Connections Unlimited vs. Official NYT Connections</h2>
      <p>
        Choosing between ConnectionsHint&apos;s Connections Unlimited, the official daily NYT edition, and our guided
        practice workspace depends on how you want to play today. The table below summarizes the exact differences.
      </p>

      <LessonTable
        caption="ConnectionsHint Connections Unlimited vs. Official NYT Connections vs. Connections Practice"
        headers={["Feature", "ConnectionsHint Unlimited", "Official NYT Connections"]}
        rows={[
          ["Puzzles available", `${totalFormatted} real archive boards (${firstDateLabel}–present)`, "1 free daily board (archive requires subscription)"],
          ["Cost & login", "100% free, no account required", "Daily free; full archive paywalled"],
          ["Mistake modes", "Standard (4 lives) OR Relaxed (∞ lives)", "Standard 4 mistakes only"],
          ["Unplayed filter", "Automatic localStorage deduplication", "Account-synced archive list"],
          ["Difficulty filtering", `All, Easy (${easyCount}), Medium (${mediumCount}), Hard (${hardCount})`, "None (chronological daily order)"],
          ["Spoiler-free hints", "Collapsed 2-step hint drawer per board", "No built-in progressive hints"],
        ]}
      />

      <h3>Verdict by Player Type</h3>
      <div className={styles.verdictGrid}>
        <div className={styles.verdictCard}>
          <h4>Best for Endless Sessions</h4>
          <p>
            Pick <strong>Connections Unlimited</strong> when you want rapid back-to-back boards, automatic unplayed
            filtering, and the option to keep solving past four errors.
          </p>
        </div>
        <div className={styles.verdictCard}>
          <h4>Best for Guided Learning</h4>
          <p>
            Pick <Link href="/connections-practice">Connections Practice</Link> when you prefer an always-visible
            progressive hint column beside the board to study category patterns.
          </p>
        </div>
        <div className={styles.verdictCard}>
          <h4>Best for Daily Competition</h4>
          <p>
            Play the official daily NYT release each morning for Connections Bot ratings, then return to ConnectionsHint
            for unlimited connections warm-ups and archive catch-up.
          </p>
        </div>
      </div>

      {/* Section 5 */}
      <h2 id="difficulty">Four Color Difficulty Tiers in Connections Unlimited</h2>
      <p>
        Every grid in NYT Connections Unlimited organizes its four hidden categories along the classic four-color ladder,
        moving from direct definitions at the top to linguistic wordplay at the bottom.
      </p>

      <LessonTable
        caption={`How the ${totalFormatted} boards in Connections Unlimited break down by category tier`}
        headers={["Color tier", "Typical pattern", "Best solving approach"]}
        rows={[
          ["Yellow (Straightforward)", "Exact synonyms, concrete nouns, everyday objects", "Verify all four share the same part of speech and clear early."],
          ["Green (Moderate)", "Tighter domain terms, shared actions, common idioms", "Check whether a fifth word overlaps with Blue before submitting."],
          ["Blue (Tricky)", "Pop culture, geography, brand names, lateral links", "Watch for proper nouns disguised in all-caps tiles (e.g., NICE, FORD)."],
          ["Purple (Wordplay)", "Fill-in-the-blank phrases, hidden words, homophones, anagrams", "Ignore literal meanings; read tiles aloud or test shared prefixes/suffixes."],
        ]}
      />

      <h3>Yellow and Green: Locking In Clean Openers</h3>
      <p>
        Clearing Yellow and Green cleanly cuts a 16-word grid in half, leaving only eight tiles to separate. Avoid loose
        vibes—always confirm your four words answer the exact same narrow definition before pressing Submit.
      </p>

      <h3>Blue and Purple: Where Unlimited Play Builds Real Edge</h3>
      <p>
        Most daily losses happen on Blue trivia overlaps or Purple wordplay. Playing NYT Connections Unlimited across
        dozens of Medium ({mediumCount} boards) and Hard ({hardCount} boards) archives trains your eye to spot compound
        patterns almost automatically.
      </p>

      <h4>Archive Difficulty Pools Inside Connections Unlimited</h4>
      <p>
        ConnectionsHint automatically scores every historical board into Easy ({easyCount} boards), Medium ({mediumCount}{" "}
        boards), and Hard ({hardCount} boards) pools based on wordplay density and trap overlap. For a deeper look at
        how ratings work, read our <Link href="/connections-difficulty">NYT Connections difficulty guide</Link>.
      </p>

      {/* Section 6 */}
      <h2 id="strategies">Proven Strategies to Build Longer Streaks in Connections Unlimited</h2>
      <div className={lesson.spread}>
        <LessonFigure
          file="/images/connections-unlimited-trap-overlap.webp"
          alt="Editorial illustration showing one highlighted ceramic tile branching via dashed paths toward a yellow nature cluster and a purple wordplay cluster"
          caption="When five tiles fit one theme, test which crossover tile completes a second group before spending a guess in Connections Unlimited."
        />
        <div>
          <h3>Neutralize Five-Word Overlap Traps (Red Herrings)</h3>
          <p>
            Editors routinely plant five valid candidates for a single category—such as five fruits where APPLE actually
            belongs to tech brands or pie fillings. Whenever you spot five matches in Connections Unlimited, stop and
            build a second category first.
          </p>
          <p>
            Once you prove which single crossover word has an irreplaceable home elsewhere, both rows lock into place
            without risking a single mistake. Need extra workspace for tricky overlaps? Sketch draft rows in our{" "}
            <Link href="/connections-scratchpad">Connections scratchpad</Link>.
          </p>
        </div>
      </div>

      <h3>Read Purple Candidates Aloud for Hidden Wordplay</h3>
      <p>
        Silent reading hides homophones, silent letters, and rhyming phrases. When four leftover tiles in NYT
        Connections Unlimited look completely unrelated, say each word aloud and test putting a short everyday word
        before or after all four.
      </p>
      <p>
        To drill wordplay specifically—hidden endings, shared phrases, anagrams, and sound-alikes—try our dedicated{" "}
        <Link href="/connections-practice/purple-groups">NYT Connections purple groups</Link> trainer between unlimited
        runs.
      </p>

      <h3>Solve the Final Eight Tiles Simultaneously</h3>
      <p>
        With only two groups left on a Connections Unlimited board, never evaluate four tiles in isolation. Whenever
        your chosen four trigger a <Link href="/guides/connections-one-away">One Away</Link> alert, the four unselected
        tiles are mathematically one away too—often exposing the exact swap in seconds.
      </p>

      <h4>When to Switch From Unlimited Play to Focused Drills</h4>
      <p>
        Playing Connections Unlimited builds overall endurance and pattern instinct. Pair it once or twice a week with{" "}
        <Link href="/connections-reverse-rainbow">Connections Reverse Rainbow</Link> to practice predicting difficulty
        order, or try <Link href="/timed-connections">Timed Connections</Link> to measure per-group solving speed.
      </p>

      {/* Section 7: FAQ */}
      <h2 id="faq">NYT Connections Unlimited FAQ</h2>
      {UNLIMITED_FAQ.map(({ question, answer }) => (
        <div key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </div>
      ))}
    </article>
  );
}
