"use client";

import { Button } from "../_components/button";
import { MediaCard } from "../_components/media-card";
import { GALLERIES, galleryHref } from "../_data/galleries";
import { useState } from 'react';

const FILTER_CATEGORIES = [
  "All Galleries",
  "Weddings",
  "Pre-Wedding",
  "Engagements",
  "Intimate",
  "Destination"
];

export default function GalleriesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Galleries");

  const filteredGalleries =
    selectedCategory === "All Galleries"
      ? GALLERIES
      : GALLERIES.filter((gallery) => gallery.category === selectedCategory);

  return (
    <div
      className="bg-[#FFFFFF] text-[#181112] selection:bg-[#9E1928] selection:text-white overflow-x-hidden"
    >

      <section className="bg-[#FFFFFF] pt-12 pb-8 sm:pt-16 sm:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-[3.4rem] font-normal text-[#181112] tracking-tight">
            Photo <span className="italic text-[#9E1928]">Galleries</span>
          </h1>
          <div className="w-12 h-[1.5px] bg-[#9E1928] mx-auto mt-4 mb-5 opacity-80" />
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#5C4A4D] font-medium">
            A Saga Of Souls Fine Art Stills Archive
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

      <main id="gallery-index" className="bg-[#FDF6F6] border-t border-[#E8D5D7]/80 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {filteredGalleries.map((gallery) => (
              <MediaCard
                key={gallery.id}
                title={gallery.coupleName}
                subtitle={gallery.galleryTitle}
                image={gallery.coverImage}
                category={gallery.category}
                location={gallery.location}
                date={gallery.date}
                badge={`${gallery.photos.length} photos`}
                href={galleryHref(gallery.id)}
              />
            ))}
          </div>
        </div>
      </main>

    </div>
  );
}
