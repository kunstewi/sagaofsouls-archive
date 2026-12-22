"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "./button";
import { useQuote } from "./quote-provider";
import { SagaLogo } from "./saga-logo";
import { siteLinks } from "./site-navigation";

export function Navbar() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const openQuote = useQuote();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8D5D7] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" onClick={() => setMenuPath(null)}>
          <SagaLogo size="sm" />
        </Link>
        <Button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="p-2 text-[#9E1928] md:hidden"
          onClick={() => setMenuPath(menuOpen ? null : pathname)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
        <nav id="primary-navigation" aria-label="Primary" className={`w-full flex-col gap-4 pt-4 pb-2 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:py-0 ${menuOpen ? "flex" : "hidden"}`}>
          {siteLinks.map(({ label, href }) => {
            const active = pathname === href || (href === "/galleries" && pathname.startsWith("/galleries/"));
            return (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setMenuPath(null)}
                className={`text-xs font-semibold tracking-wider uppercase hover:text-[#9E1928] ${active ? "text-[#9E1928] underline underline-offset-4" : "text-[#5C4A4D]"}`}>
                {label}
              </Link>
            );
          })}
          <Button variant="primary" className="self-start" onClick={() => { setMenuPath(null); openQuote(); }}>
            Get a Quote
          </Button>
        </nav>
      </div>
    </header>
  );
}
