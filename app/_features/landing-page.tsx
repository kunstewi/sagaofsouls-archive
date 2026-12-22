"use client";

import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "../_components/button";
import { EditorialShell, IconButton, SiteDialog } from "../_components/editorial-shell";
import shellStyles from "../_components/editorial-shell.module.css";
import { FILMS_CATALOG, type FilmEntry } from "../_data/films";
import styles from "./landing-page.module.css";

// Locally hosted stock previews for the prototype, separate from the full-film catalog.
// Pexels: 16047387 (The Attraction Click), 15157499 (ALTECH Studio's), 8502876 (Anastasia Shuraeva).
const featuredPreviews = [
  { title: "Crimson vows.", category: "Wedding celebration", src: "/homepage/celebration.mp4", poster: FILMS_CATALOG[0].thumbnail },
  { title: "Sacred moments.", category: "Wedding rituals", src: "/homepage/ceremony.mp4", poster: FILMS_CATALOG[2].thumbnail },
  { title: "Forever begins.", category: "Destination wedding", src: "/homepage/garden.mp4", poster: FILMS_CATALOG[5].thumbnail },
];
type FeaturedPreview = (typeof featuredPreviews)[number];

const testimonials = [
  { quote: "Every little moment felt like it belonged in a film. Watching it back felt like experiencing the whole day again.", label: "Wedding film", image: FILMS_CATALOG[0].thumbnail },
  { quote: "We could be completely ourselves. The sweetest moments were the quiet ones, and the camera found them all.", label: "Pre-wedding film", image: FILMS_CATALOG[1].thumbnail },
  { quote: "There was so much warmth in every frame. A little piece of that day we can revisit whenever we want.", label: "Destination wedding", image: FILMS_CATALOG[5].thumbnail },
];

const PREVIEW_INTERVAL = 9000;

function PreviewVideo({ preview, playing }: { preview: FeaturedPreview; playing: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.muted = true;
      void video.play().catch(() => {
        // The poster remains available if autoplay is blocked by the browser.
      });
    } else {
      video.pause();
    }
  }, [playing]);

  return (
    <video ref={videoRef} className={styles.heroVideo} src={preview.src} poster={preview.poster}
      autoPlay={playing} muted playsInline loop preload="metadata" aria-hidden="true" />
  );
}

