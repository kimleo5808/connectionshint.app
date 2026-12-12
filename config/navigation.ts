export interface NavLinkItem {
  name: string;
  href: string;
  description?: string;
  accent?: "purple" | "green" | "gold";
}

export const FEATURED_UNLIMITED_LINKS: NavLinkItem[] = [
  {
    name: "Connections Unlimited",
    href: "/connections-unlimited",
    description: "1,275+ real archived 4×4 boards & relaxed lives",
    accent: "purple",
  },
  {
    name: "Wordle Unlimited",
    href: "/wordle-unlimited",
    description: "Endless 4 to 11-letter grids, Hard Mode & links",
    accent: "green",
  },
  {
    name: "Strands Unlimited",
    href: "/strands-unlimited",
    description: "36 handcrafted 6×8 boards & golden Spangrams",
    accent: "gold",
  },
];

export const PRACTICE_VARIANT_LINKS: NavLinkItem[] = [
  { name: "Connections Practice", href: "/connections-practice" },
  { name: "Sports Edition", href: "/connections-sports-edition" },
  { name: "Mini Connections", href: "/mini-connections" },
  { name: "Timed Connections", href: "/timed-connections" },
  { name: "Emoji Connections", href: "/emoji-connections" },
  { name: "Connections for Kids", href: "/connections-for-kids" },
  { name: "Reverse Rainbow", href: "/connections-reverse-rainbow" },
  { name: "Purple Groups Drill", href: "/connections-practice/purple-groups" },
  { name: "Printable Puzzles", href: "/connections-printable" },
  { name: "Sports Archive", href: "/connections-sports-edition/archive" },
];

export const TOOL_LINKS: NavLinkItem[] = [
  {
    name: "Puzzle Maker",
    href: "/connections-maker",
    description: "Create & share custom 4×4 Connections boards",
  },
  {
    name: "Connections Solver",
    href: "/connections-solver",
    description: "Interactive helper for tricky 16-word grids",
  },
  {
    name: "Word Finder",
    href: "/connections-word-finder",
    description: "Search any tile across the full archive",
  },
  {
    name: "Connections Scratchpad",
    href: "/connections-scratchpad",
    description: "Drag & group tiles without spoilers",
  },
  {
    name: "Result Grid Analyzer",
    href: "/connections-results",
    description: "Analyze solve order & near-miss swaps",
  },
  {
    name: "Printable Puzzles",
    href: "/connections-printable",
    description: "Clean printable sheets for offline play",
  },
];

export const GUIDE_LINKS: NavLinkItem[] = [
  { name: "All Strategy Guides", href: "/guides" },
  { name: "Category Types Guide", href: "/guides/category-types" },
  { name: "How to Play Connections", href: "/how-to-play-connections" },
  { name: "Connections Categories", href: "/connections-categories" },
  { name: "Category Patterns", href: "/connections-patterns" },
  { name: "Most Common Words", href: "/most-common-connections-words" },
  { name: "Difficulty & Stats", href: "/connections-difficulty" },
  { name: "Connections vs Wordle", href: "/connections-vs-wordle" },
  { name: "Connections FAQ", href: "/connections-hint-faq" },
];
