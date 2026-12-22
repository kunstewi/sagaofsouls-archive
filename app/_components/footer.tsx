"use client";

import Link from "next/link";
import { Button } from "./button";
import { useQuote } from "./quote-provider";
import { SagaLogo } from "./saga-logo";
import { siteLinks } from "./site-navigation";

export function Footer() {
  const openQuote = useQuote();
  return (
    <footer className="bg-[#7A111D] px-4 pt-12 pb-24 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-start justify-between gap-8 border-b border-white/20 pb-8">
          <div>
            <Link href="/"><SagaLogo inverted /></Link>
            <p className="mt-3 text-sm text-[#FDE2E4]">Kolkata • Mumbai • Destination Weddings Worldwide</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-4 text-sm">
            {siteLinks.map(({ href, label }) => <Link key={href} href={href} className="hover:underline">{label}</Link>)}
            <Button variant="secondary" onClick={() => openQuote()}>Get a Quote</Button>
          </nav>
        </div>
        <p className="pt-6 text-xs text-[#FDE2E4]">© Saga Of Souls Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
