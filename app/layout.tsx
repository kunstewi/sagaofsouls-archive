import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "./_components/footer";
import { Navbar } from "./_components/navbar";
import { QuoteProvider } from "./_components/quote-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Saga Of Souls", template: "%s | Saga Of Souls" },
  description: "Fine art wedding photography and cinema by Saga Of Souls Studio.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <QuoteProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </QuoteProvider>
      </body>
    </html>
  );
}
