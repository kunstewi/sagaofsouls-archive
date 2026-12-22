"use client";

import Image from "next/image";

import { Button, ButtonLink } from "../_components/button";
import { MediaCard } from "../_components/media-card";
import { GALLERIES, galleryHref, type Gallery } from "../_data/galleries";
import { useState, useEffect, type MouseEvent } from 'react';
import { X, ChevronRight, ChevronLeft, Download, Share2, Maximize2 } from "lucide-react";

export default function GalleryPage({ gallery: activeCouple }: { gallery: Gallery }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState("");

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => ((prev ?? 0) + 1) % activeCouple.photos.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) =>
            ((prev ?? 0) - 1 + activeCouple.photos.length) % activeCouple.photos.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, activeCouple.photos.length]);

  // Lock body scroll when modal or lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 2800);
  };

  // Trigger clean file download or share feedback
  const handleDownloadPhoto = async (e: MouseEvent, photo: Gallery["photos"][number]) => {
    e.stopPropagation();
    try {
      const response = await fetch(photo.src);
      if (!response.ok) throw new Error("Image request failed");
      const objectUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = photo.filename;
      link.click();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      showNotification(`Downloaded ${photo.filename}`);
    } catch {
      showNotification("The photo couldn’t be downloaded. Please try again.");
    }
  };

  const handleShareGallery = async () => {
    const shareText = `${activeCouple.coupleName} — ${activeCouple.galleryTitle} by Saga Of Souls`;
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      showNotification("Couldn’t copy the link. You can share the URL from your address bar.");
      return;
    }
    showNotification(`Album link copied for ${shareText}`);
  };

  return (
    <div
      className="bg-[#FFFFFF] text-[#181112] selection:bg-[#9E1928] selection:text-white flex flex-col"
    >

      <div
        id="album-gallery-top"
        className="w-full bg-white border-b border-[#F2E6E8] scroll-mt-20"
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          {/* Left: Couple Title */}
          <div className="pb-4 flex items-center gap-3">
            <h1 className="text-sm sm:text-base font-medium tracking-[0.22em] uppercase text-[#181112]">
              {activeCouple.coupleName}
            </h1>
            <span className="hidden md:inline-block text-xs text-[#8C7679] tracking-wider">
              • {activeCouple.location} ({activeCouple.photos.length} Photographs)
            </span>
          </div>

          {/* Right: Active Collection Underline Tab + Download & Share Icons */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:justify-end">
            <ButtonLink href="/galleries" variant="secondary" className="mb-2">All Galleries</ButtonLink>
            <div className="relative pb-3.5 border-b-2 border-[#9E1928]">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#181112]">
                {activeCouple.galleryTitle}
              </span>
            </div>

            <div className="flex items-center gap-4 pb-3.5 text-[#5C4A4D]">

              <Button
                onClick={handleShareGallery}
                title="Share Gallery"
                className="hover:text-[#9E1928] transition-colors cursor-pointer p-1"
                aria-label="Share Gallery"
              >
                <Share2 className="w-4 h-4 stroke-[1.75]" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 w-full bg-white">
        <section
          aria-label={`${activeCouple.coupleName} Wedding Photo Gallery`}
          className="max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-7 pt-4 pb-12"
        >
          <div className="minimal-masonry">
            {activeCouple.photos.map((photo, idx) => (
              <div
                key={photo.id}
                onClick={() => setLightboxIndex(idx)}
                className="masonry-tile group relative overflow-hidden bg-[#FDF6F6] cursor-zoom-in"
              >
                <Image unoptimized width={900} height={photo.ratio === "portrait" ? 1275 : 675}
                  src={photo.src}
                  alt={`${activeCouple.coupleName} — Frame ${photo.index}`}
                  loading={idx < 10 ? "eager" : "lazy"}
                  className={`w-full block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015] ${
                    photo.ratio === "portrait" ? "aspect-[3/4.25]" : "aspect-[4/3]"
                  }`}
                />

                {/* Subtle Editorial Watermark / Studio Stamp Top-Left (matching reference) */}
                <span
                  style={{ fontFamily: "'Great Vibes', cursive" }}
                  className="pointer-events-none absolute top-2 left-2.5 text-white/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] text-sm select-none"
                >
                  Saga
                </span>

                {/* Minimal Hover Overlay Controls (Download + Expand) */}
                <div className="absolute inset-0 flex items-start justify-end p-2.5 transition-opacity group-hover:bg-black/15 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      onClick={(e) => handleDownloadPhoto(e, photo)}
                      title="Download Photo"
                      className="w-8 h-8 rounded-full bg-black/65 hover:bg-[#9E1928] text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                      aria-label="Download photo"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex(idx);
                      }}
                      title="View Fullscreen"
                      className="w-8 h-8 rounded-full bg-black/65 hover:bg-[#9E1928] text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                      aria-label="View fullscreen"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="more-couples"
          className="w-full bg-[#FDF9F9] border-t border-[#E8D5D7] py-16 sm:py-20 scroll-mt-16"
        >
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Heading */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#9E1928] font-semibold mb-2">
                  Curated Wedding Archives
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#181112] font-medium">
                  Explore More{" "}
                  <span className="italic text-[#9E1928]">Love Stories</span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C4A4D]">
                Select a couple to open their gallery
              </p>
            </div>

            {/* Squared Thumbnail Boxes Grid with Couple Name Below Each Square */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              {GALLERIES.filter((gallery) => gallery.id !== activeCouple.id).map((gallery) => (
                <MediaCard
                  key={gallery.id}
                  title={gallery.coupleName}
                  image={gallery.coverImage}
                  location={gallery.location}
                  date={gallery.date}
                  badge={`${gallery.photos.length} photos`}
                  href={galleryHref(gallery.id)}
                  compact
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {toastMessage && (
        <p role="status" className="fixed right-4 bottom-4 z-[60] max-w-[calc(100vw-2rem)] rounded-lg bg-[#181112] px-4 py-3 text-sm text-white">
          {toastMessage}
        </p>
      )}
      {lightboxIndex !== null && activeCouple.photos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCouple.coupleName} photo viewer`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between text-white max-w-7xl w-full mx-auto"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase">
                {activeCouple.coupleName}
              </span>
              <span className="text-xs text-white/60">
                {lightboxIndex + 1} / {activeCouple.photos.length}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Button
                onClick={(e) =>
                  handleDownloadPhoto(e, activeCouple.photos[lightboxIndex])
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#9E1928] text-xs font-medium transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </Button>
              <Button
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Center Image + Prev/Next Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto overflow-hidden"
          >
            <Button
              onClick={() =>
                setLightboxIndex(
                  (prev) =>
                    ((prev ?? 0) - 1 + activeCouple.photos.length) %
                    activeCouple.photos.length
                )
              }
              className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#9E1928] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <Image unoptimized width={1200} height={800}
              src={activeCouple.photos[lightboxIndex].src}
              alt={`${activeCouple.coupleName} Frame ${lightboxIndex + 1}`}
              className="h-auto w-auto max-h-[78vh] max-w-full object-contain select-none shadow-2xl"
            />

            <Button
              onClick={() =>
                setLightboxIndex(
                  (prev) => ((prev ?? 0) + 1) % activeCouple.photos.length
                )
              }
              className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#9E1928] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Bottom Filename Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="text-center text-xs text-white/60 tracking-widest uppercase"
          >
            {activeCouple.photos[lightboxIndex].filename}
          </div>
        </div>
      )}

    </div>
  );
}
