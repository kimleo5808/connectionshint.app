"use client";

import {
  FEATURED_UNLIMITED_LINKS,
  GUIDE_LINKS,
  PRACTICE_VARIANT_LINKS,
  TOOL_LINKS,
} from "@/config/navigation";
import { Link as I18nLink, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { ChevronDown, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type MenuKey = "unlimited" | "tools" | "guides" | null;

const ACCENT_DOT: Record<string, string> = {
  purple: "bg-violet-400",
  green: "bg-emerald-400",
  gold: "bg-amber-400",
};

const HeaderLinks = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const isUnlimitedActive =
    FEATURED_UNLIMITED_LINKS.some((l) => pathname === l.href) ||
    PRACTICE_VARIANT_LINKS.some((l) => pathname === l.href);
  const isToolsActive = TOOL_LINKS.some((l) => pathname === l.href);
  const isGuidesActive =
    GUIDE_LINKS.some((l) => pathname === l.href) ||
    pathname.startsWith("/guides/");

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  return (
    <div
      ref={navRef}
      className="hidden lg:flex flex-row items-center gap-x-1 text-sm font-medium"
    >
      {/* 1. Today's Hints */}
      <I18nLink
        href="/connections-hint-today"
        className={cn(
          "whitespace-nowrap rounded-lg px-3 py-2 flex items-center gap-1.5 text-slate-200 transition-colors hover:bg-slate-800 hover:text-white",
          pathname === "/connections-hint-today" &&
            "font-semibold bg-slate-800 text-white"
        )}
      >
        Today&rsquo;s Hints
      </I18nLink>

      {/* 1b. Practice Mode (Top-level link for our highest-engagement hub) */}
      <I18nLink
        href="/connections-practice"
        className={cn(
          "whitespace-nowrap rounded-lg px-3 py-2 flex items-center gap-1.5 text-slate-200 transition-colors hover:bg-slate-800 hover:text-white",
          pathname === "/connections-practice" &&
            "font-semibold bg-slate-800 text-white"
        )}
      >
        Practice Mode
      </I18nLink>

      {/* 2. Unlimited Games (Dual-Column SSR Dropdown) */}
      <div
        className="relative"
        onMouseEnter={() => setOpenMenu("unlimited")}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <button
          type="button"
          aria-expanded={openMenu === "unlimited"}
          aria-haspopup="true"
          onClick={() =>
            setOpenMenu((prev) => (prev === "unlimited" ? null : "unlimited"))
          }
          className={cn(
            "whitespace-nowrap rounded-lg px-3 py-2 flex items-center gap-1.5 transition-colors border",
            isUnlimitedActive || openMenu === "unlimited"
              ? "bg-blue-600/20 border-blue-400/40 text-white font-semibold"
              : "border-slate-700/80 bg-slate-800/70 text-slate-100 hover:bg-slate-800 hover:border-slate-600 hover:text-white"
          )}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          Unlimited Games
          <ChevronDown
            className={cn(
              "w-3.5 h-3.5 text-slate-400 transition-transform duration-150",
              openMenu === "unlimited" && "rotate-180 text-white"
            )}
          />
        </button>

        {/* SSR-rendered dropdown for crawlability + hover bridge */}
        <div
          className={cn(
            "absolute left-0 top-full pt-2 w-[36rem] transition-all duration-150 z-50",
            openMenu === "unlimited"
              ? "opacity-100 visible translate-y-0 pointer-events-auto"
              : "opacity-0 invisible -translate-y-1 pointer-events-none"
          )}
        >
          <div className="rounded-xl border border-slate-700 bg-slate-900 shadow-2xl p-4 grid grid-cols-12 gap-4 backdrop-blur-md">
            {/* Left column: Featured Unlimited */}
            <div className="col-span-6 space-y-1.5">
              <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Featured Unlimited
              </div>
              {FEATURED_UNLIMITED_LINKS.map((item) => (
                <I18nLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className={cn(
                    "block rounded-lg p-2.5 transition-colors border border-transparent",
                    pathname === item.href
                      ? "bg-slate-800 border-slate-700 text-white"
                      : "hover:bg-slate-800/80 text-slate-200 hover:text-white"
                  )}
                >
                  <div className="flex items-center gap-2 font-semibold text-sm text-white">
                    <span
                      className={cn(
                        "w-2 h-2 rounded-full shrink-0",
                        ACCENT_DOT[item.accent ?? "purple"]
                      )}
                    />
                    {item.name}
                  </div>
                  {item.description && (
                    <p className="mt-0.5 pl-4 text-xs text-slate-400 leading-snug">
                      {item.description}
                    </p>
                  )}
                </I18nLink>
              ))}
            </div>

            {/* Right column: Practice & Variants */}
            <div className="col-span-6 border-l border-slate-800 pl-4">
              <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Practice &amp; Variants
              </div>
              <div className="grid grid-cols-1 gap-0.5">
                {PRACTICE_VARIANT_LINKS.map((item) => (
                  <I18nLink
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className={cn(
                      "rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
                      pathname === item.href
                        ? "bg-slate-800 text-white font-semibold"
                        : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                    )}
                  >
                    {item.name}
                  </I18nLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Tools Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setOpenMenu("tools")}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <button
          type="button"
          aria-expanded={openMenu === "tools"}
          aria-haspopup="true"
          onClick={() =>
            setOpenMenu((prev) => (prev === "tools" ? null : "tools"))
          }
          className={cn(
            "whitespace-nowrap rounded-lg px-3 py-2 flex items-center gap-1 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white",
            (isToolsActive || openMenu === "tools") &&
              "font-semibold bg-slate-800 text-white"
          )}
        >
          Tools
          <ChevronDown
            className={cn(
              "w-3.5 h-3.5 text-slate-400 transition-transform duration-150",
              openMenu === "tools" && "rotate-180 text-white"
            )}
          />
        </button>

        <div
          className={cn(
            "absolute left-0 top-full pt-2 w-72 transition-all duration-150 z-50",
            openMenu === "tools"
              ? "opacity-100 visible translate-y-0 pointer-events-auto"
              : "opacity-0 invisible -translate-y-1 pointer-events-none"
          )}
        >
          <div className="rounded-xl border border-slate-700 bg-slate-900 shadow-2xl p-2 space-y-0.5 backdrop-blur-md">
            {TOOL_LINKS.map((item) => (
              <I18nLink
                key={item.href}
                href={item.href}
                onClick={() => setOpenMenu(null)}
                className={cn(
                  "block rounded-lg px-3 py-2 transition-colors",
                  pathname === item.href
                    ? "bg-slate-800 text-white"
                    : "text-slate-200 hover:bg-slate-800/80 hover:text-white"
                )}
              >
                <span className="block text-sm font-semibold text-white">
                  {item.name}
                </span>
                {item.description && (
                  <span className="block text-xs text-slate-400">
                    {item.description}
                  </span>
                )}
              </I18nLink>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Guides Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setOpenMenu("guides")}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <button
          type="button"
          aria-expanded={openMenu === "guides"}
          aria-haspopup="true"
          onClick={() =>
            setOpenMenu((prev) => (prev === "guides" ? null : "guides"))
          }
          className={cn(
            "whitespace-nowrap rounded-lg px-3 py-2 flex items-center gap-1 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white",
            (isGuidesActive || openMenu === "guides") &&
              "font-semibold bg-slate-800 text-white"
          )}
        >
          Guides
          <ChevronDown
            className={cn(
              "w-3.5 h-3.5 text-slate-400 transition-transform duration-150",
              openMenu === "guides" && "rotate-180 text-white"
            )}
          />
        </button>

        <div
          className={cn(
            "absolute right-0 top-full pt-2 w-60 transition-all duration-150 z-50",
            openMenu === "guides"
              ? "opacity-100 visible translate-y-0 pointer-events-auto"
              : "opacity-0 invisible -translate-y-1 pointer-events-none"
          )}
        >
          <div className="rounded-xl border border-slate-700 bg-slate-900 shadow-2xl p-2 space-y-0.5 backdrop-blur-md">
            {GUIDE_LINKS.map((item) => (
              <I18nLink
                key={item.href}
                href={item.href}
                onClick={() => setOpenMenu(null)}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm transition-colors",
                  pathname === item.href
                    ? "bg-slate-800 text-white font-semibold"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                )}
              >
                {item.name}
              </I18nLink>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Archive */}
      <I18nLink
        href="/connections-hint"
        className={cn(
          "whitespace-nowrap rounded-lg px-3 py-2 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white",
          pathname === "/connections-hint" &&
            "font-semibold bg-slate-800 text-white"
        )}
      >
        Archive
      </I18nLink>
    </div>
  );
};

export default HeaderLinks;
