"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/", en: "Home", ko: "홈", isActive: (p) => p === "/" },
  { href: "/blog", en: "Blog", ko: "블로그", isActive: (p) => p === "/blog" || p.startsWith("/blog/") },
  {
    href: "/places",
    en: "Restaurants",
    ko: "식당",
    isActive: (p) => p === "/places" || p.startsWith("/place/") || p.startsWith("/area/"),
  },
  { href: "/guide", en: "Guide", ko: "가이드", isActive: (p) => p === "/guide" },
];

export default function Navbar() {
  const pathname = usePathname();
  // <details> opens without JS, so a tap before hydration still works.
  const menuRef = useRef(null);
  const closeMenu = () => menuRef.current?.removeAttribute("open");

  // Back/forward changes the page without a click inside the menu. Skip the first
  // run, or hydration would close a menu that was opened before it.
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    closeMenu();
  }, [pathname]);

  const renderLinks = () =>
    LINKS.map(({ href, en, ko, isActive }) => {
      const active = isActive(pathname);
      return (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={closeMenu}
          className={`flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-fg ${
            active ? "font-medium text-fg" : "text-muted"
          }`}
        >
          <span className="lang-en">{en}</span>
          <span className="lang-ko">{ko}</span>
        </Link>
      );
    });

  return (
    <nav className="sticky top-0 z-20 w-full border-b border-rim bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1 sm:px-6">
        <Link
          href="/"
          className="flex min-h-11 items-center whitespace-nowrap font-display text-lg font-semibold tracking-tight text-fg"
        >
          <span className="lang-en">No Gluten Korea</span>
          <span className="lang-ko">노글루텐코리아</span>
        </Link>

        <div className="flex items-center text-sm">
          <div className="mr-3 hidden items-center gap-6 sm:flex">{renderLinks()}</div>
          <ThemeToggle />
          <LanguageToggle />
          <details ref={menuRef} className="group sm:hidden">
            <summary
              aria-label="Menu"
              className="-mr-3 flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path className="group-open:hidden" d="M3 6h14M3 10h14M3 14h14" />
                <path className="hidden group-open:block" d="M5 5l10 10M15 5L5 15" />
              </svg>
            </summary>
            <div className="absolute inset-x-0 top-full border-y border-rim bg-bg px-4 py-2 text-base">
              {renderLinks()}
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}
