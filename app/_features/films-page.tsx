"use client";

import Image from "next/image";

import { Button } from "../_components/button";
import { MediaCard } from "../_components/media-card";
import { useQuote } from "../_components/quote-provider";
import { FILMS_CATALOG } from "../_data/films";
import { useState } from 'react';
import { Play, X, MapPin, Clock, Heart, Share2, Check, ArrowUpRight } from "lucide-react";

const FILTER_CATEGORIES = [
  "All Films",
  "Wedding Films",
  "Teasers",
  "Pre-Wedding",
  "Engagements",
  "Destination"
];

type FilmEntry = (typeof FILMS_CATALOG)[number];

export default function FilmsPage() {
  const openQuote = useQuote();
  const [selectedCategory, setSelectedCategory] = useState("All Films");
  const [activeFilm, setActiveFilm] = useState<FilmEntry | null>(null);
  const [copiedFilmId, setCopiedFilmId] = useState<string | null>(null);

  const filteredFilms =
    selectedCategory === "All Films"
      ? FILMS_CATALOG
      : FILMS_CATALOG.filter((film) => film.category === selectedCategory);

  const handleSelectFilm = (film: FilmEntry) => {
    setActiveFilm(film);
    const playerEl = document.getElementById("theater-stage");
    if (playerEl) {
      playerEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleClosePlayer = () => {
    setActiveFilm(null);
  };

  const handleCopyShareLink = async (film: FilmEntry) => {
    const youtubeUrl = `https://www.youtube.com/watch?v=${film.youtubeId}`;
    try {
      await navigator.clipboard.writeText(youtubeUrl);
    } catch {
      window.open(youtubeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setCopiedFilmId(film.id);
    setTimeout(() => setCopiedFilmId(null), 2200);
  };

  return (
    <div
      className="bg-[#FFFFFF] text-[#181112] selection:bg-[#9E1928] selection:text-white overflow-x-hidden"
    >

      <section className="bg-[#FFFFFF] pt-12 pb-8 sm:pt-16 sm:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-[3.4rem] font-normal text-[#181112] tracking-tight">
            Wedding <span className="italic text-[#9E1928]">Films</span>
          </h1>
          <div className="w-12 h-[1.5px] bg-[#9E1928] mx-auto mt-4 mb-5 opacity-80" />
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#5C4A4D] font-medium">
            A Saga Of Souls Cinema Archive
          </p>

          {/* Subtle Editorial Category Tabs */}
          <div className="mt-7 flex items-center justify-start sm:justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-1">
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? "bg-[#9E1928] text-white border-[#9E1928] shadow-[0_6px_18px_rgba(158,25,40,0.22)]"
                      : "bg-white text-[#5C4A4D] border-[#E8D5D7] hover:border-[#9E1928] hover:text-[#9E1928]"
                  }`}
                >
                  {category}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      <main id="theater-stage" className="bg-[#FDF6F6] border-t border-[#E8D5D7]/80 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* EMBEDDED YOUTUBE PLAYER STAGE (Opens when a couple's thumbnail is clicked) */}
          {activeFilm && (
            <section
              aria-live="polite"
              className="mb-12 sm:mb-16 bg-[#FFFFFF] border border-[#E8D5D7] p-4 sm:p-7 shadow-[0_24px_60px_rgba(158,25,40,0.1)] animate-theater"
            >
              {/* Theater Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#FDF6F6] border border-[#E8D5D7]">
                  <span className="w-2 h-2 rounded-full bg-[#9E1928] animate-ping" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E1928]">
                    Now Screening • {activeFilm.category}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Button
                    onClick={() => handleCopyShareLink(activeFilm)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#9E1928] text-[#181112] hover:text-white border border-[#E8D5D7] hover:border-[#9E1928] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {copiedFilmId === activeFilm.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share Film</span>
                      </>
                    )}
                  </Button>

                  <Button
                    onClick={handleClosePlayer}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#181112] hover:bg-[#9E1928] text-white text-xs font-semibold transition-colors cursor-pointer"
                    aria-label="Close Video Player"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Close Theater</span>
                  </Button>
                </div>
              </div>

              {/* Responsive 16:9 YouTube Iframe Container */}
              <div className="relative w-full aspect-video overflow-hidden bg-[#181112] border border-[#E8D5D7] shadow-lg">
                <iframe
                  key={activeFilm.youtubeId}
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${activeFilm.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={`${activeFilm.coupleName} — Saga Of Souls`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              {/* Couple & Film Watch Metadata Below Video */}
              <div className="mt-6 pb-7 border-b border-[#E8D5D7] flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-2 max-w-3xl">
                  <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#181112] leading-tight">
                    {activeFilm.coupleName}{" "}
                    <span className="text-[#9E1928] font-normal italic">
                      — {activeFilm.filmTitle}
                    </span>
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#5C4A4D] font-medium">
                    <span className="inline-flex items-center gap-1.5 text-[#9E1928] font-semibold">
                      <Heart className="w-3.5 h-3.5 fill-[#9E1928]" />
                      A Saga Of Souls Film
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#9E1928]" />
                      {activeFilm.location}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#9E1928]" />
                      {activeFilm.duration}
                    </span>
                  </div>

                  <p className="pt-2 text-sm sm:text-base text-[#5C4A4D] leading-relaxed">
                    {activeFilm.synopsis}
                  </p>
                </div>

                {/* Studio Book CTA Card */}
                <div className="shrink-0 flex items-center gap-3 bg-[#FDF6F6] p-3.5 border border-[#E8D5D7]">
                  <div className="w-10 h-10 rounded-full bg-[#9E1928] text-white flex items-center justify-center font-editorial font-bold text-lg">
                    S
                  </div>
                  <div className="pr-2">
                    <p className="text-xs font-bold text-[#181112]">Saga Of Souls</p>
                    <p className="text-[11px] text-[#5C4A4D]">Luxury Wedding Cinema</p>
                  </div>
                  <Button
                    onClick={() => openQuote()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#9E1928] hover:bg-[#B81D2E] text-white text-xs font-semibold transition-colors"
                  >
                    <span>Book Date</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <div className="mt-7">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-[#9E1928]" />
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#181112]">
                      Up Next — Suggested <span className="italic text-[#9E1928]">Couple Films</span>
                    </h3>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#5C4A4D] font-semibold">
                    Click to Play
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {FILMS_CATALOG.filter((item) => item.id !== activeFilm.id).map((suggested) => (
                    <Button
                      key={suggested.id}
                      onClick={() => handleSelectFilm(suggested)}
                      className="group text-left flex items-center gap-3.5 p-2.5 bg-[#FDF6F6]/70 hover:bg-[#FDF6F6] border border-[#E8D5D7] hover:border-[#9E1928] transition-all duration-200 cursor-pointer"
                    >
                      {/* Compact 16:9 Suggestion Thumbnail */}
                      <div className="relative w-32 sm:w-36 aspect-video shrink-0 overflow-hidden bg-[#181112]">
                        <Image unoptimized width={1200} height={800}
                          src={suggested.thumbnail}
                          alt={suggested.coupleName}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 flex items-center justify-center transition-colors">
                          <div className="w-8 h-8 rounded-full border border-white/90 bg-black/30 group-hover:bg-[#9E1928] group-hover:border-[#9E1928] text-white flex items-center justify-center transition-colors">
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </div>
                        </div>
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 text-white text-[10px] font-medium">
                          {suggested.duration}
                        </span>
                      </div>

                      {/* Suggestion Couple Info */}
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#9E1928] font-bold block">
                          {suggested.category}
                        </span>
                        <h4 className="font-editorial text-lg font-semibold text-[#181112] group-hover:text-[#9E1928] truncate transition-colors">
                          {suggested.coupleName}
                        </h4>
                        <p className="text-xs text-[#5C4A4D] line-clamp-1 mt-0.5">
                          {suggested.location}
                        </p>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {filteredFilms.map((film) => {
              const isCurrentlyPlaying = activeFilm?.id === film.id;

              return (
                <MediaCard
                  key={film.id}
                  title={film.coupleName}
                  subtitle={film.filmTitle}
                  image={film.thumbnail}
                  category={film.category}
                  location={film.location}
                  badge={isCurrentlyPlaying ? "Now playing" : film.duration}
                  onClick={() => handleSelectFilm(film)}
                  active={isCurrentlyPlaying}
                />
              );
            })}
          </div>
        </div>
      </main>

    </div>
  );
}
