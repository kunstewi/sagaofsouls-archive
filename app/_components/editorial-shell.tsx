"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Camera, Film, Heart, Home, Info, Menu, Phone, Play, Search, Users, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Button, ButtonLink } from "./button";
import { SagaLogo } from "./saga-logo";
import { useQuote } from "./quote-provider";
import { FILMS_CATALOG, type FilmEntry } from "../_data/films";
import { SERVICES_DATA } from "../_data/landing";
import styles from "./editorial-shell.module.css";

type Panel = "search" | "faq" | "about" | "team" | "blogs" | "services";
const faqs = [
  { question: "Do you travel for weddings?", answer: "Saga Of Souls covers weddings in Kolkata, Mumbai and destinations worldwide." },
  { question: "Can we book films and photography together?", answer: "Yes. Tell us about your celebration so we can discuss a collection of films and stills suited to your plans." },
  { question: "How do we request a quote?", answer: "Select Contact and share your event, date and budget in the inquiry form." },
];

export function IconButton({ label, children, onClick, className = "" }: { label: string; children: ReactNode; onClick: () => void; className?: string }) {
  return <Button aria-label={label} onClick={onClick} className={`${styles.iconButton} ${className}`}>{children}</Button>;
}

export function SiteDialog({ title, children, onClose, wide = false }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return (
    <dialog ref={dialog} className={`${styles.dialog} ${wide ? styles.dialogWide : ""}`} aria-labelledby={titleId}
      onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className={styles.dialogHeader}>
        <h2 id={titleId} className="font-editorial">{title}</h2>
        <IconButton label="Close dialog" onClick={onClose}><X size={20} /></IconButton>
      </div>
      {children}
    </dialog>
  );
}

