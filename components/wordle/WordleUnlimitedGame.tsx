"use client";

import { getWordleUnlimitedPool, WORDLE_LENGTHS } from "@/lib/wordle-unlimited-pool";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import styles from "./wordle-unlimited.module.css";

type CellStatus = "empty" | "tbd" | "correct" | "present" | "absent";

interface WordleStats {
  played: number;
  won: number;
  streak: number;
  maxStreak: number;
  distribution: [number, number, number, number, number, number];
}

interface GameState {
  board: { letter: string; status: CellStatus }[][];
  currentRow: number;
  currentGuess: string;
  gameOver: boolean;
  won: boolean;
  targetWord: string;
  message: string;
  keyStatuses: Record<string, CellStatus>;
  isChallenge: boolean;
}

const MAX_GUESSES = 6;
const LENGTHS = WORDLE_LENGTHS;
const STORAGE_STATS_KEY = "wordle_unlimited_stats_v1";

const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
];

const DEFAULT_STATS: WordleStats = {
  played: 0,
  won: 0,
  streak: 0,
  maxStreak: 0,
  distribution: [0, 0, 0, 0, 0, 0],
};

function getPool(wordLength: number): string[] {
  return getWordleUnlimitedPool(wordLength);
}

function checkGuess(guess: string, target: string): CellStatus[] {
  const result: CellStatus[] = new Array(guess.length).fill("absent");
  const remaining: Record<string, number> = {};

  for (const ch of target) {
    remaining[ch] = (remaining[ch] ?? 0) + 1;
  }

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === target[i]) {
      result[i] = "correct";
      remaining[guess[i]]--;
    }
  }

  for (let i = 0; i < guess.length; i++) {
    if (result[i] === "absent" && (remaining[guess[i]] ?? 0) > 0) {
      result[i] = "present";
      remaining[guess[i]]--;
    }
  }

  return result;
}

function isPlausibleWord(guess: string, wordLength: number): boolean {
  if (!/^[A-Z]+$/.test(guess) || guess.length !== wordLength) return false;
  // Reject keyboard mashing like QQQQQ or consonant-only strings
  if (!/[AEIOUY]/.test(guess)) return false;
  if (/(.)\1{3,}/.test(guess)) return false;
  return true;
}

function checkHardMode(
  guess: string,
  prevRow: { letter: string; status: CellStatus }[]
): string | null {
  for (let i = 0; i < prevRow.length; i++) {
    if (prevRow[i].status === "correct" && guess[i] !== prevRow[i].letter) {
      return `Hard Mode: letter #${i + 1} must be ${prevRow[i].letter}`;
    }
  }
  const requiredCounts: Record<string, number> = {};
  for (const cell of prevRow) {
    if (cell.status === "correct" || cell.status === "present") {
      requiredCounts[cell.letter] = (requiredCounts[cell.letter] ?? 0) + 1;
    }
  }
  const guessCounts: Record<string, number> = {};
  for (const ch of guess) {
    guessCounts[ch] = (guessCounts[ch] ?? 0) + 1;
  }
  for (const [letter, count] of Object.entries(requiredCounts)) {
    if ((guessCounts[letter] ?? 0) < count) {
      return `Hard Mode: guess must include ${letter}`;
    }
  }
  return null;
}

function buildEmptyBoard(wordLength: number) {
  return Array.from({ length: MAX_GUESSES }, () =>
    Array.from({ length: wordLength }, () => ({
      letter: "",
      status: "empty" as CellStatus,
    }))
  );
}

function decodeChallenge(raw?: string): string | null {
  if (!raw) return null;
  try {
    const decoded = atob(raw.replace(/-/g, "+").replace(/_/g, "/")).toUpperCase().trim();
    if (/^[A-Z]{4,11}$/.test(decoded)) return decoded;
  } catch {
    // Invalid challenge token
  }
  return null;
}

