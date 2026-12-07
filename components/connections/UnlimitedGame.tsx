"use client";

import ConnectionsGame from "@/components/connections/ConnectionsGame";
import { getPuzzleDifficultyTier } from "@/lib/connections-insights";
import type { ConnectionsGroup, ConnectionsLevel, ConnectionsPuzzle } from "@/types/connections";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./unlimited/unlimited.module.css";

type DifficultyFilter = "all" | "easy" | "medium" | "hard";

interface UnlimitedGameProps {
  puzzles: ConnectionsPuzzle[];
  initialPuzzleId?: number;
}

const STORAGE_PLAYED_KEY = "connections_unlimited_played_v1";

const TIER_META: Record<ConnectionsLevel, { name: string; dot: string }> = {
  0: { name: "Yellow (Straightforward)", dot: "bg-yellow-400" },
  1: { name: "Green (Moderate)", dot: "bg-emerald-500" },
  2: { name: "Blue (Tricky)", dot: "bg-blue-500" },
  3: { name: "Purple (Wordplay)", dot: "bg-purple-500" },
};

function formatDate(date: string) {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getTier(puzzle: ConnectionsPuzzle): "easy" | "medium" | "hard" {
  return getPuzzleDifficultyTier(puzzle).tier.toLowerCase() as "easy" | "medium" | "hard";
}

export default function UnlimitedGame({ puzzles, initialPuzzleId }: UnlimitedGameProps) {
  const initialIndex = useMemo(() => {
    if (initialPuzzleId) {
      const idx = puzzles.findIndex((p) => p.id === initialPuzzleId);
      if (idx >= 0) return idx;
    }
    return 0;
  }, [puzzles, initialPuzzleId]);

  const [currentPuzzle, setCurrentPuzzle] = useState<ConnectionsPuzzle>(puzzles[initialIndex]);
  const [boardInstance, setBoardInstance] = useState(0);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [relaxedLives, setRelaxedLives] = useState(false);
  const [unplayedOnly, setUnplayedOnly] = useState(true);
  const [playedIds, setPlayedIds] = useState<number[]>([]);
  const [sessionWon, setSessionWon] = useState(0);
  const [sessionStreak, setSessionStreak] = useState(0);
  const [jumpInput, setJumpInput] = useState("");
  const [jumpError, setJumpError] = useState("");
  const [revealedHints, setRevealedHints] = useState<Record<number, number>>({});
  const countedInstanceRef = useRef<number>(-1);

  // Hydrate locally saved played board IDs
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_PLAYED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setPlayedIds(parsed.filter((n): n is number => typeof n === "number"));
        }
      }
    } catch {
      // Ignore storage access errors in private mode
    }
  }, []);

  const persistPlayed = useCallback((id: number) => {
    setPlayedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_PLAYED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota / privacy blocks
      }
      return next;
    });
  }, []);

  const filteredPool = useMemo(() => {
    if (difficulty === "all") return puzzles;
    return puzzles.filter((p) => getTier(p) === difficulty);
  }, [puzzles, difficulty]);

  const unplayedCount = useMemo(() => {
    const playedSet = new Set(playedIds);
    return puzzles.filter((p) => !playedSet.has(p.id)).length;
  }, [puzzles, playedIds]);

  const loadPuzzle = useCallback((puzzle: ConnectionsPuzzle) => {
    setCurrentPuzzle(puzzle);
    setBoardInstance((n) => n + 1);
    setRevealedHints({});
    setJumpError("");
  }, []);

  const pickNextBoard = useCallback(
    (targetDifficulty: DifficultyFilter = difficulty) => {
      const pool =
        targetDifficulty === "all"
          ? puzzles
          : puzzles.filter((p) => getTier(p) === targetDifficulty);

      const playedSet = new Set(playedIds);
      const preferred = unplayedOnly
        ? pool.filter((p) => !playedSet.has(p.id) && p.id !== currentPuzzle.id)
        : pool.filter((p) => p.id !== currentPuzzle.id);

      const candidates = preferred.length > 0 ? preferred : pool.filter((p) => p.id !== currentPuzzle.id);
      const next = candidates.length > 0
        ? candidates[Math.floor(Math.random() * candidates.length)]
        : pool[0];

      if (next) loadPuzzle(next);
    },
    [difficulty, puzzles, playedIds, unplayedOnly, currentPuzzle.id, loadPuzzle]
  );

  const handleDifficultyChange = useCallback(
    (nextTier: DifficultyFilter) => {
      setDifficulty(nextTier);
      pickNextBoard(nextTier);
    },
    [pickNextBoard]
  );

  const handleGuess = useCallback(
    (_group: ConnectionsGroup | null, status: "playing" | "won" | "lost") => {
      if (status === "playing") return;
      if (countedInstanceRef.current === boardInstance) return;
      countedInstanceRef.current = boardInstance;
      persistPlayed(currentPuzzle.id);
      if (status === "won") {
        setSessionWon((w) => w + 1);
        setSessionStreak((s) => s + 1);
      } else {
        setSessionStreak(0);
      }
    },
    [boardInstance, currentPuzzle.id, persistPlayed]
  );

  const handleJump = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const num = Number(jumpInput.trim().replace(/^#/, ""));
      if (!Number.isInteger(num) || num < 1) {
        setJumpError("Enter a valid puzzle number.");
        return;
      }
      const found = puzzles.find((p) => p.id === num);
      if (!found) {
        setJumpError(`Board #${num} is unavailable (image-only or out of range).`);
        return;
      }
      loadPuzzle(found);
      setJumpInput("");
    },
    [jumpInput, puzzles, loadPuzzle]
  );

  const handleResetProgress = useCallback(() => {
    setPlayedIds([]);
    try {
      window.localStorage.removeItem(STORAGE_PLAYED_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const currentTier = getTier(currentPuzzle);
  const tierClass =
    currentTier === "easy"
      ? styles.tierEasy
      : currentTier === "hard"
        ? styles.tierHard
        : styles.tierMedium;

  return (
    <section id="unlimited-board" className={styles.shell} aria-label="Play NYT Connections Unlimited board">
      {/* Top Bar */}
      <div className={styles.topbar}>
        <div className={styles.boardMeta}>
          <h2>Puzzle #{currentPuzzle.id}</h2>
          <span className={styles.dateTag}>{formatDate(currentPuzzle.date)}</span>
          <span className={`${styles.tierPill} ${tierClass}`}>{currentTier}</span>
        </div>

        <div className={styles.modeControls}>
          <div className={styles.lifeSwitch} role="group" aria-label="Mistake allowance mode">
            <button
              type="button"
              aria-pressed={!relaxedLives}
              onClick={() => setRelaxedLives(false)}
            >
              Standard (4 Lives)
            </button>
            <button
              type="button"
              aria-pressed={relaxedLives}
              onClick={() => setRelaxedLives(true)}
            >
              Relaxed (∞ Lives)
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className={styles.gridLayout}>
        {/* Left: Real Playable 4x4 Board */}
        <div className={styles.boardPane}>
          <ConnectionsGame
            key={`${currentPuzzle.id}-${boardInstance}`}
            groups={currentPuzzle.answers}
            unlimitedLives={relaxedLives}
            onGuess={handleGuess}
            nextBoardAction={{
              label: unplayedOnly ? "Next Unplayed Board →" : "Next Random Board →",
              onClick: () => pickNextBoard(),
            }}
          />
        </div>

        {/* Right: Endless Session Controls */}
        <aside className={styles.sidePane} aria-label="Connections Unlimited controls">
          <div className={styles.statsRow}>
            <div className={styles.statBox}>
              <strong>{sessionStreak}</strong>
              <span>Streak</span>
            </div>
            <div className={styles.statBox}>
              <strong>{sessionWon}</strong>
              <span>Session Wins</span>
            </div>
            <div className={styles.statBox}>
              <strong>{playedIds.length}</strong>
              <span>Solved / {puzzles.length}</span>
            </div>
          </div>

          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>Difficulty Pool ({filteredPool.length} boards)</span>
            <div className={styles.filterPills} role="group" aria-label="Filter boards by difficulty">
              {(["all", "easy", "medium", "hard"] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  aria-pressed={difficulty === level}
                  onClick={() => handleDifficultyChange(level)}
                >
                  {level === "all" ? "All" : level[0].toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.checkRow}>
            <label>
              <input
                type="checkbox"
                checked={unplayedOnly}
                onChange={(e) => setUnplayedOnly(e.target.checked)}
              />
              <span>Unplayed only ({unplayedCount} left)</span>
            </label>
          </div>

          <button
            type="button"
            className={styles.nextButton}
            onClick={() => pickNextBoard()}
          >
            {unplayedOnly ? "Deal Next Unplayed Board →" : "Deal Random Board →"}
          </button>

          <form onSubmit={handleJump} className={styles.controlGroup}>
            <label htmlFor="unlimited-jump" className={styles.controlLabel}>
              Jump to Puzzle # (1–{puzzles[0]?.id ?? 1274})
            </label>
            <div className={styles.jumpForm}>
              <input
                id="unlimited-jump"
                type="text"
                inputMode="numeric"
                placeholder="e.g. 500"
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
              />
              <button type="submit">Go</button>
            </div>
            {jumpError && <p className="text-xs text-red-600 dark:text-red-400">{jumpError}</p>}
          </form>

          {/* Collapsed Spoiler-Free Progressive Hints */}
          <details className={styles.hintDrawer}>
            <summary>
              <span>Spoiler-Free Hints (Puzzle #{currentPuzzle.id})</span>
              <span aria-hidden="true">▾</span>
            </summary>
            <div className={styles.hintList}>
              {currentPuzzle.answers.map((group) => {
                const step = revealedHints[group.level] ?? 0;
                const meta = TIER_META[group.level];
                return (
                  <div key={group.level} className={styles.hintItem}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
                        {meta.name}
                      </span>
                      {step < 2 && (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedHints((prev) => ({
                              ...prev,
                              [group.level]: (prev[group.level] ?? 0) + 1,
                            }))
                          }
                        >
                          {step === 0 ? "Show 1 word" : "Reveal category"}
                        </button>
                      )}
                    </div>
                    {step >= 1 && (
                      <p className="mt-1 text-muted-foreground">
                        Starter word: <strong className="text-foreground">{group.members[0]}</strong>
                      </p>
                    )}
                    {step >= 2 && (
                      <p className="mt-0.5 text-foreground font-semibold">
                        {group.group}: {group.members.join(", ")}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </details>

          <div className={styles.footerLinks}>
            <Link href={`/connections-hint/${currentPuzzle.date}`}>
              Full review for #{currentPuzzle.id}
            </Link>
            {playedIds.length > 0 && (
              <button type="button" onClick={handleResetProgress}>
                Reset played ({playedIds.length})
              </button>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