export function EditorialShell({ activePage, onSelectFilm, children }: {
  activePage: "home" | "films";
  onSelectFilm: (film: FilmEntry) => void;
  children: (panelOpen: boolean) => ReactNode;
}) {
  const openQuote = useQuote();
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [search, setSearch] = useState("");

  function contact() {
    setMenuOpen(false);
    setPanel(null);
    openQuote();
  }

  function openPanel(nextPanel: Panel) {
    setMenuOpen(false);
    setSearch("");
    setPanel(nextPanel);
  }

  useEffect(() => {
    // Keep links from the shared navigation on the other pages usable.
    const showHashPanel = () => {
      if (window.location.hash === "#services") setPanel("services");
      if (window.location.hash === "#philosophy") setPanel("about");
    };
    showHashPanel();
    window.addEventListener("hashchange", showHashPanel);
    return () => window.removeEventListener("hashchange", showHashPanel);
  }, []);

  const searchResults = FILMS_CATALOG.filter((film) =>
    [film.coupleName, film.filmTitle, film.location, film.category].join(" ").toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand} aria-label="Saga Of Souls home">
          <SagaLogo showTagline={false} />
        </Link>
        <Button className={styles.mobileMenu} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="editorial-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </Button>
        <nav id="editorial-navigation" aria-label="Primary" className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`}>
          <Link href="/" aria-current={activePage === "home" ? "page" : undefined} className={activePage === "home" ? styles.activeLink : undefined} onClick={() => setMenuOpen(false)}><Home />Home</Link>
          <Link href="/films" aria-current={activePage === "films" ? "page" : undefined} className={activePage === "films" ? styles.activeLink : undefined} onClick={() => setMenuOpen(false)}><Film />Films</Link>
          <Link href="/galleries" onClick={() => setMenuOpen(false)}><Camera />Photos</Link>
          <Button onClick={() => openPanel("about")}><Info />About</Button>
          <Button onClick={() => openPanel("team")}><Users />Team</Button>
          <Button onClick={() => openPanel("blogs")}><BookOpen />Blogs</Button>
          <Button onClick={contact}><Phone />Contact</Button>
        </nav>
      </aside>

      <main className={styles.main}>
        <header className={styles.toolbar}>
          <span className={styles.toolbarLabel}>Wedding films & photography</span>
          <div className={styles.toolbarActions}>
            <Button className={styles.searchButton} onClick={() => openPanel("search")} aria-label="Search films"><Search size={19} /><span>Search</span></Button>
            <Button className={styles.faqButton} onClick={() => openPanel("faq")}>FAQs</Button>
            <Button variant="primary" className={styles.contactButton} onClick={contact}>Contact <ArrowUpRight size={16} /></Button>
          </div>
        </header>

        {children(Boolean(panel))}
        <footer id="contact" className={`${styles.closing} ${styles.reveal}`}>
          <Image src={FILMS_CATALOG[5].thumbnail.replace("w=1200", "w=1800")} alt="" fill unoptimized sizes="(max-width: 760px) 100vw, 85vw" />
          <div className={styles.closingShade} />
          <div className={styles.cta}>
            <Heart size={22} strokeWidth={1.3} />
            <h2 className="font-editorial">Let’s tell your <em>story.</em></h2>
            <Button variant="primary" onClick={contact}>Contact us <ArrowUpRight size={18} /></Button>
          </div>
          <div className={styles.footerRow}>
            <Link href="/" aria-label="Saga Of Souls home"><SagaLogo showTagline={false} inverted size="sm" /></Link>
            <nav aria-label="Footer" className={styles.footerLinks}>
              <Link href="/">Home</Link><Link href="/films">Films</Link><Link href="/galleries">Photos</Link>
              <Button onClick={() => openPanel("about")}>About</Button><Button onClick={() => openPanel("team")}>Team</Button>
              <Button onClick={() => openPanel("blogs")}>Blogs</Button><Button onClick={contact}>Contact</Button>
            </nav>
            <span className={styles.copyright}>© Saga Of Souls Studio</span>
          </div>
        </footer>
      </main>
      {panel && (
        <SiteDialog title={{ search: "Find a film", faq: "FAQs", about: "About Saga Of Souls", team: "Our team", blogs: "Blogs", services: "Services" }[panel]} onClose={() => setPanel(null)}>
          {panel === "search" && (
            <>
              <label className={styles.searchField}><Search size={19} /><input autoFocus type="search" placeholder="Search films, couples or places" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
              <div className={styles.searchResults}>
                {searchResults.map((film) => (
                  <Button key={film.id} onClick={() => { setPanel(null); onSelectFilm(film); }} className={styles.searchResult}>
                    <Image src={film.thumbnail} width={88} height={54} alt="" unoptimized />
                    <span>{film.coupleName}<small>{film.location}</small></span><Play size={16} />
                  </Button>
                ))}
                {searchResults.length === 0 && <p>No films match your search.</p>}
              </div>
            </>
          )}
          {panel === "faq" && <div className={styles.faqList}>{faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>}
          {panel === "about" && <div className={styles.panelCopy}><p>Saga Of Souls brings together fine-art photography and cinematic storytelling for weddings, intimate celebrations and life’s milestones.</p><ButtonLink href="/galleries" variant="secondary">Explore our photos <ArrowUpRight size={16} /></ButtonLink></div>}
          {panel === "team" && <div className={styles.panelCopy}><p>Our visual directors, candid photographers and colorists work together to capture every story with care.</p><Button variant="primary" onClick={contact}>Contact the team</Button></div>}
          {panel === "blogs" && <div className={styles.panelCopy}><p>Our journal is coming soon.</p><ButtonLink href="/films" variant="secondary">Explore our films <ArrowUpRight size={16} /></ButtonLink></div>}
          {panel === "services" && <div className={styles.panelCopy}>{SERVICES_DATA.map((service) => <Button key={service.id} className={styles.serviceButton} onClick={() => { setPanel(null); openQuote(service.id); }}>{service.title}<ArrowUpRight size={16} /></Button>)}</div>}
        </SiteDialog>
      )}
    </div>
  );
}
