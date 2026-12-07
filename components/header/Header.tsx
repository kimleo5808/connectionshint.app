import HeaderLinks from "@/components/header/HeaderLinks";
import MobileMenu from "@/components/header/MobileMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { siteConfig } from "@/config/site";
import { Link as I18nLink } from "@/i18n/routing";
import Image from "next/image";

const Header = () => {
  return (
    <header className="py-3 px-4 sm:px-6 bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <nav
        aria-label="Primary navigation"
        className="flex justify-between items-center w-full max-w-6xl mx-auto gap-4"
      >
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <I18nLink
            href="/"
            prefetch={false}
            className="flex items-center space-x-2 font-bold shrink-0 whitespace-nowrap"
          >
            <Image
              src="/logo.svg"
              alt={siteConfig.name}
              width={28}
              height={28}
              className="rounded-md"
            />
            <span className="text-lg font-heading font-bold text-white">
              {siteConfig.name}
            </span>
          </I18nLink>
          <HeaderLinks />
        </div>

        <div className="flex items-center gap-x-2 lg:gap-x-4 shrink-0">
          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-x-3">
            <ThemeToggle />
          </div>

          {/* Tablet & Mobile */}
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
};

export default Header;
