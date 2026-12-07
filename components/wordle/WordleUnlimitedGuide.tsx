import Link from "next/link";
import { LessonContents, LessonFigure, LessonTable } from "../connections/lessons/LessonPage";
import lesson from "../connections/lessons/lessons.module.css";
import styles from "./wordle-unlimited.module.css";

export const WORDLE_UNLIMITED_FAQ = [
  {
    question: "Where can I play Wordle Unlimited free without a subscription or sign-up?",
    answer:
      "You can play Wordle Unlimited free right here on ConnectionsHint with zero login, no paywall, and no 24-hour lockout. Open the page, type your first guess, and press New Word as many times as you want on desktop or mobile.",
  },
  {
    question: "What is the Wordle Unlimited answer today?",
    answer:
      "Unlike official daily NYT Wordle, Wordle Unlimited does not share a single global answer for today. Each round on ConnectionsHint deals a fresh randomized target word privately in your browser so you can solve back-to-back puzzles without running into spoilers.",
  },
  {
    question: "Can I play Wordle Unlimited with 4, 6, 7, or up to 11 letters?",
    answer:
      "Yes. Use the length selector at the top of the Wordle Unlimited board to switch between 4, 5, 6, 7, 8, 9, 10, and 11-letter words instantly without leaving the page or resetting your stats.",
  },
  {
    question: "How does Hard Mode work in Wordle Unlimited?",
    answer:
      "When Hard Mode is switched on in Wordle Unlimited, every revealed clue must be reused in later guesses. Green letters must stay in the exact same column, and yellow letters must appear somewhere in your next attempt.",
  },
  {
    question: "How do duplicate letters work in Wordle Unlimited?",
    answer:
      "Wordle Unlimited scores exact green matches first and then awards yellow tiles only for remaining copies of that letter in the target word. If your guess repeats a letter more times than it appears in the answer, the extra tile turns gray.",
  },
  {
    question: "Can I create a custom Wordle Unlimited puzzle for a friend?",
    answer:
      "Yes. Open the Create Friend Challenge Link drawer beside the board, type any 4 to 11-letter secret word, and copy the encoded URL. When your friend opens that link, the board loads your hidden word directly without exposing the answer.",
  },
  {
    question: "Does Wordle Unlimited support colorblind or high-contrast tiles?",
    answer:
      "Yes. Toggle High Contrast in the top bar of the Wordle Unlimited game to replace standard green and yellow squares with bright orange (exact spot) and sky blue (wrong spot), matching the accessibility palette used by NYT Games.",
  },
  {
    question: "Does Wordle Unlimited work unblocked in mobile and desktop browsers?",
    answer:
      "Yes. ConnectionsHint runs Wordle Unlimited entirely inside your browser using lightweight web code with no downloads, no account wall, and no tracking cookies, making it fast on phones, tablets, Chromebooks, and laptops.",
  },
];

interface WordleUnlimitedGuideProps {
  totalWords: number;
  countsByLength: Record<number, number>;
}

