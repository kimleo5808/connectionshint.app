"use client";

import type { ConnectionsGroup, ConnectionsPuzzle } from "@/types/connections";
import { useCallback, useMemo, useRef, useState } from "react";
import ConnectionsGame from "./ConnectionsGame";
import { HintCardList } from "./HintCard";
import {
  ArrowRight,
  ChevronDown,
  Dices,
  Eye,
  EyeOff,
  Flame,
  Gamepad2,
  Lightbulb,
  RotateCw,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import Link from "next/link";

export type PracticeDifficulty = "random" | "easy" | "medium" | "hard";

interface PracticeGameProps {
  /** All puzzles, newest-first, pre-sorted by the server */
  puzzles: ConnectionsPuzzle[];
}

function classifyPuzzle(
  puzzle: ConnectionsPuzzle
): "easy" | "medium" | "hard" {
  const groups = puzzle.answers;
  let specialCount = 0;
  for (const group of groups) {
    const label = group.group.toUpperCase();
    if (label.includes("___") || label.includes("...")) {
      specialCount += 2;
    } else if (
      [
        "PALINDROME",
        "ANAGRAM",
        "HOMOPHONE",
        "RHYME",
        "PREFIX",
        "SUFFIX",
        "STARTS WITH",
        "ENDS WITH",
        "BEFORE",
        "AFTER",
        "HIDDEN",
        "SPELL",
        "LETTER",
        "ABBREVIATION",
      ].some((t) => label.includes(t))
    ) {
      specialCount += 2;
    } else if (
      ["PARTS OF", "TYPES OF", "KINDS OF", "THINGS"].some((t) =>
        label.includes(t)
      )
    ) {
      specialCount += 1;
    }
  }

  if (specialCount >= 3) return "hard";
  if (specialCount >= 1) return "medium";
  return "easy";
}

const DIFFICULTY_CONFIG = {
  random: {
    label: "Random",
    icon: Dices,
    active:
      "border-blue-500 bg-blue-600 text-white shadow-sm dark:border-blue-500 dark:bg-blue-600",
    idle: "border-border bg-card text-foreground hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400",
    badge:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  },
  easy: {
    label: "Easy",
    icon: Target,
    active:
      "border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-600",
    idle: "border-border bg-card text-foreground hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-400",
    badge:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  },
  medium: {
    label: "Medium",
    icon: Zap,
    active:
      "border-amber-500 bg-amber-500 text-white shadow-sm dark:border-amber-500 dark:bg-amber-600",
    idle: "border-border bg-card text-foreground hover:border-amber-400 hover:text-amber-700 dark:hover:text-amber-400",
    badge:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  },
  hard: {
    label: "Hard",
    icon: Flame,
    active:
      "border-rose-600 bg-rose-600 text-white shadow-sm dark:border-rose-500 dark:bg-rose-600",
    idle: "border-border bg-card text-foreground hover:border-rose-400 hover:text-rose-700 dark:hover:text-rose-400",
    badge:
      "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  },
} as const;

const ANSWER_STYLES: Record<number, { bg: string; text: string }> = {
  0: {
    bg: "bg-yellow-400/90 dark:bg-yellow-500/90",
    text: "text-yellow-950",
  },
  1: {
    bg: "bg-emerald-400/90 dark:bg-emerald-500/90",
    text: "text-emerald-950",
  },
  2: {
    bg: "bg-blue-400/90 dark:bg-blue-500/90",
    text: "text-blue-950",
  },
  3: {
    bg: "bg-purple-400/90 dark:bg-purple-500/90",
    text: "text-purple-950",
  },
};

export default function PracticeGame({ puzzles }: PracticeGameProps) {
  const classified = useMemo(() => {
    const easy: ConnectionsPuzzle[] = [];
    const medium: ConnectionsPuzzle[] = [];
    const hard: ConnectionsPuzzle[] = [];

    for (const puzzle of puzzles) {
      const level = classifyPuzzle(puzzle);
      if (level === "easy") easy.push(puzzle);
      else if (level === "medium") medium.push(puzzle);
      else hard.push(puzzle);
    }

    return { random: puzzles, easy, medium, hard };
  }, [puzzles]);

  // Deterministic initial board so SSR & hydration match cleanly and the 4x4 board is playable immediately above the fold
  const [difficulty, setDifficulty] = useState<PracticeDifficulty>("random");
  const [currentPuzzle, setCurrentPuzzle] = useState<ConnectionsPuzzle | null>(
    () => puzzles[0] ?? null
  );
  const [boardInstance, setBoardInstance] = useState(0);
  const [activeTab, setActiveTab] = useState<"play" | "hints">("play");
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [gamesCompleted, setGamesCompleted] = useState(0);
  const [gamesWon, setGamesWon] = useState(0);
  const finishedInstanceRef = useRef<number | null>(null);

  const pickNextFromPool = useCallback(
    (diff: PracticeDifficulty, excludeDate?: string) => {
      const pool = classified[diff];
      if (pool.length === 0) return;
      const candidates =
        pool.length > 1 && excludeDate
          ? pool.filter((p) => p.date !== excludeDate)
          : pool;
      const idx = Math.floor(Math.random() * candidates.length);
      setCurrentPuzzle(candidates[idx]);
      setBoardInstance((n) => n + 1);
      setShowAllAnswers(false);
    },
    [classified]
  );

  const handleSelectDifficulty = useCallback(
    (diff: PracticeDifficulty) => {
      setDifficulty(diff);
      pickNextFromPool(diff, currentPuzzle?.date);
    },
    [pickNextFromPool, currentPuzzle?.date]
  );

  const handleNextPuzzle = useCallback(() => {
    pickNextFromPool(difficulty, currentPuzzle?.date);
  }, [pickNextFromPool, difficulty, currentPuzzle?.date]);

  const handleGuess = useCallback(
    (_group: ConnectionsGroup | null, status: "playing" | "won" | "lost") => {
      if (status === "playing") return;
      if (finishedInstanceRef.current === boardInstance) return;
      finishedInstanceRef.current = boardInstance;
      setGamesCompleted((prev) => prev + 1);
      if (status === "won") {
        setGamesWon((prev) => prev + 1);
      }
    },
    [boardInstance]
  );

  if (!currentPuzzle) {
    return null;
  }

  const currentTier = classifyPuzzle(currentPuzzle);
  const sortedAnswers = [...currentPuzzle.answers].sort(
    (a, b) => a.level - b.level
  );
  const winRate =
    gamesCompleted > 0 ? Math.round((gamesWon / gamesCompleted) * 100) : 0;

  return (
    <div className="w-full space-y-4">
      {/* Top difficulty & session bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Practice difficulty filter"
        >
          {(
            Object.entries(DIFFICULTY_CONFIG) as [
              PracticeDifficulty,
              (typeof DIFFICULTY_CONFIG)[PracticeDifficulty],
            ][]
          ).map(([key, config]) => {
            const Icon = config.icon;
            const isActive = difficulty === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectDifficulty(key)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                  isActive ? config.active : config.idle
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{config.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {classified[key].length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-1.5 text-xs text-muted-foreground">
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            <span>
              <strong className="text-foreground">{gamesWon}</strong>/
              {gamesCompleted} won
              {gamesCompleted > 0 ? ` (${winRate}%)` : ""}
            </span>
          </div>
          <button
            type="button"
            onClick={handleNextPuzzle}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-700 cursor-pointer sm:text-sm"
          >
            <RotateCw className="h-3.5 w-3.5" />
            New Board
          </button>
        </div>
      </div>

      {/* Mobile switcher */}
      <div
        role="tablist"
        aria-label="Practice workspace view"
        className="grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-muted/70 p-1 lg:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "play"}
          onClick={() => setActiveTab("play")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
            activeTab === "play"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Gamepad2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          Play Board
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "hints"}
          onClick={() => setActiveTab("hints")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
            activeTab === "hints"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Lightbulb className="h-4 w-4 text-amber-500" />
          Practice Hints
        </button>
      </div>

      {/* Equal-height 2-column playable workspace */}
      <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Real Playable 4x4 Connections Board */}
        <div
          className={`${
            activeTab === "play" ? "flex" : "hidden lg:flex"
          } flex-col rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6`}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
                <Gamepad2 className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-foreground sm:text-lg">
                  Play Connections Unlimited &middot; Puzzle #{currentPuzzle.id}
                </h2>
                <p className="text-xs text-muted-foreground">
                  Archive date: {currentPuzzle.date}
                </p>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${DIFFICULTY_CONFIG[currentTier].badge}`}
            >
              {currentTier}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center">
            <ConnectionsGame
              key={`${currentPuzzle.date}-${boardInstance}`}
              groups={currentPuzzle.answers}
              onGuess={handleGuess}
              onReplay={handleNextPuzzle}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-muted-foreground">
            <span>Select 4 connected words or deal a fresh board anytime.</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleNextPuzzle}
                className="font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 cursor-pointer"
              >
                Skip to Next
              </button>
              <span aria-hidden="true" className="text-border">
                |
              </span>
              <Link
                href={`/connections-hint/${currentPuzzle.date}`}
                className="font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400"
              >
                Full Review
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Progressive Hints for Current Practice Board */}
        <div
          className={`${
            activeTab === "hints" ? "flex" : "hidden lg:flex"
          } flex-col rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6`}
        >
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-border pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                <Lightbulb className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-foreground sm:text-lg">
                  Practice Board Hints
                </h2>
                <p className="text-xs text-muted-foreground">
                  Spoiler-free clues for Puzzle #{currentPuzzle.id}
                </p>
              </div>
            </div>
            <div
              className="hidden items-center gap-1 sm:flex"
              aria-hidden="true"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
            </div>
          </div>

          <div className="flex flex-1 flex-col">
            <HintCardList
              key={`hints-${currentPuzzle.date}-${boardInstance}`}
              date={currentPuzzle.date}
              groups={currentPuzzle.answers}
            />

            <div className="mt-4">
              <button
                type="button"
                aria-expanded={showAllAnswers}
                onClick={() => setShowAllAnswers((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl border border-dashed border-border bg-muted/30 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-blue-400 hover:bg-muted/60 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  {showAllAnswers ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  )}
                  {showAllAnswers
                    ? "Hide Board Answers"
                    : "Reveal Board Answers (Spoiler)"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    showAllAnswers ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showAllAnswers && (
                <div className="mt-3 space-y-2">
                  {sortedAnswers.map((group) => {
                    const style =
                      ANSWER_STYLES[group.level] || ANSWER_STYLES[0];
                    return (
                      <div
                        key={group.level}
                        className={`rounded-lg px-3.5 py-2.5 text-center ${style.bg} ${style.text}`}
                      >
                        <p className="text-[11px] font-bold uppercase tracking-wider opacity-85">
                          {group.group}
                        </p>
                        <p className="mt-0.5 text-xs font-bold sm:text-sm">
                          {group.members.join(", ")}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-muted-foreground">
            <span>Want to play today&apos;s live edition?</span>
            <Link
              href="/connections-hint-today"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400"
            >
              Today&apos;s Hint Page
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
