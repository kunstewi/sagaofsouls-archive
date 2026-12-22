"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Share2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Button } from "../_components/button";
import { EditorialShell, IconButton, SiteDialog } from "../_components/editorial-shell";
import shellStyles from "../_components/editorial-shell.module.css";
import { useQuote } from "../_components/quote-provider";
import { FILMS_CATALOG, type FilmEntry } from "../_data/films";
import styles from "./films-page.module.css";

const featuredFilms = [FILMS_CATALOG[0], FILMS_CATALOG[1], FILMS_CATALOG[5], FILMS_CATALOG[2]];
const classicFilms = FILMS_CATALOG.filter((film) => film.date.includes("2025")).reverse();
const categories = ["All Films", "Wedding Films", "Teasers", "Pre-Wedding", "Engagements", "Destination"];

function FilmCard({ film, onSelect }: { film: FilmEntry; onSelect: (film: FilmEntry) => void }) {
  return (
    <Button className={styles.card} onClick={() => onSelect(film)} aria-label={`Watch ${film.coupleName}, ${film.filmTitle}`}>
      <span className={styles.thumbnail}>
        <Image src={film.thumbnail} alt="" fill unoptimized sizes="(max-width: 700px) 77vw, (max-width: 920px) 42vw, 29vw" />
        <span className={styles.thumbnailShade} />
        <span className={styles.play}><Play size={19} fill="currentColor" aria-hidden="true" /></span>
        <span className={styles.duration}>{film.duration}</span>
      </span>
      <span className={styles.metadata}>
        <span className={styles.details}>{film.date}<span aria-hidden="true" />{film.location}</span>
        <span className={`${styles.coupleName} font-editorial`}>{film.coupleName}</span>
      </span>
    </Button>
  );
}

function FilmCollection({ title, films, onSelect }: { title: string; films: FilmEntry[]; onSelect: (film: FilmEntry) => void }) {
  const [expanded, setExpanded] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const collectionId = useId();

  function scrollFilms(direction: number) {
    const container = strip.current;
    const firstCard = container?.firstElementChild;
    if (!container || !firstCard) return;
    const gap = Number.parseFloat(getComputedStyle(container).columnGap);
    container.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior: "smooth" });
  }

  function toggleExpanded() {
    if (strip.current) strip.current.scrollLeft = 0;
    setExpanded((previous) => !previous);
  }

  return (
    <section className={`${styles.collection} ${shellStyles.reveal}`} aria-labelledby={headingId}>
      <div className={styles.collectionHeading}>
        <h2 id={headingId} className="font-editorial">{title}</h2>
        <div className={styles.collectionActions}>
          {!expanded && films.length > 1 && (
            <div className={styles.scrollActions}>
              <IconButton label={`Scroll ${title} left`} onClick={() => scrollFilms(-1)}><ArrowLeft size={18} /></IconButton>
              <IconButton label={`Scroll ${title} right`} onClick={() => scrollFilms(1)}><ArrowRight size={18} /></IconButton>
            </div>
          )}
          <Button variant="secondary" className={styles.viewAll} aria-expanded={expanded} aria-controls={collectionId} onClick={toggleExpanded}>
            {expanded ? "Show less" : "View all"}{!expanded && <ArrowUpRight size={15} />}
          </Button>
        </div>
      </div>
      <div id={collectionId} ref={strip} className={expanded ? styles.expandedCollection : styles.filmRow} aria-label={title} tabIndex={expanded ? undefined : 0}>
        {films.map((film) => <FilmCard key={film.id} film={film} onSelect={onSelect} />)}
      </div>
    </section>
  );
}

export default function FilmsPage() {
  const openQuote = useQuote();
  const [category, setCategory] = useState("All Films");
  const [activeFilm, setActiveFilm] = useState<FilmEntry | null>(null);
  const [copiedFilmId, setCopiedFilmId] = useState<string | null>(null);
  const filteredFilms = category === "All Films" ? FILMS_CATALOG : FILMS_CATALOG.filter((film) => film.category === category);

  async function shareFilm(film: FilmEntry) {
    const url = `https://www.youtube.com/watch?v=${film.youtubeId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedFilmId(film.id);
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  function selectFilm(film: FilmEntry) {
    setCopiedFilmId(null);
    setActiveFilm(film);
  }

  return (
    <EditorialShell activePage="films" onSelectFilm={selectFilm}>
      {() => (
        <>
          <header className={styles.title}>
            <h1 className="font-editorial">Our <em>Films.</em></h1>
            <span aria-hidden="true" />
          </header>

          <FilmCollection title="Featured films" films={featuredFilms} onSelect={selectFilm} />
          <FilmCollection title="Saga classics" films={classicFilms} onSelect={selectFilm} />

          <div className={styles.archive}>
            <div className={styles.categories} role="group" aria-label="Filter film archive">
              {categories.map((item) => (
                <Button key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? styles.selectedCategory : ""}>
                  {item}
                </Button>
              ))}
            </div>
            <FilmCollection title="All films" films={filteredFilms} onSelect={selectFilm} />
          </div>

          {activeFilm && (
            <SiteDialog title={activeFilm.coupleName} onClose={() => setActiveFilm(null)} wide>
              <iframe key={activeFilm.youtubeId} className={shellStyles.player}
                src={`https://www.youtube-nocookie.com/embed/${activeFilm.youtubeId}?autoplay=1&rel=0`}
                title={activeFilm.filmTitle}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              <div className={styles.playerInfo}>
                <div>
                  <h3 className="font-editorial">{activeFilm.filmTitle}</h3>
                  <p className={styles.playerMetadata}>{activeFilm.location} · {activeFilm.duration}</p>
                </div>
                <div className={styles.playerActions}>
                  <Button variant="secondary" onClick={() => shareFilm(activeFilm)}>
                    {copiedFilmId === activeFilm.id ? <><Check size={16} /> Link copied</> : <><Share2 size={16} /> Share film</>}
                  </Button>
                  <Button variant="primary" onClick={() => { setActiveFilm(null); openQuote(); }}>Book a date <ArrowUpRight size={16} /></Button>
                </div>
              </div>
              <p className={styles.synopsis}>{activeFilm.synopsis}</p>
              <div className={styles.suggestions}>
                <h3 className="font-editorial">Up next</h3>
                <div className={styles.suggestionRow}>
                  {FILMS_CATALOG.filter((film) => film.id !== activeFilm.id).map((film) =>
                    <Button key={film.id} onClick={() => selectFilm(film)} className={styles.suggestion}>
                      <Image src={film.thumbnail} alt="" width={168} height={100} unoptimized />
                      <span>{film.coupleName}</span>
                    </Button>
                  )}
                </div>
              </div>
            </SiteDialog>
          )}
        </>
      )}
    </EditorialShell>
  );
}