export default function WordleUnlimitedGuide({
  totalWords,
  countsByLength,
}: WordleUnlimitedGuideProps) {
  const totalFormatted = totalWords.toLocaleString("en-US");
  const fiveCount = (countsByLength[5] ?? 550).toLocaleString("en-US");

  return (
    <article className={lesson.article} aria-label="Wordle Unlimited Free rules, modes, strategy, and FAQ">
      {/* GEO Quick-Answer Box */}
      <div className={styles.tldrBox}>
        <strong>Quick Summary · ConnectionsHint Wordle Unlimited Free</strong>
        <p>
          <strong>Wordle Unlimited</strong> on <strong>ConnectionsHint</strong> lets you{" "}
          <strong>play Wordle Unlimited free</strong> across <strong>{totalFormatted} curated English words</strong>{" "}
          spanning <strong>4 to 11 letters</strong> with zero daily limit, no account, and instant resets. Toggle{" "}
          <strong>Hard Mode</strong> or <strong>High-Contrast Mode</strong>, track private{" "}
          <strong>1–6 guess stats</strong> in your browser, or generate a <strong>custom friend challenge link</strong>{" "}
          for any word in seconds.
        </p>
      </div>

      <LessonContents
        links={[
          ["what-is", "What is Wordle Unlimited free?"],
          ["how-to-play", "How to play Wordle Unlimited"],
          ["modes", "Hard Mode, High-Contrast & friend links"],
          ["comparison", "Wordle Unlimited vs official NYT Wordle"],
          ["strategy", "Best starting words & letter strategy"],
          ["archives", "4 to 11-letter Wordle Unlimited pools"],
          ["faq", "Wordle Unlimited Free FAQ"],
        ]}
        illustration={
          <LessonFigure
            file="/images/wordle-unlimited-hero-grid.webp"
            alt="Overhead editorial illustration of a 5x6 ceramic Wordle tile grid converging on five green winning tiles beside a brushed brass infinity symbol"
            caption={`Play Wordle Unlimited free across ${totalFormatted} curated words from 4 to 11 letters, with six guesses per round and instant restarts.`}
          />
        }
      />

      {/* Section 1 */}
      <h2 id="what-is">What Is Wordle Unlimited Free?</h2>
      <p>
        <strong>Wordle Unlimited</strong> is an endless, browser-based word-guessing game that removes the strict
        one-puzzle-per-day countdown of the classic daily format. Instead of waiting until midnight after a two-minute
        solve, you can <strong>play Wordle Unlimited free</strong> back-to-back for as many rounds as you like.
      </p>
      <p>
        Every round gives you six attempts to uncover a hidden English word using color-coded letter feedback. On{" "}
        <strong>ConnectionsHint</strong>, our <strong>Wordle Unlimited free</strong> board starts in classic 5-letter
        mode with {fiveCount} curated answers and lets you scale up or down from 4 to 11 letters in a single click.
      </p>

      <h3>Why Players Switch From One Daily Puzzle to Unlimited Wordle</h3>
      <p>
        A single daily puzzle is great for morning coffee, yet it ends before your brain finishes warming up.{" "}
        <strong>Unlimited Wordle</strong> turns the same crisp deduction loop into a repeatable vocabulary workout, a
        five-minute study break, or a streak-building challenge you can run at your own pace.
      </p>
      <p>
        Repeated rounds also make it much easier to test new opening words, practice Hard Mode discipline, and spot
        tricky consonant clusters without risking your official daily streak.
      </p>

      <h3>How ConnectionsHint Designs a Cleaner Wordle Unlimited Board</h3>
      <p>
        Many clone sites crowd the screen with pop-ups, broken dictionaries that reject common openers, or sluggish
        reloads between rounds. We built this <strong>Wordle Unlimited</strong> board so the entire 6-row grid, on-screen
        QWERTY keyboard, mode switches, and live guess chart fit cleanly in one viewport.
      </p>
      <p>
        Every secret target word comes from a vetted English list so you never lose a streak to obscure abbreviations,
        while guess validation accepts real English words—including popular starters like <code>CRANE</code>,{" "}
        <code>SLATE</code>, <code>TRACE</code>, and <code>ADIEU</code>—without annoying false rejections.
      </p>

      <h3>Who Gets the Most Out of Wordle Unlimited (and When to Try Connections)</h3>
      <p>
        Choose <strong>Wordle Unlimited free</strong> when you want fast, 2-to-4-minute deduction rounds driven by
        spelling, letter frequency, and clean elimination. It fits commuters, English learners, classroom warm-ups, and
        competitive streak hunters alike.
      </p>
      <p>
        Prefer lateral thinking, double meanings, and 16-word category traps instead of spelling? Switch over to{" "}
        <Link href="/connections-unlimited">NYT Connections Unlimited</Link> for endless 4x4 boards, or read our full{" "}
        <Link href="/connections-vs-wordle">Connections vs Wordle comparison</Link> to see how both daily games train
        different sides of your brain.
      </p>

      {/* Section 2 */}
      <h2 id="how-to-play">How to Play Wordle Unlimited (Step-by-Step Rules)</h2>
      <p>
        Learning how to <strong>play Wordle Unlimited</strong> takes less than thirty seconds. Every round follows the
        same three-step feedback loop whether you pick a quick 4-letter sprint or an 11-letter endurance grid.
      </p>

      <h3>Step 1: Choose Your Word Length (4 to 11 Letters)</h3>
      <p>
        By default, the board opens on classic <strong>5-letter Wordle Unlimited</strong>. Click any number button (
        <code>4</code> through <code>11</code>) in the top bar to switch grids immediately—the tile columns resize
        automatically so longer words remain crisp and readable on both desktop and mobile screens.
      </p>

      <h3>Step 2: Read Green, Yellow, and Gray Tile Feedback</h3>
      <p>
        Type a valid word of the selected length and press <strong>Enter</strong>. Each tile flips into one of three
        states, and your on-screen keyboard updates automatically to keep eliminated letters out of your way:
      </p>
      <ul>
        <li>
          <strong>Green tile (Correct):</strong> The letter is in the secret word and sits in the exact right column.
        </li>
        <li>
          <strong>Yellow tile (Present):</strong> The letter appears in the secret word, but belongs in a different spot.
        </li>
        <li>
          <strong>Gray tile (Absent):</strong> The letter does not appear in the target word (or all copies of it are
          already accounted for elsewhere in your guess).
        </li>
      </ul>

      <h3>Step 3: Master the Duplicate-Letter Rule</h3>
      <p>
        Repeated letters cause more surprise losses in <strong>unlimited Wordle</strong> than rare consonants like{" "}
        <code>Q</code> or <code>Z</code>. Our engine follows the exact two-pass scoring logic used by official NYT
        Wordle so your practice transfers directly to daily play.
      </p>

      <h4>Duplicate-Letter Example in Action</h4>
      <p>
        Suppose the hidden answer is <code>ROBOT</code> (two <code>O</code>s) and you guess <code>BLOOM</code>. The
        first <code>O</code> (slot 3) lands in an incorrect position and turns <strong>yellow</strong>, while the second{" "}
        <code>O</code> (slot 4) matches slot 4 of <code>ROBOT</code> and turns <strong>green</strong>.
      </p>
      <p>
        Now suppose the hidden answer is <code>CRANE</code> (one <code>E</code>) and you guess <code>GEESE</code>. The
        final <code>E</code> locks in <strong>green</strong>, while both earlier <code>E</code>s turn{" "}
        <strong>gray</strong>—proving immediately that the answer contains only a single <code>E</code>.
      </p>

      <h3>Keyboard Controls, Touch Input, and Instant New Word</h3>
      <p>
        On laptops and desktops, simply start typing on your physical keyboard—use letters <code>A–Z</code>,{" "}
        <code>Backspace</code> to erase, and <code>Enter</code> to submit. On phones and tablets, tap the color-synced
        on-screen QWERTY pad below the grid.
      </p>
      <p>
        The moment you solve a round—or use all six guesses—press <strong>New Word</strong> to launch the next{" "}
        <strong>Wordle Unlimited</strong> puzzle immediately. Our deck tracks recently played words in memory so the
        same answer will not repeat back-to-back.
      </p>

      {/* Section 3 */}
      <h2 id="modes">Modes &amp; Tools Inside Wordle Unlimited</h2>
      <p>
        Great <strong>Wordle Unlimited free</strong> play is not just about removing the daily timer; it is about giving
        solvers the exact controls they rely on for serious practice and friendly competition.
      </p>

      <LessonFigure
        file="/images/wordle-unlimited-modes.webp"
        alt="Split editorial illustration comparing a locked brass shield over classic Wordle tiles for Hard Mode against an orange and blue high-contrast row with a link icon and word-length slider"
        caption="Switch between Hard Mode, High-Contrast orange/blue tiles, 4 to 11-letter grids, and encoded friend challenge links without leaving the board."
      />

      <h3>Normal Mode vs. Hard Mode</h3>
      <p>
        In <strong>Normal Mode</strong>, you can enter any valid word on any turn—even a pure &ldquo;burner&rdquo; guess
        that ignores your green letters just to test five brand-new consonants at once. That flexibility is ideal for
        beginners and for escaping rhyming traps.
      </p>

      <h4>How Hard Mode Enforces Positional and Yellow Clues</h4>
      <p>
        Switch on <strong>Hard Mode</strong> in the toolbar to lock in stricter tournament rules. Every subsequent guess
        must keep every revealed <strong>green letter</strong> in its exact slot and reuse every{" "}
        <strong>yellow letter</strong> somewhere in the word. If you forget a clue, the status banner tells you which
        letter or column is missing before consuming a guess.
      </p>

      <h3>High-Contrast Colorblind Palette (Orange &amp; Blue)</h3>
      <p>
        Standard green and yellow tiles can blend together for solvers with red-green color vision deficiency or in
        glare-heavy sunlight. Click <strong>High Contrast</strong> to switch both the grid and keyboard to vibrant{" "}
        <strong>orange</strong> (correct spot) and <strong>sky blue</strong> (wrong spot), keeping every row
        unmistakable at a glance.
      </p>

      <h3>Create a Custom Friend Challenge Link</h3>
      <p>
        Want to stump a friend or classmate with a specific word? Open the <strong>Create Friend Challenge Link</strong>{" "}
        panel on the right side of the <strong>Wordle Unlimited</strong> stage, enter any 4 to 11-letter word, and press{" "}
        <strong>Make Link</strong>.
      </p>
      <p>
        ConnectionsHint encodes your secret word into a clean shareable URL parameter so the answer stays hidden in chat
        previews. When your friend clicks the link, the board loads in Challenge Mode at the exact length of your word.
      </p>

      <h3>Private Local Stats, Streaks, and 1–6 Guess Distribution</h3>
      <p>
        Every completed round updates your <strong>Played</strong>, <strong>Win %</strong>, <strong>Streak</strong>, and{" "}
        <strong>Best</strong> streak counters alongside a live 1-to-6 guess bar chart. All statistics stay strictly in
        your browser&rsquo;s <code>localStorage</code>—never uploaded to a server—and can be shared after each round
        with one-click <strong>Copy Emoji Grid</strong>.
      </p>

      {/* Section 4 */}
      <h2 id="comparison">Wordle Unlimited vs. Official NYT Wordle</h2>
      <p>
        How does playing <strong>Wordle Unlimited free</strong> on ConnectionsHint compare against the official New York
        Times daily edition? The side-by-side matrix below summarizes the key differences so you know when to use each.
      </p>

      <LessonTable
        caption="Comparison of ConnectionsHint Wordle Unlimited Free vs. Official NYT Wordle."
        headers={["Feature", "Wordle Unlimited (ConnectionsHint)", "Official NYT Wordle"]}
        rows={[
          ["Daily puzzle limit", "Unlimited rounds back-to-back", "1 official puzzle per day (midnight reset)"],
          ["Word lengths", "4 to 11 letters on one board", "5 letters only"],
          ["Cost & sign-up", "100% free, zero account required", "Daily free; full archive needs Games subscription"],
          ["Hard Mode", "Built-in real-time clue enforcement", "Built-in toggle"],
          ["High-Contrast tiles", "One-click orange & sky-blue toggle", "Available inside settings menu"],
          ["Custom friend puzzles", "Built-in 4–11 letter challenge link maker", "Not supported"],
          ["Duplicate-letter scoring", "Exact two-pass green-then-yellow logic", "Exact two-pass green-then-yellow logic"],
          ["Stats & emoji sharing", "Local 1–6 distribution + Copy Emoji Grid", "Account-synced stats + WordleBot (paid)"],
        ]}
      />

      <h3>Which Version Fits Your Routine?</h3>
      <p>
        Most puzzle fans keep both bookmarked: the official game for the shared daily watercooler conversation, and{" "}
        <strong>Wordle Unlimited</strong> whenever one quick round is not enough.
      </p>

      <div className={styles.verdictGrid}>
        <div className={styles.verdictCard}>
          <h4>Best for Endless Practice &amp; Speedruns</h4>
          <p>
            Pick <strong>Wordle Unlimited free</strong> on ConnectionsHint to run ten 5-letter boards in a row, drill
            Hard Mode streaks, and sharpen your opening-word instincts with zero wait.
          </p>
        </div>
        <div className={styles.verdictCard}>
          <h4>Best for 6 to 11-Letter Challenges</h4>
          <p>
            Outgrew five letters? Step straight up to 6, 7, 8, or 11-letter <strong>unlimited Wordle</strong> boards
            without switching apps or losing your keyboard rhythm.
          </p>
        </div>
        <div className={styles.verdictCard}>
          <h4>Best for Shared Daily Community Rituals</h4>
          <p>
            Play official NYT Wordle each morning when everyone in your group chat wants the exact same daily answer,
            then come back here for custom friend links and extra rounds.
          </p>
        </div>
      </div>

      {/* Section 5 */}
      <h2 id="strategy">Best Starting Words &amp; Letter-Frequency Strategy</h2>
      <p>
        Consistent 3-guess and 4-guess wins in <strong>Wordle Unlimited</strong> come down to information gain—narrowing
        hundreds of possible target words into a handful on your very first two rows.
      </p>

      <LessonFigure
        file="/images/wordle-unlimited-strategy-vowels.webp"
        alt="Minimal editorial diagram showing gray and cream candidate letter tiles pouring through an amber-to-green funnel into five solved green tiles"
        caption="Strong opening words filter out high-frequency consonants and vowels in two rows so your third guess targets the exact answer."
      />

      <h3>Top Six Opening Words Compared</h3>
      <p>
        Different solvers prefer either balanced consonant-vowel openers or heavy vowel probes. The table below compares
        six classic 5-letter <strong>Wordle Unlimited</strong> starting words based on letter coverage and positional
        strength.
      </p>

      <LessonTable
        caption="Top six opening words for 5-letter Wordle Unlimited compared by vowel and consonant coverage."
        headers={["Starter Word", "Vowels Tested", "Core Consonants", "Best Playstyle"]}
        rows={[
          ["SLATE", "A, E", "S, L, T", "Top all-around positional opener for Normal & Hard Mode"],
          ["CRANE", "A, E", "C, R, N", "Balanced consonant placement with strong suffix clues"],
          ["TRACE", "A, E", "T, R, C", "High green-hit rate on common -CE and TR- patterns"],
          ["STARE", "A, E", "S, T, R", "Fastest way to expose common -ARE and ST- stems"],
          ["ADIEU", "A, I, E, U", "D", "Vowel-first sweep; pair with STORY or NYMPH on guess two"],
          ["AUDIO", "A, U, I, O", "D", "Locks down four vowels early; follow with STERN or CLAMP"],
        ]}
      />

      <h3>Three Practical Rules for Winning in 3–4 Guesses</h3>
      <p>
        Once your opener reveals its first colors, follow these three habits to protect long{" "}
        <strong>unlimited Wordle</strong> win streaks across every length.
      </p>

      <h4>1. Probe Unseen Consonants on Guess Two</h4>
      <p>
        If your first guess comes back mostly gray or yields only one vowel, resist the urge to guess a narrow word
        immediately. Use row two to test five fresh high-frequency letters (for example, pairing <code>SLATE</code> with{" "}
        <code>CORNY</code> or <code>ROUND</code>) so ten of the most common English letters are mapped by turn two.
      </p>

      <h4>2. Dodge the &ldquo;_ATCH / _IGHT&rdquo; Rhyming Trap</h4>
      <p>
        Locking four green letters early—like <code>_IGHT</code> (<code>LIGHT</code>, <code>MIGHT</code>,{" "}
        <code>NIGHT</code>, <code>RIGHT</code>, <code>SIGHT</code>, <code>TIGHT</code>)—can drain your remaining
        guesses one coin-flip at a time. In Normal Mode, spend one turn on a burner word like <code>CLAMP</code> or{" "}
        <code>MOURN</code> that tests three or four candidate first letters simultaneously.
      </p>

      <h4>3. Test Repeated Letters Before Guess Five</h4>
      <p>
        Whenever your remaining keyboard still has several unused vowels or letters like <code>E</code>, <code>O</code>,{" "}
        <code>L</code>, <code>S</code>, or <code>T</code>, remember that <strong>Wordle Unlimited</strong> answers
        frequently contain double letters (such as <code>BLOOM</code>, <code>BERRY</code>, <code>JOLLY</code>, or{" "}
        <code>ROBOT</code>). Checking a doubled letter on turn three or four prevents last-row panic.
      </p>

      {/* Section 6 */}
      <h2 id="archives">Exploring 4 to 11-Letter Wordle Unlimited Archives</h2>
      <p>
        While the toolbar at the top of this page lets you switch lengths on the fly, ConnectionsHint also maintains
        dedicated word-length hubs if you want to bookmark a specific grid size or drill one vocabulary tier at a time.
      </p>

      <h3>Short Sprint Boards (4 to 6 Letters)</h3>
      <p>
        Shorter grids reward tight elimination and sharp vowel placement, making them ideal for quick warm-ups and
        streak chasing:
      </p>
      <ul>
        <li>
          <Link href="/4-letters">4-Letter Wordle</Link> ({countsByLength[4] ?? 72} curated words) — brisk warm-up rounds
          where one missed consonant swings the whole grid.
        </li>
        <li>
          <Link href="/5-letters">5-Letter Wordle</Link> ({countsByLength[5] ?? 550} words in{" "}
          <strong>Wordle Unlimited</strong>) — the timeless classic balanced between speed and deduction depth.
        </li>
        <li>
          <Link href="/6-letters">6-Letter Wordle</Link> ({countsByLength[6] ?? 620} curated words) — extra slot space
          that rewards strong prefix and suffix awareness like <code>RE-</code>, <code>-ING</code>, and{" "}
          <code>-TER</code>.
        </li>
      </ul>

      <h3>Long-Word Vocabulary Drills (7 to 11 Letters)</h3>
      <p>
        Longer grids give you more letters per guess, which makes early feedback richer while pushing your vocabulary
        far beyond everyday five-letter staples:
      </p>
      <ul>
        <li>
          <Link href="/7-letters">7-Letter Wordle</Link> ({countsByLength[7] ?? 366} words) and{" "}
          <Link href="/8-letters">8-Letter Wordle</Link> ({countsByLength[8] ?? 232} words) — sweet spot for compound
          words and two-syllable stems.
        </li>
        <li>
          <Link href="/9-letters">9-Letter Wordle</Link> ({countsByLength[9] ?? 298} words),{" "}
          <Link href="/10-letters">10-Letter Wordle</Link> ({countsByLength[10] ?? 245} words), and{" "}
          <Link href="/11-letters">11-Letter Wordle</Link> ({countsByLength[11] ?? 165} words) — marathon grids for
          players who love testing roots, prefixes, and multi-syllable vocabulary.
        </li>
      </ul>

      {/* Section 7 */}
      <h2 id="faq">Wordle Unlimited Free FAQ</h2>
      <p>
        Quick answers to the most common questions about playing <strong>Wordle Unlimited free</strong>, Hard Mode,
        duplicate letters, and custom challenges on ConnectionsHint.
      </p>
      {WORDLE_UNLIMITED_FAQ.map((item) => (
        <div key={item.question}>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </div>
      ))}
    </article>
  );
}