function HeroCarousel({ suspended, onWatch }: { suspended: boolean; onWatch: (preview: FeaturedPreview) => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState({ current: 0, previous: -1, direction: 1 });
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const { current: currentIndex } = slide;
  const featured = featuredPreviews[currentIndex];
  const playing = visible && documentVisible && !paused && !suspended;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updatePreference() {
      setPaused(preference.matches);
    }
    function updateVisibility() {
      setDocumentVisible(document.visibilityState === "visible");
    }
    updatePreference();
    updateVisibility();
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    if (heroRef.current) observer.observe(heroRef.current);
    return () => {
      preference.removeEventListener("change", updatePreference);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer.disconnect();
    };
  }, []);

  const moveHero = useCallback((direction: number) => {
    setSlide({
      current: (currentIndex + direction + featuredPreviews.length) % featuredPreviews.length,
      previous: currentIndex,
      direction,
    });
  }, [currentIndex]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => moveHero(1), PREVIEW_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [playing, moveHero]);

  return (
    <section ref={heroRef} id="hero" className={styles.hero} aria-label="Featured wedding films">
      <div className={styles.heroSlides}>
        {featuredPreviews.map((preview, index) => {
          const isCurrent = index === slide.current;
          const isPrevious = index === slide.previous;
          if (!isCurrent && !isPrevious) return null;
          const transition = isCurrent
            ? slide.previous < 0 ? "" : slide.direction > 0 ? styles.slideInRight : styles.slideInLeft
            : slide.direction > 0 ? styles.slideOutLeft : styles.slideOutRight;
          return (
            <div key={preview.src} className={`${styles.heroSlide} ${transition}`} aria-hidden="true">
              <PreviewVideo preview={preview} playing={isCurrent && playing} />
            </div>
          );
        })}
      </div>
      <div className={styles.heroShade} />
      <div key={featured.src} className={styles.heroContent}>
        <p className={styles.heroLocation}>{featured.category} · Sample preview</p>
        <h1 className="font-editorial">{featured.title}</h1>
        <Button className={styles.heroWatch} onClick={() => onWatch(featured)}><Play size={17} fill="currentColor" /> Watch preview</Button>
      </div>
      <a className={styles.heroScroll} href="#watch-films" aria-label="Scroll to films"><ArrowDown size={19} /></a>
      <div className={styles.heroControls}>
        <span className={styles.slideNumber}>{String(slide.current + 1).padStart(2, "0")} / {String(featuredPreviews.length).padStart(2, "0")}</span>
        <IconButton label="Previous featured film" onClick={() => moveHero(-1)}><ArrowLeft size={19} /></IconButton>
        <IconButton label={paused ? "Play hero carousel" : "Pause hero carousel"} onClick={() => setPaused((value) => !value)}>
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </IconButton>
        <IconButton label="Next featured film" onClick={() => moveHero(1)}><ArrowRight size={19} /></IconButton>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [activeFilm, setActiveFilm] = useState<FilmEntry | null>(null);
  const [activePreview, setActivePreview] = useState<FeaturedPreview | null>(null);
  const filmStrip = useRef<HTMLDivElement>(null);
  function moveFilms(direction: number) {
    const strip = filmStrip.current;
    if (!strip) return;
    const card = strip.firstElementChild;
    if (card) strip.scrollBy({ left: direction * (card.getBoundingClientRect().width + 18), behavior: "smooth" });
  }

  return (
    <EditorialShell activePage="home" onSelectFilm={setActiveFilm}>
      {(panelOpen) => (
        <>
          <HeroCarousel suspended={Boolean(panelOpen || activeFilm || activePreview)} onWatch={setActivePreview} />

          <section id="watch-films" className={`${styles.filmsSection} ${shellStyles.reveal}`}>
            <div className={styles.sectionHeading}>
              <h2 className="font-editorial">Watch a <em>Film.</em></h2>
              <div className={styles.sectionControls}>
                <IconButton label="Scroll films left" onClick={() => moveFilms(-1)}><ArrowLeft size={20} /></IconButton>
                <IconButton label="Scroll films right" onClick={() => moveFilms(1)}><ArrowRight size={20} /></IconButton>
              </div>
            </div>
            <div ref={filmStrip} className={styles.filmStrip} tabIndex={0} aria-label="Wedding films">
              {FILMS_CATALOG.map((film) => (
                <Button key={film.id} className={styles.filmCard} onClick={() => setActiveFilm(film)} aria-label={`Watch ${film.coupleName}, ${film.filmTitle}`}>
                  <Image src={film.thumbnail} alt="" fill unoptimized sizes="(max-width: 760px) 76vw, 34vw" />
                  <span className={styles.filmShade} />
                  <span className={styles.filmPlay}><Play size={16} fill="currentColor" /></span>
                  <span className={styles.filmDuration}>{film.duration}</span>
                </Button>
              ))}
            </div>
            <div className={styles.moreFilms}>
              <ButtonLink href="/films" variant="secondary">View more <ArrowUpRight size={16} /></ButtonLink>
            </div>
          </section>

          <section className={`${styles.testimonialSection} ${shellStyles.reveal}`} aria-labelledby="testimonials-heading">
            <div className={styles.sectionHeading}>
              <h2 id="testimonials-heading" className="font-editorial">Words of <em>love.</em></h2>
            </div>
            <div className={styles.testimonialGrid}>
              {testimonials.map((testimonial) => (
                <figure key={testimonial.label} className={styles.testimonialCard}>
                  <span className={styles.quoteMark} aria-hidden="true">“</span>
                  <blockquote className="font-editorial">{testimonial.quote}</blockquote>
                  <figcaption>
                    <Image src={testimonial.image} alt="" width={40} height={40} unoptimized />
                    <span>{testimonial.label}<small>Sample testimonial</small></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {activePreview && (
            <SiteDialog title={activePreview.title} onClose={() => setActivePreview(null)}>
              <video className={shellStyles.player} src={activePreview.src} poster={activePreview.poster} controls autoPlay playsInline muted />
              <ButtonLink href="/films" variant="secondary" className="mt-5">View all films <ArrowUpRight size={16} /></ButtonLink>
            </SiteDialog>
          )}
          {activeFilm && (
            <SiteDialog title={activeFilm.coupleName} onClose={() => setActiveFilm(null)}>
              <iframe className={shellStyles.player} src={`https://www.youtube-nocookie.com/embed/${activeFilm.youtubeId}?autoplay=1&rel=0`} title={activeFilm.filmTitle} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              <ButtonLink href="/films" variant="secondary" className="mt-5">View all films <ArrowUpRight size={16} /></ButtonLink>
            </SiteDialog>
          )}
        </>
      )}
    </EditorialShell>
  );
}
