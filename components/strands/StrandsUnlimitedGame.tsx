"use client";

import {
  STRANDS_CATEGORIES,
  STRANDS_PUZZLES,
  StrandsCategory,
  StrandsPuzzle,
} from "@/data/strands-puzzles";
import { WORD_LISTS } from "@/data/wordle-words";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./strands-unlimited.module.css";

const COLS = 6;
const STORAGE_STATS_KEY = "strands_unlimited_stats_v1";
const STORAGE_SOLVED_KEY = "strands_unlimited_solved_v1";

interface StrandsStats {
  solved: number;
  streak: number;
  zeroHintWins: number;
  spangramFirst: number;
}

const DEFAULT_STATS: StrandsStats = {
  solved: 0,
  streak: 0,
  zeroHintWins: 0,
  spangramFirst: 0,
};

function isAdjacent(a: number, b: number): boolean {
  const r1 = Math.floor(a / COLS);
  const c1 = a % COLS;
  const r2 = Math.floor(b / COLS);
  const c2 = b % COLS;
  return Math.max(Math.abs(r1 - r2), Math.abs(c1 - c2)) === 1;
}

function cellCenter(idx: number): { x: number; y: number } {
  const r = Math.floor(idx / COLS);
  const c = idx % COLS;
  return { x: c * 100 + 50, y: r * 100 + 50 };
}

function pathToPoints(cells: number[]): string {
  return cells
    .map((idx) => {
      const { x, y } = cellCenter(idx);
      return `${x},${y}`;
    })
    .join(" ");
}

function buildKnownWordSet(): Set<string> {
  const set = new Set<string>();
  for (const list of Object.values(WORD_LISTS)) {
    for (const w of list) set.add(w);
  }
  return set;
}

const KNOWN_WORDS = buildKnownWordSet();

function isValidExtraWord(word: string): boolean {
  if (word.length < 4 || !/^[A-Z]+$/.test(word)) return false;
  if (KNOWN_WORDS.has(word)) return true;
  // Plausible English non-theme word fallback (has vowel, no 3+ identical repeats, no impossible 4-consonant runs)
  if (!/[AEIOUY]/.test(word)) return false;
  if (/(.)\1{2,}/.test(word)) return false;
  if (/[^AEIOUY]{4,}/.test(word)) return false;
  if (/[AEIOU]{4,}/.test(word)) return false;
  return true;
}

