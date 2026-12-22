"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const usesEditorialShell = pathname === "/" || pathname === "/films";
  return (
    <>
      {!usesEditorialShell && <Navbar />}
      <div className="flex-1">{children}</div>
      {!usesEditorialShell && <Footer />}
    </>
  );
}
