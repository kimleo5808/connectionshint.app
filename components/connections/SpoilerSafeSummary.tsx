import { firstClue } from "@/data/connections/editorial";
import { formatPatternLabel, getGroupPattern } from "@/lib/connections-insights";
import type { ConnectionsPuzzle } from "@/types/connections";
import { ChevronRight } from "lucide-react";

const LEVEL_NAMES = ["Yellow", "Green", "Blue", "Purple"] as const;
const LEVEL_DOTS = [
  "bg-yellow-400",
  "bg-emerald-500",
  "bg-blue-500",
  "bg-purple-500",
] as const;

interface SpoilerSafeSummaryProps {
  puzzle: ConnectionsPuzzle;
  heading: string;
  summaryText: string;
  introText: string;
}

/**
 * Native <details> summary rendered on the server so search crawlers and
 * no-JS visitors can read the day's category clues and complete answers
 * without spoiling human players before they choose to expand it.
 */
export function SpoilerSafeSummary({
  puzzle,
  heading,
  summaryText,
  introText,
}: SpoilerSafeSummaryProps) {
  const sorted = [...puzzle.answers].sort((a, b) => a.level - b.level);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="font-heading text-xl font-bold text-foreground">
        {heading}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">{introText}</p>
      <details className="group mt-4 rounded-xl border border-border bg-background/60 p-4">
        <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          <span>{summaryText}</span>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90" />
        </summary>
        <div className="mt-4 space-y-3 border-t border-border pt-4">
          {sorted.map((group) => {
            const levelName = LEVEL_NAMES[group.level] ?? "Yellow";
            const dotClass = LEVEL_DOTS[group.level] ?? LEVEL_DOTS[0];
            const pattern = formatPatternLabel(getGroupPattern(group));
            const clue = firstClue(puzzle.date, group);

            return (
              <div
                key={group.level}
                className="rounded-lg border border-border bg-card p-3.5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass}`} />
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {levelName} · {pattern}
                  </span>
                  <h3 className="text-sm font-bold text-foreground">
                    {group.group}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Clue: {clue}
                </p>
                <p className="mt-1.5 font-mono text-xs font-bold tracking-wide text-foreground">
                  {group.members.join(" · ")}
                </p>
              </div>
            );
          })}
        </div>
      </details>
    </section>
  );
}
