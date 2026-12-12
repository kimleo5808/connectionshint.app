"use client";

import { ThemeToggle } from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  FEATURED_UNLIMITED_LINKS,
  GUIDE_LINKS,
  PRACTICE_VARIANT_LINKS,
  TOOL_LINKS,
} from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Link as I18nLink, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";

export default function MobileMenu() {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 lg:hidden">
      <ThemeToggle />
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Open navigation menu"
          className="p-2 text-slate-300 hover:text-white"
        >
          <Menu className="h-5 w-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-72 max-h-[82vh] overflow-y-auto"
        >
          <DropdownMenuLabel>
            <I18nLink
              href="/"
              prefetch={true}
              className="flex items-center space-x-2 font-bold"
            >
              <span className="font-heading text-base text-foreground">
                {siteConfig.name}
              </span>
            </I18nLink>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />

          {/* Daily & Archive */}
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <I18nLink
                href="/connections-hint-today"
                className={cn(
                  "w-full",
                  pathname === "/connections-hint-today" && "font-bold text-primary"
                )}
              >
                Today&rsquo;s Hints
              </I18nLink>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <I18nLink
                href="/connections-practice"
                className={cn(
                  "w-full font-semibold",
                  pathname === "/connections-practice" && "font-bold text-primary"
                )}
              >
                Practice Mode
              </I18nLink>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <I18nLink
                href="/connections-hint"
                className={cn(
                  "w-full",
                  pathname === "/connections-hint" && "font-bold text-primary"
                )}
              >
                Puzzle Archive
              </I18nLink>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Unlimited Games
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            {FEATURED_UNLIMITED_LINKS.map((link) => (
              <DropdownMenuItem key={link.href} asChild>
                <I18nLink
                  href={link.href}
                  className={cn(
                    "w-full font-semibold",
                    pathname === link.href && "text-primary"
                  )}
                >
                  {link.name}
                </I18nLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Practice &amp; Variants
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            {PRACTICE_VARIANT_LINKS.slice(0, 6).map((link) => (
              <DropdownMenuItem key={link.href} asChild>
                <I18nLink
                  href={link.href}
                  className={cn(
                    "w-full",
                    pathname === link.href && "font-bold text-primary"
                  )}
                >
                  {link.name}
                </I18nLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Tools
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            {TOOL_LINKS.map((link) => (
              <DropdownMenuItem key={link.href} asChild>
                <I18nLink
                  href={link.href}
                  className={cn(
                    "w-full",
                    pathname === link.href && "font-bold text-primary"
                  )}
                >
                  {link.name}
                </I18nLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Guides
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            {GUIDE_LINKS.slice(0, 5).map((link) => (
              <DropdownMenuItem key={link.href} asChild>
                <I18nLink
                  href={link.href}
                  className={cn(
                    "w-full",
                    pathname === link.href && "font-bold text-primary"
                  )}
                >
                  {link.name}
                </I18nLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
