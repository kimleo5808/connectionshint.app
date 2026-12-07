"use client";

import ConnectionsGame from "@/components/connections/ConnectionsGame";
import { HintCardList } from "@/components/connections/HintCard";
import type { ConnectionsPuzzle } from "@/types/connections";
import {
  ArrowRight,
  ChevronDown,
  Eye,
  EyeOff,
  Gamepad2,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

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

interface TodayWorkspaceProps {
  puzzle: ConnectionsPuzzle;
  formattedDate: string;
  isToday: boolean;
}

export function TodayWorkspace({
  puzzle,
  formattedDate,
  isToday,
}: TodayWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<"play" | "hints">("play");
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  const sortedAnswers = [...puzzle.answers].sort((a, b) => a.level - b.level);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Mobile switcher: both panels stay mounted so game progress is never lost */}
      <div
        role="tablist"
        aria-label="Today's puzzle view"
        className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-muted/70 p-1 lg:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "play"}
          onClick={() => setActiveTab("play")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-all ${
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
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-all ${
            activeTab === "hints"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Lightbulb className="h-4 w-4 text-amber-500" />
          Progressive Hints
        </button>
      </div>

      {/* Desktop 2-column workspace: equal-height stretched cards */}
      <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left panel: Playable 4x4 Connections Board */}
        <div
          className={`${
            activeTab === "play" ? "flex" : "hidden lg:flex"
          } flex-col rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6`}
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
                <Gamepad2 className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-foreground sm:text-lg">
                  {isToday
                    ? "Play Today's Connections Board"
                    : "Play Latest Connections Board"}
                </h2>
                <p className="text-xs text-muted-foreground">
                  Puzzle #{puzzle.id} &middot; {formattedDate}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("hints")}
              className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-300 lg:hidden"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              Stuck? Hints
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-center">
            <ConnectionsGame groups={puzzle.answers} />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-muted-foreground">
            <span>Select 4 words that share a hidden connection.</span>
            <div className="flex items-center gap-3">
              <Link
                href="/connections-scratchpad"
                className="font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400"
              >
                Open Scratchpad
              </Link>
              <span aria-hidden="true" className="text-border">
                |
              </span>
              <Link
                href="/connections-practice"
                className="font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400"
              >
                More Boards
              </Link>
            </div>
          </div>
        </div>

        {/* Right panel: Spoiler-Free Progressive Hints + Collapsible Answers */}
        <div
          className={`${
            activeTab === "hints" ? "flex" : "hidden lg:flex"
          } flex-col rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6`}
        >
          <div className="mb-5 flex items-center justify-between gap-2 border-b border-border pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                <Lightbulb className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-foreground sm:text-lg">
                  Connections Hint Today
                </h2>
                <p className="text-xs text-muted-foreground">
                  Tap any color for a spoiler-free Connections hint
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
            <HintCardList date={puzzle.date} groups={puzzle.answers} />

            {/* Collapsible full answers with explicit toggle */}
            <div className="mt-4">
              <button
                type="button"
                aria-expanded={showAllAnswers}
                onClick={() => setShowAllAnswers((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl border border-dashed border-border bg-muted/30 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-blue-400 hover:bg-muted/60"
              >
                <span className="inline-flex items-center gap-2">
                  {showAllAnswers ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  )}
                  {showAllAnswers
                    ? "Hide All 4 Answers"
                    : "Reveal All 4 Answers (Spoiler)"}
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

          {/* Matching footer row aligned with left card */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
              Full Connections hint today &amp; trap alert?
            </span>
            <Link
              href="/connections-hint-today"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400"
            >
              Today&apos;s Full Page
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