export default function StrandsUnlimitedGame() {
  const [category, setCategory] = useState<"All" | StrandsCategory>("All");
  const [unplayedOnly, setUnplayedOnly] = useState(true);
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [solvedIds, setSolvedIds] = useState<number[]>([]);
  const [stats, setStats] = useState<StrandsStats>(DEFAULT_STATS);

  // Per-board gameplay state
  const [selected, setSelected] = useState<number[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [spangramFound, setSpangramFound] = useState(false);
  const [extraWords, setExtraWords] = useState<string[]>([]);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [activeHintWord, setActiveHintWord] = useState<string | null>(null);
  const [hintStage, setHintStage] = useState<0 | 1 | 2>(0);
  const [eventLog, setEventLog] = useState<("blue" | "gold" | "hint")[]>([]);
  const [status, setStatus] = useState<{ text: string; tone: "neutral" | "blue" | "gold" } | null>(
    null
  );
  const [shareCopied, setShareCopied] = useState(false);

  const isDraggingRef = useRef(false);
  const didDragMoveRef = useRef(false);
  const selectedRef = useRef<number[]>([]);
  selectedRef.current = selected;

  const puzzle: StrandsPuzzle = STRANDS_PUZZLES[puzzleIdx] ?? STRANDS_PUZZLES[0];
  const flatLetters = useMemo(() => puzzle.grid.join("").split(""), [puzzle]);

  // Load saved stats & solved IDs once on mount
  useEffect(() => {
    try {
      const rawStats = window.localStorage.getItem(STORAGE_STATS_KEY);
      if (rawStats) {
        const parsed = JSON.parse(rawStats) as Partial<StrandsStats>;
        if (typeof parsed.solved === "number") {
          setStats({
            solved: parsed.solved,
            streak: parsed.streak ?? 0,
            zeroHintWins: parsed.zeroHintWins ?? 0,
            spangramFirst: parsed.spangramFirst ?? 0,
          });
        }
      }
      const rawSolved = window.localStorage.getItem(STORAGE_SOLVED_KEY);
      if (rawSolved) {
        const parsed = JSON.parse(rawSolved);
        if (Array.isArray(parsed)) {
          setSolvedIds(parsed.filter((n) => typeof n === "number"));
        }
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const flashStatus = useCallback(
    (text: string, tone: "neutral" | "blue" | "gold" = "neutral") => {
      setStatus({ text, tone });
    },
    []
  );

  // Build map of locked cells -> "theme" | "spangram"
  const lockedCells = useMemo(() => {
    const map = new Map<number, "theme" | "spangram">();
    if (spangramFound) {
      for (const c of puzzle.spangramPath) map.set(c, "spangram");
    }
    for (const entry of puzzle.words) {
      if (foundWords.includes(entry.word)) {
        for (const c of entry.path) map.set(c, "theme");
      }
    }
    return map;
  }, [puzzle, spangramFound, foundWords]);

  const hintedCells = useMemo(() => {
    if (!activeHintWord || hintStage === 0) return { set: new Set<number>(), start: -1 };
    const entry = puzzle.words.find((w) => w.word === activeHintWord);
    if (!entry) return { set: new Set<number>(), start: -1 };
    return { set: new Set<number>(entry.path), start: hintStage === 2 ? entry.path[0] : -1 };
  }, [puzzle, activeHintWord, hintStage]);

  const isBoardComplete = spangramFound && foundWords.length === puzzle.words.length;
  const totalHintsEarned = Math.floor(extraWords.length / 3);
  const hintsAvailable = Math.max(0, totalHintsEarned - hintsUsed);
  const meterProgress = extraWords.length % 3;

  const resetBoardState = useCallback(() => {
    setSelected([]);
    setFoundWords([]);
    setSpangramFound(false);
    setExtraWords([]);
    setHintsUsed(0);
    setActiveHintWord(null);
    setHintStage(0);
    setEventLog([]);
    setStatus(null);
    setShareCopied(false);
  }, []);

  const recordBoardCompletion = useCallback(
    (puzzleId: number, usedHintsCount: number, wasSpangramFirst: boolean) => {
      setSolvedIds((prev) => {
        if (prev.includes(puzzleId)) return prev;
        const next = [...prev, puzzleId];
        try {
          window.localStorage.setItem(STORAGE_SOLVED_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      setStats((prev) => {
        const next: StrandsStats = {
          solved: prev.solved + 1,
          streak: prev.streak + 1,
          zeroHintWins: prev.zeroHintWins + (usedHintsCount === 0 ? 1 : 0),
          spangramFirst: prev.spangramFirst + (wasSpangramFirst ? 1 : 0),
        };
        try {
          window.localStorage.setItem(STORAGE_STATS_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const submitPath = useCallback(
    (cells: number[]) => {
      if (cells.length === 0 || isBoardComplete) return;
      if (cells.length < 4) {
        flashStatus("Too short — words must be 4+ letters", "neutral");
        setSelected([]);
        return;
      }

      const word = cells.map((i) => flatLetters[i]).join("");

      // 1. Check Spangram
      if (!spangramFound && word === puzzle.spangram) {
        const spFirst = foundWords.length === 0;
        const nextComplete = foundWords.length === puzzle.words.length;
        setSpangramFound(true);
        setSelected([]);
        setEventLog((prev) => [...prev, "gold"]);
        flashStatus(`Spangram found! ${puzzle.spangram}`, "gold");
        if (nextComplete) {
          recordBoardCompletion(puzzle.id, hintsUsed, spFirst);
        }
        return;
      }

      // 2. Check Theme Words
      const themeMatch = puzzle.words.find(
        (w) => w.word === word && !foundWords.includes(w.word)
      );
      if (themeMatch) {
        const nextFound = [...foundWords, themeMatch.word];
        const nextComplete = spangramFound && nextFound.length === puzzle.words.length;
        setFoundWords(nextFound);
        setSelected([]);
        setEventLog((prev) => [...prev, "blue"]);
        if (activeHintWord === themeMatch.word) {
          setActiveHintWord(null);
          setHintStage(0);
        }
        flashStatus(`Theme word: ${themeMatch.word}`, "blue");
        if (nextComplete) {
          const spFirst = eventLog[0] === "gold";
          recordBoardCompletion(puzzle.id, hintsUsed, spFirst);
        }
        return;
      }

      // 3. Check already found
      if (word === puzzle.spangram || foundWords.includes(word) || extraWords.includes(word)) {
        flashStatus("Already found that word", "neutral");
        setSelected([]);
        return;
      }

      // 4. Non-theme word -> charges Hint Meter!
      if (isValidExtraWord(word)) {
        const nextExtra = [...extraWords, word];
        setExtraWords(nextExtra);
        setSelected([]);
        const rem = nextExtra.length % 3;
        flashStatus(
          rem === 0
            ? `${word} accepted — 1 Hint ready!`
            : `${word} accepted (${rem}/3 toward next hint)`,
          "neutral"
        );
        return;
      }

      flashStatus("Not in word list", "neutral");
      setSelected([]);
    },
    [
      isBoardComplete,
      flatLetters,
      spangramFound,
      puzzle,
      foundWords,
      extraWords,
      activeHintWord,
      hintsUsed,
      eventLog,
      flashStatus,
      recordBoardCompletion,
    ]
  );

  const handleUseHint = useCallback(() => {
    if (isBoardComplete) return;
    const unsolved = puzzle.words.filter((w) => !foundWords.includes(w.word));
    if (unsolved.length === 0) {
      flashStatus("Only the golden Spangram remains — scan edge to edge!", "gold");
      return;
    }

    // Pressing Hint a second time on the same word highlights its starting letter for free!
    if (activeHintWord && unsolved.some((w) => w.word === activeHintWord) && hintStage === 1) {
      setHintStage(2);
      flashStatus("Hint upgraded: starting letter highlighted in solid blue", "blue");
      return;
    }

    if (hintsAvailable <= 0) {
      flashStatus(`Find ${3 - meterProgress} more 4+ letter word(s) to charge a hint`, "neutral");
      return;
    }

    const target = unsolved[0];
    setHintsUsed((h) => h + 1);
    setActiveHintWord(target.word);
    setHintStage(1);
    setEventLog((prev) => [...prev, "hint"]);
    flashStatus("Hint active: trace the dashed blue letters", "blue");
  }, [
    isBoardComplete,
    puzzle.words,
    foundWords,
    activeHintWord,
    hintStage,
    hintsAvailable,
    meterProgress,
    flashStatus,
  ]);

  const pickNextBoard = useCallback(
    (nextCat: "All" | StrandsCategory = category) => {
      const pool = STRANDS_PUZZLES.map((p, i) => ({ p, i })).filter(
        ({ p }) => nextCat === "All" || p.category === nextCat
      );
      if (pool.length === 0) return;

      const unplayedPool = unplayedOnly
        ? pool.filter(({ p }) => !solvedIds.includes(p.id) && p.id !== puzzle.id)
        : pool.filter(({ p }) => p.id !== puzzle.id);

      const targetList = unplayedPool.length > 0 ? unplayedPool : pool;
      const curPos = targetList.findIndex(({ i }) => i > puzzleIdx);
      const nextItem = curPos >= 0 ? targetList[curPos] : targetList[0];

      setPuzzleIdx(nextItem.i);
      resetBoardState();
    },
    [category, unplayedOnly, solvedIds, puzzle.id, puzzleIdx, resetBoardState]
  );

  const handleCategoryChange = (nextCat: "All" | StrandsCategory) => {
    setCategory(nextCat);
    const matches = STRANDS_PUZZLES.findIndex(
      (p) => (nextCat === "All" || p.category === nextCat) && (!unplayedOnly || !solvedIds.includes(p.id))
    );
    const fallback = STRANDS_PUZZLES.findIndex(
      (p) => nextCat === "All" || p.category === nextCat
    );
    const idx = matches >= 0 ? matches : fallback >= 0 ? fallback : 0;
    setPuzzleIdx(idx);
    resetBoardState();
  };

  // Pointer interactions: support both smooth click-to-chain AND continuous drag tracing
  const handleCellPointerDown = (cellIdx: number) => {
    if (isBoardComplete || lockedCells.has(cellIdx)) return;

    isDraggingRef.current = true;
    didDragMoveRef.current = false;

    const cur = selectedRef.current;
    if (cur.length === 0) {
      setSelected([cellIdx]);
      setStatus(null);
      return;
    }

    const last = cur[cur.length - 1];
    if (cellIdx === last) {
      // Tapping the final selected letter submits when >= 4 letters
      if (cur.length >= 4) {
        isDraggingRef.current = false;
        submitPath(cur);
      } else {
        setSelected([]);
      }
      return;
    }

    if (cur.length >= 2 && cellIdx === cur[cur.length - 2]) {
      setSelected(cur.slice(0, -1));
      return;
    }

    if (!cur.includes(cellIdx) && isAdjacent(last, cellIdx)) {
      setSelected([...cur, cellIdx]);
      return;
    }

    // Starting a brand-new chain elsewhere
    setSelected([cellIdx]);
    setStatus(null);
  };

  const extendDragTo = useCallback(
    (cellIdx: number) => {
      if (!isDraggingRef.current || isBoardComplete || lockedCells.has(cellIdx)) return;
      const cur = selectedRef.current;
      if (cur.length === 0) return;

      const last = cur[cur.length - 1];
      if (cellIdx === last) return;

      if (cur.length >= 2 && cellIdx === cur[cur.length - 2]) {
        didDragMoveRef.current = true;
        setSelected(cur.slice(0, -1));
        return;
      }

      if (!cur.includes(cellIdx) && isAdjacent(last, cellIdx)) {
        didDragMoveRef.current = true;
        setSelected([...cur, cellIdx]);
      }
    },
    [isBoardComplete, lockedCells]
  );

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const btn = el?.closest?.("[data-cell-idx]") as HTMLElement | null;
    if (btn?.dataset.cellIdx) {
      extendDragTo(Number(btn.dataset.cellIdx));
    }
  };

  useEffect(() => {
    const handlePointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      if (didDragMoveRef.current && selectedRef.current.length >= 4) {
        submitPath(selectedRef.current);
      }
      didDragMoveRef.current = false;
    };
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [submitPath]);

  const handleCopyEmoji = async () => {
    const emojis = eventLog
      .map((e) => (e === "gold" ? "🟡" : e === "blue" ? "🔵" : "💡"))
      .join("");
    const text = `Strands Unlimited #${puzzle.id} (“${puzzle.theme}”)\n${emojis}\nconnectionshint.app/strands-unlimited`;
    try {
      await navigator.clipboard.writeText(text);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    } catch {
      flashStatus("Copy failed — select manually", "neutral");
    }
  };

  const activeWordText = selected.map((i) => flatLetters[i]).join("");

  return (
    <section
      id="strands-board"
      className={styles.shell}
      aria-label="Play Strands Unlimited Free 6x8 game"
    >
      {/* Top Toolbar */}
      <div className={styles.topBar}>
        <div className={styles.filterGroup} role="group" aria-label="Puzzle category">
          {(["All", ...STRANDS_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              aria-pressed={category === cat}
              className={`${styles.filterBtn} ${
                category === cat ? styles.filterBtnActive : ""
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.topRight}>
          <label className={styles.unplayedToggle}>
            <input
              type="checkbox"
              checked={unplayedOnly}
              onChange={(e) => setUnplayedOnly(e.target.checked)}
            />
            Unplayed only
          </label>
          <button
            type="button"
            onClick={resetBoardState}
            className={styles.resetBtn}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className={styles.gridLayout}>
        {/* Left: 6x8 Board */}
        <div className={styles.boardPane}>
          <div className={styles.themeHeader}>
            <div className={styles.themeText}>
              <span className={styles.themeEyebrow}>Today&rsquo;s Theme</span>
              <span className={styles.themeTitle}>{puzzle.theme}</span>
            </div>
            <span className={styles.puzzleBadge}>
              #{puzzle.id} · {puzzle.category}
            </span>
          </div>

          <div className={styles.previewBar} aria-live="polite">
            {activeWordText ? (
              <span className={styles.activeWord}>{activeWordText}</span>
            ) : status ? (
              <span
                className={`${styles.statusToast} ${
                  status.tone === "blue"
                    ? styles.statusToastBlue
                    : status.tone === "gold"
                      ? styles.statusToastGold
                      : ""
                }`}
              >
                {status.text}
              </span>
            ) : (
              <span className={styles.statusIdle}>
                Drag or tap adjacent letters · tap last letter or Submit
              </span>
            )}
          </div>

          <div
            className={styles.boardFrame}
            onPointerMove={handleBoardPointerMove}
            role="grid"
            aria-label={`6 by 8 Strands letter grid for theme ${puzzle.theme}`}
          >
            {/* Dynamic SVG Path Connector Layer */}
            <svg
              className={styles.svgOverlay}
              viewBox="0 0 600 800"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Locked Theme Words */}
              {puzzle.words
                .filter((w) => foundWords.includes(w.word))
                .map((w) => (
                  <polyline
                    key={w.word}
                    points={pathToPoints(w.path)}
                    fill="none"
                    stroke="#7cc0f7"
                    strokeWidth="22"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}

              {/* Locked Spangram */}
              {spangramFound && (
                <polyline
                  points={pathToPoints(puzzle.spangramPath)}
                  fill="none"
                  stroke="#f4c430"
                  strokeWidth="24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Active Selection */}
              {selected.length >= 2 && (
                <polyline
                  points={pathToPoints(selected)}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>

            <div className={styles.cellGrid}>
              {flatLetters.map((letter, cellIdx) => {
                const lockedKind = lockedCells.get(cellIdx);
                const isSelected = selected.includes(cellIdx);
                const isHintStart = hintedCells.start === cellIdx;
                const isHinted = hintedCells.set.has(cellIdx);

                return (
                  <div key={cellIdx} className={styles.cellWrap} role="gridcell">
                    <button
                      type="button"
                      data-cell-idx={cellIdx}
                      disabled={Boolean(lockedKind)}
                      onPointerDown={() => handleCellPointerDown(cellIdx)}
                      aria-label={`Row ${Math.floor(cellIdx / COLS) + 1} Column ${
                        (cellIdx % COLS) + 1
                      } letter ${letter}${lockedKind ? ` (${lockedKind})` : ""}`}
                      className={`${styles.cellBtn} ${
                        lockedKind === "spangram"
                          ? styles.cellSpangram
                          : lockedKind === "theme"
                            ? styles.cellTheme
                            : isSelected
                              ? styles.cellSelected
                              : isHintStart
                                ? styles.cellHintStart
                                : isHinted
                                  ? styles.cellHinted
                                  : ""
                      }`}
                    >
                      {letter}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.boardActions}>
            <button
              type="button"
              onClick={() => submitPath(selected)}
              disabled={selected.length < 4 || isBoardComplete}
              className={styles.submitBtn}
            >
              Submit Word
            </button>
            <button
              type="button"
              onClick={() => setSelected([])}
              disabled={selected.length === 0}
              className={styles.clearBtn}
            >
              Clear
            </button>
          </div>
        </div>

        {/* Right: Stats, Hint Meter, Found Words & Next Board */}
        <div className={styles.sidePane}>
          <div className={styles.statsRow}>
            <div className={styles.statTile}>
              <span className={styles.statVal}>{stats.solved}</span>
              <span className={styles.statLabel}>Solved</span>
            </div>
            <div className={styles.statTile}>
              <span className={styles.statVal}>{stats.streak}</span>
              <span className={styles.statLabel}>Streak</span>
            </div>
            <div className={styles.statTile}>
              <span className={styles.statVal}>{stats.zeroHintWins}</span>
              <span className={styles.statLabel}>No-Hint</span>
            </div>
            <div className={styles.statTile}>
              <span className={styles.statVal}>{stats.spangramFirst}</span>
              <span className={styles.statLabel}>Span 1st</span>
            </div>
          </div>

          {isBoardComplete && (
            <div className={styles.winBanner}>
              Board Solved! {puzzle.words.length} theme words + Spangram{" "}
              <strong>{puzzle.spangram}</strong>
            </div>
          )}

          {/* Hint Meter */}
          <div className={styles.hintCard}>
            <div className={styles.hintTop}>
              <span className={styles.hintHeading}>Hint Meter (3 Extra Words)</span>
              <span className={styles.hintCount}>
                {hintsAvailable > 0 ? `${hintsAvailable} Ready` : `${meterProgress} / 3`}
              </span>
            </div>
            <div className={styles.meterTrack} aria-hidden="true">
              {[0, 1, 2].map((pip) => (
                <span
                  key={pip}
                  className={`${styles.meterPip} ${
                    hintsAvailable > 0 || pip < meterProgress ? styles.meterPipFilled : ""
                  }`}
                />
              ))}
            </div>
            <div className={styles.hintActionsRow}>
              <button
                type="button"
                onClick={handleUseHint}
                disabled={isBoardComplete}
                className={styles.hintBtn}
              >
                {activeHintWord && hintStage === 1
                  ? "Show Start Letter (Free)"
                  : hintsAvailable > 0
                    ? `Use Hint (${hintsAvailable})`
                    : "Charge Hint (0 Ready)"}
              </button>
            </div>
            <p className={styles.hintSub}>
              Every 3 valid non-theme words (4+ letters) unlock 1 hint. Tap twice on an active hint
              to mark its starting letter.
            </p>
          </div>

          {/* Found Words Progress */}
          <div className={styles.progressCard}>
            <div className={styles.progressHeader}>
              <span className={styles.progressTitle}>
                Theme Words: {foundWords.length} / {puzzle.words.length}
              </span>
              <span
                className={`${styles.spangramStatus} ${
                  spangramFound ? styles.spangramFoundBadge : ""
                }`}
              >
                {spangramFound ? "Spangram Found" : "Spangram Hidden"}
              </span>
            </div>
            <div className={styles.foundList}>
              {spangramFound && (
                <span className={`${styles.foundChip} ${styles.foundChipGold}`}>
                  {puzzle.spangram}
                </span>
              )}
              {foundWords.map((w) => (
                <span key={w} className={styles.foundChip}>
                  {w}
                </span>
              ))}
              {!spangramFound && foundWords.length === 0 && (
                <span className={styles.foundPlaceholder}>
                  Find theme words &amp; the golden edge-to-edge Spangram.
                </span>
              )}
            </div>
          </div>

          <div className={styles.ctaGroup}>
            <button
              type="button"
              onClick={() => pickNextBoard()}
              className={styles.nextFullBtn}
            >
              Next Unplayed Board →
            </button>
            {isBoardComplete && (
              <button
                type="button"
                onClick={handleCopyEmoji}
                className={styles.shareBtn}
              >
                {shareCopied ? "Copied Emoji Grid!" : "Copy Emoji Grid (🔵🟡💡)"}
              </button>
            )}
          </div>

          <div className={styles.footerLinks}>
            <Link href="/connections-unlimited">Play Connections Unlimited</Link>
            <Link href="/wordle-unlimited">Play Wordle Unlimited</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