function encodeChallenge(word: string): string {
  return btoa(word.toUpperCase()).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export default function WordleUnlimitedGame({
  initialChallenge,
}: {
  initialChallenge?: string;
}) {
  const decodedChallenge = useMemo(() => decodeChallenge(initialChallenge), [initialChallenge]);
  const initialLen = decodedChallenge ? decodedChallenge.length : 5;

  const [wordLength, setWordLength] = useState<number>(initialLen);
  const [hardMode, setHardMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [recentWords, setRecentWords] = useState<string[]>([]);
  const [stats, setStats] = useState<WordleStats>(DEFAULT_STATS);
  const [shareCopied, setShareCopied] = useState(false);
  const [challengeWord, setChallengeWord] = useState("");
  const [challengeLink, setChallengeLink] = useState("");
  const [challengeError, setChallengeError] = useState("");

  // Deterministic initial word for SSR hydration safety, upgraded on New Word
  const [state, setState] = useState<GameState>(() => {
    const pool = getPool(initialLen);
    return {
      board: buildEmptyBoard(initialLen),
      currentRow: 0,
      currentGuess: "",
      gameOver: false,
      won: false,
      targetWord: decodedChallenge ?? pool[0],
      message: "",
      keyStatuses: {},
      isChallenge: Boolean(decodedChallenge),
    };
  });

  // Load saved stats from localStorage + randomize initial non-challenge word once after mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_STATS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<WordleStats>;
        if (typeof parsed.played === "number" && Array.isArray(parsed.distribution) && parsed.distribution.length === 6) {
          setStats({
            played: parsed.played,
            won: parsed.won ?? 0,
            streak: parsed.streak ?? 0,
            maxStreak: parsed.maxStreak ?? 0,
            distribution: parsed.distribution as WordleStats["distribution"],
          });
        }
      }
    } catch {
      // Ignore storage restrictions
    }

    if (!decodedChallenge) {
      const pool = getPool(initialLen);
      const picked = pool[Math.floor(Math.random() * pool.length)];
      setState((prev) =>
        prev.currentRow === 0 && prev.currentGuess === ""
          ? { ...prev, targetWord: picked }
          : prev
      );
      setRecentWords([picked]);
    }
  }, [decodedChallenge, initialLen]);

  const recordOutcome = useCallback((won: boolean, guessesUsed: number) => {
    setStats((prev) => {
      const nextStreak = won ? prev.streak + 1 : 0;
      const nextDist: WordleStats["distribution"] = [...prev.distribution] as WordleStats["distribution"];
      if (won && guessesUsed >= 1 && guessesUsed <= 6) {
        nextDist[guessesUsed - 1] += 1;
      }
      const next: WordleStats = {
        played: prev.played + 1,
        won: prev.won + (won ? 1 : 0),
        streak: nextStreak,
        maxStreak: Math.max(prev.maxStreak, nextStreak),
        distribution: nextDist,
      };
      try {
        window.localStorage.setItem(STORAGE_STATS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const startNewRound = useCallback(
    (nextLength: number = wordLength) => {
      const pool = getPool(nextLength);
      const unseen = pool.filter((w) => !recentWords.includes(w));
      const candidates = unseen.length > 0 ? unseen : pool;
      const picked = candidates[Math.floor(Math.random() * candidates.length)];

      setWordLength(nextLength);
      setShareCopied(false);
      setRecentWords((prev) => [...prev.slice(-80), picked]);
      setState({
        board: buildEmptyBoard(nextLength),
        currentRow: 0,
        currentGuess: "",
        gameOver: false,
        won: false,
        targetWord: picked,
        message: "",
        keyStatuses: {},
        isChallenge: false,
      });
    },
    [wordLength, recentWords]
  );

  // Auto-clear transient messages
  useEffect(() => {
    if (!state.message || state.gameOver) return;
    const t = setTimeout(() => {
      setState((prev) => ({ ...prev, message: "" }));
    }, 2200);
    return () => clearTimeout(t);
  }, [state.message, state.gameOver]);

  const handleKey = useCallback(
    (rawKey: string) => {
      const key = rawKey.toUpperCase();
      let completed: { won: boolean; row: number } | null = null;

      setState((prev) => {
        if (prev.gameOver) return prev;

        if (key === "⌫" || key === "BACKSPACE") {
          if (prev.currentGuess.length === 0) return prev;
          const nextGuess = prev.currentGuess.slice(0, -1);
          const nextBoard = prev.board.map((r) => r.map((c) => ({ ...c })));
          nextBoard[prev.currentRow][prev.currentGuess.length - 1] = {
            letter: "",
            status: "empty",
          };
          return { ...prev, currentGuess: nextGuess, board: nextBoard, message: "" };
        }

        if (key === "ENTER") {
          if (prev.currentGuess.length !== wordLength) {
            return { ...prev, message: `Enter a ${wordLength}-letter word` };
          }
          if (!isPlausibleWord(prev.currentGuess, wordLength)) {
            return { ...prev, message: "Enter a valid English word" };
          }
          if (hardMode && prev.currentRow > 0) {
            const violation = checkHardMode(prev.currentGuess, prev.board[prev.currentRow - 1]);
            if (violation) return { ...prev, message: violation };
          }

          const result = checkGuess(prev.currentGuess, prev.targetWord);
          const nextBoard = prev.board.map((r) => r.map((c) => ({ ...c })));
          const nextKeys = { ...prev.keyStatuses };

          for (let i = 0; i < wordLength; i++) {
            const ch = prev.currentGuess[i];
            nextBoard[prev.currentRow][i] = { letter: ch, status: result[i] };
            const cur = nextKeys[ch];
            if (result[i] === "correct") nextKeys[ch] = "correct";
            else if (result[i] === "present" && cur !== "correct") nextKeys[ch] = "present";
            else if (result[i] === "absent" && cur !== "correct" && cur !== "present") nextKeys[ch] = "absent";
          }

          const won = prev.currentGuess === prev.targetWord;
          const gameOver = won || prev.currentRow === MAX_GUESSES - 1;
          if (gameOver) {
            completed = { won, row: prev.currentRow + 1 };
          }

          return {
            ...prev,
            board: nextBoard,
            currentRow: prev.currentRow + 1,
            currentGuess: "",
            gameOver,
            won,
            keyStatuses: nextKeys,
            message: won
              ? `Solved in ${prev.currentRow + 1}/${MAX_GUESSES}!`
              : gameOver
                ? `Answer: ${prev.targetWord}`
                : "",
          };
        }

        if (/^[A-Z]$/.test(key) && prev.currentGuess.length < wordLength) {
          const nextGuess = prev.currentGuess + key;
          const nextBoard = prev.board.map((r) => r.map((c) => ({ ...c })));
          nextBoard[prev.currentRow][prev.currentGuess.length] = {
            letter: key,
            status: "tbd",
          };
          return { ...prev, currentGuess: nextGuess, board: nextBoard };
        }

        return prev;
      });

      if (completed) {
        const outcome = completed as { won: boolean; row: number };
        recordOutcome(outcome.won, outcome.row);
      }
    },
    [wordLength, hardMode, recordOutcome]
  );

  // Physical keyboard listener (ignored while typing inside input boxes)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;

      if (e.key === "Enter") {
        e.preventDefault();
        handleKey("ENTER");
      } else if (e.key === "Backspace") {
        e.preventDefault();
        handleKey("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKey(e.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);

  const handleShareGrid = useCallback(async () => {
    const green = highContrast ? "🟧" : "🟩";
    const yellow = highContrast ? "🟦" : "🟨";
    const rows = state.board
      .slice(0, state.currentRow)
      .map((row) =>
        row
          .map((cell) =>
            cell.status === "correct" ? green : cell.status === "present" ? yellow : "⬛"
          )
          .join("")
      )
      .join("\n");
    const header = `Wordle Unlimited (${wordLength}L) ${state.won ? state.currentRow : "X"}/${MAX_GUESSES}${hardMode ? "*" : ""}`;
    try {
      await navigator.clipboard.writeText(`${header}\n${rows}\nhttps://connectionshint.app/wordle-unlimited`);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  }, [state.board, state.currentRow, state.won, highContrast, wordLength, hardMode]);

  const handleCreateChallenge = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const cleaned = challengeWord.trim().toUpperCase();
      if (!/^[A-Z]{4,11}$/.test(cleaned)) {
        setChallengeError("Use 4–11 English letters with no spaces.");
        setChallengeLink("");
        return;
      }
      setChallengeError("");
      const token = encodeChallenge(cleaned);
      const url = `${window.location.origin}/wordle-unlimited?challenge=${token}`;
      setChallengeLink(url);
      navigator.clipboard?.writeText(url).catch(() => {});
    },
    [challengeWord]
  );

  // Dynamic tile size so 4–11 letter grids stay crisp above the fold
  const tileSize =
    wordLength <= 5
      ? "h-12 w-12 text-xl"
      : wordLength === 6
        ? "h-11 w-11 text-lg"
        : wordLength <= 8
          ? "h-10 w-10 text-base"
          : "h-9 w-8 sm:w-9 text-sm";

  const winRate = stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;
  const maxDist = Math.max(1, ...stats.distribution);

  return (
    <section
      id="wordle-board"
      className={`${styles.shell} ${highContrast ? styles.highContrast : ""}`}
      aria-label="Play Wordle Unlimited Free game"
    >
      {/* Top Bar */}
      <div className={styles.topbar}>
        <div className={styles.lengthGroup} role="group" aria-label="Choose word length">
          <span className={styles.lengthLabel}>Letters:</span>
          {LENGTHS.map((len) => (
            <button
              key={len}
              type="button"
              aria-pressed={wordLength === len}
              onClick={() => startNewRound(len)}
            >
              {len}
            </button>
          ))}
        </div>

        <div className={styles.toggles}>
          <button
            type="button"
            className={styles.toggleBtn}
            aria-pressed={hardMode}
            onClick={() => {
              if (state.currentRow > 0 && !state.gameOver && !hardMode) {
                setState((prev) => ({
                  ...prev,
                  message: "Hard Mode can only be enabled at the start of a round",
                }));
                return;
              }
              setHardMode((v) => !v);
            }}
          >
            Hard Mode {hardMode ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            className={styles.toggleBtn}
            aria-pressed={highContrast}
            onClick={() => setHighContrast((v) => !v)}
          >
            High Contrast
          </button>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className={styles.gridLayout}>
        {/* Left: Grid + QWERTY Keyboard */}
        <div className={styles.boardPane}>
          {state.isChallenge && (
            <div className={styles.challengeBanner}>Friend Challenge · {wordLength}-Letter Secret Word</div>
          )}

          <div className={styles.toastSlot} aria-live="polite">
            {state.message && <span className={styles.toast}>{state.message}</span>}
          </div>

          <div className={styles.boardRows} role="grid" aria-label={`${wordLength}-letter Wordle grid`}>
            {state.board.map((row, rIdx) => (
              <div key={rIdx} className={styles.boardRow} role="row">
                {row.map((cell, cIdx) => {
                  const statusClass =
                    cell.status === "correct"
                      ? styles.cellCorrect
                      : cell.status === "present"
                        ? styles.cellPresent
                        : cell.status === "absent"
                          ? styles.cellAbsent
                          : cell.status === "tbd"
                            ? styles.cellTbd
                            : "";
                  return (
                    <div
                      key={cIdx}
                      role="gridcell"
                      aria-label={cell.letter ? `${cell.letter} ${cell.status}` : "empty"}
                      className={`${styles.cell} ${tileSize} ${statusClass}`}
                    >
                      {cell.letter}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {state.gameOver && (
            <div className={styles.roundActions}>
              <button type="button" className={styles.primaryBtn} onClick={() => startNewRound()}>
                Next {wordLength}-Letter Word →
              </button>
              <button type="button" className={styles.secondaryBtn} onClick={handleShareGrid}>
                {shareCopied ? "Copied Emoji Grid!" : "Share Result Grid"}
              </button>
            </div>
          )}

          {/* On-Screen QWERTY Keyboard */}
          <div className={styles.keyboard} role="group" aria-label="On-screen keyboard">
            {KEYBOARD_ROWS.map((row, rIdx) => (
              <div key={rIdx} className={styles.keyRow}>
                {row.map((k) => {
                  const st = state.keyStatuses[k];
                  const stClass =
                    st === "correct"
                      ? styles.keyCorrect
                      : st === "present"
                        ? styles.keyPresent
                        : st === "absent"
                          ? styles.keyAbsent
                          : "";
                  const isWide = k === "ENTER" || k === "⌫";
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => handleKey(k)}
                      className={`${styles.key} ${isWide ? styles.keyWide : ""} ${stClass}`}
                    >
                      {k}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Stats + Guess Distribution + Custom Challenge */}
        <aside className={styles.sidePane} aria-label="Wordle Unlimited stats and controls">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <strong>{stats.played}</strong>
              <span>Played</span>
            </div>
            <div className={styles.statCard}>
              <strong>{winRate}%</strong>
              <span>Win %</span>
            </div>
            <div className={styles.statCard}>
              <strong>{stats.streak}</strong>
              <span>Streak</span>
            </div>
            <div className={styles.statCard}>
              <strong>{stats.maxStreak}</strong>
              <span>Best</span>
            </div>
          </div>

          <div className={styles.distCard}>
            <div className={styles.distTitle}>Guess Distribution (1–6)</div>
            <div className={styles.distList}>
              {stats.distribution.map((count, idx) => (
                <div key={idx} className={styles.distRow}>
                  <span>{idx + 1}</span>
                  <div className={styles.distTrack}>
                    <div
                      className={styles.distBar}
                      style={{ width: `${Math.max(10, Math.round((count / maxDist) * 100))}%` }}
                    >
                      {count}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button type="button" className={styles.nextFullBtn} onClick={() => startNewRound()}>
            New {wordLength}-Letter Word →
          </button>

          <details className={styles.drawer}>
            <summary>
              <span>Create Friend Challenge Link</span>
              <span aria-hidden="true">▾</span>
            </summary>
            <form onSubmit={handleCreateChallenge} className={styles.challengeForm}>
              <p className="text-xs text-muted-foreground">
                Enter any 4–11 letter English word to generate a spoiler-free Wordle Unlimited link.
              </p>
              <div className={styles.challengeRow}>
                <input
                  type="text"
                  maxLength={11}
                  placeholder="e.g. QUARTZ"
                  value={challengeWord}
                  onChange={(e) => setChallengeWord(e.target.value)}
                  aria-label="Custom secret word"
                />
                <button type="submit">Make Link</button>
              </div>
              {challengeError && <p className="text-xs text-red-600 dark:text-red-400">{challengeError}</p>}
              {challengeLink && (
                <p className="text-xs text-emerald-700 dark:text-emerald-400 break-all">
                  Link copied! Share: <span className="font-mono">{challengeLink}</span>
                </p>
              )}
            </form>
          </details>

          <div className={styles.footerLinks}>
            <Link href="/connections-unlimited">Play Connections Unlimited</Link>
            <Link href="/connections-vs-wordle">Connections vs Wordle</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
