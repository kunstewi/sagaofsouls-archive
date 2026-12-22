"use client";

import Image from "next/image";

import { Button, ButtonLink } from "../_components/button";
import { useQuote } from "../_components/quote-provider";
import { PORTFOLIO_ITEMS, SERVICES_DATA } from "../_data/landing";
import { useState, useEffect, useMemo } from 'react';
import { Camera, Film, Sparkles, Calendar, ArrowUpRight, Play, X, MapPin, ChevronRight, Star } from "lucide-react";

export default function LandingPage() {
  const openQuoteModal = useQuote();
  // Portfolio Filter State
  const [activeCategory, setActiveCategory] = useState("All Works");
  const [mediaFilter, setMediaFilter] = useState("all"); // 'all' | 'photo' | 'film'
  const [lightboxItem, setLightboxItem] = useState<(typeof PORTFOLIO_ITEMS)[number] | null>(null);

  // Filtered portfolio list
  const filteredPortfolio = useMemo(() => {
    return PORTFOLIO_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All Works" || item.category === activeCategory;
      const matchesMedia =
        mediaFilter === "all" || item.type === mediaFilter;
      return matchesCategory && matchesMedia;
    });
  }, [activeCategory, mediaFilter]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxItem(null);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [lightboxItem]);

  return (
    <main
      className="bg-[#FFFFFF] text-[#181112] selection:bg-[#9E1928] selection:text-white overflow-x-hidden"
    >

      <section
        id="hero"
        className="relative min-h-[100svh] flex items-center pt-14 sm:pt-20 pb-20 bg-gradient-to-br from-[#FFFFFF] via-[#FDF6F6] to-[#F9ECEE] overflow-hidden"
      >
        {/* Subtle Architectural Rose-Crimson Ambient Glows */}
        <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#9E1928]/[0.06] blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-[#B81D2E]/[0.05] blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Typography & High-Converting CTAs */}
            <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
              {/* Crimson & White Overline Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E8D5D7] shadow-xs mb-6">
                <span className="w-2 h-2 rounded-full bg-[#9E1928] animate-pulse" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#9E1928] font-semibold">
                  Luxury Wedding &amp; Lifestyle Cinema
                </span>
              </div>

              {/* Editorial Serif Headline */}
              <h1 className="font-editorial text-4xl sm:text-6xl xl:text-[4.65rem] font-medium leading-[1.06] tracking-tight text-[#181112]">
                Every Soul Has a Story.{" "}
                <span className="italic text-[#9E1928] block mt-1">
                  We Frame Forever.
                </span>
              </h1>

              {/* Subheadline */}
              <p className="mt-6 text-base sm:text-lg text-[#5C4A4D] max-w-xl font-normal leading-relaxed">
                Heirloom photography &amp; evocative cinema crafted for{" "}
                <span className="text-[#181112] font-semibold">Grand Weddings</span>,{" "}
                <span className="text-[#181112] font-semibold">Pre-Weddings</span>,{" "}
                <span className="text-[#181112] font-semibold">Baby &amp; Maternity</span>,{" "}
                <span className="text-[#181112] font-semibold">Business Shoots</span>, and{" "}
                <span className="text-[#181112] font-semibold">Milestone Celebrations</span>.
              </p>

              {/* Dual High-Converting CTAs */}
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <Button
                  onClick={() => openQuoteModal()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#9E1928] hover:bg-[#B81D2E] text-white font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 shadow-[0_14px_34px_rgba(158,25,40,0.3)] hover:shadow-[0_18px_42px_rgba(158,25,40,0.45)] hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="w-5 h-5" />
                </Button>

                <Button
                  onClick={() => scrollToSection("portfolio")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-[#FDF6F6] text-[#181112] border border-[#E8D5D7] hover:border-[#9E1928] font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 shadow-xs cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-[#9E1928] text-[#9E1928]" />
                  <span>See Best Works</span>
                </Button>
              </div>

              {/* Social Proof & Location Strip */}
              <div className="mt-10 pt-7 border-t border-[#E8D5D7] flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#5C4A4D]">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#9E1928] fill-[#9E1928]" />
                  <span className="font-medium text-[#181112]">250+ Love Stories &amp; Brands Framed</span>
                </div>
                <span className="hidden sm:inline text-[#E8D5D7]">•</span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#9E1928]" />
                  <span>Pan-India &amp; Worldwide Destinations</span>
                </div>
              </div>
            </div>

            {/* Right Framed Editorial Gallery Collage (White Matting + Crimson Accent Card) */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Main White-Matted Editorial Hero Frame */}
                <div className="p-3 sm:p-4 bg-white rounded-[2rem] border border-[#E8D5D7] shadow-[0_25px_70px_rgba(158,25,40,0.14)]">
                  <div className="relative aspect-[4/4.6] rounded-[1.5rem] overflow-hidden bg-[#181112]">
                    <Image unoptimized width={1200} height={800}
                      src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=85"
                      alt="Saga Of Souls Royal Crimson Bridal Portrait"
                      className="w-full h-full object-cover object-center animate-ken-burns"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181112]/70 via-transparent to-transparent" />

                    {/* Top Right Showreel Trigger Pill */}
                    <ButtonLink href="/films" variant="plain"
                      className="absolute top-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 hover:bg-white text-[#9E1928] text-xs font-bold shadow-lg transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-[#9E1928]" />
                      <span>Watch Wedding Films</span>
                    </ButtonLink>

                    {/* Bottom Caption inside Frame */}
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#FDE2E4]">
                          Featured Story • Udaipur
                        </p>
                        <p className="font-editorial italic text-2xl">
                          Crimson Vows at Lake Pichola
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Crimson & White Quick-Quote Card Overlap */}
                <div
                  onClick={() => openQuoteModal()}
                  className="hidden sm:flex items-center gap-4 p-4 pr-6 rounded-2xl bg-[#9E1928] text-white shadow-[0_18px_40px_rgba(158,25,40,0.35)] border border-white/20 absolute -bottom-6 -left-6 cursor-pointer hover:bg-[#B81D2E] transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#FDE2E4]">
                      2026–2027 Dates Open
                    </p>
                    <p className="text-sm font-semibold flex items-center gap-1.5">
                      <span>Check Availability in 30 Sec</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Scroll-to-Explore Indicator */}
          <div className="mt-12 lg:mt-14 flex justify-center">
            <Button
              onClick={() => scrollToSection("portfolio")}
              className="flex flex-col items-center gap-2 text-[#5C4A4D] hover:text-[#9E1928] transition-colors cursor-pointer group"
              aria-label="Scroll down to explore works"
            >
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">
                Scroll to Explore Works
              </span>
              <div className="w-[1.5px] h-9 bg-[#E8D5D7] relative overflow-hidden">
                <div className="w-full h-full bg-[#9E1928] animate-scroll-line" />
              </div>
            </Button>
          </div>
        </div>
      </section>

      <section
        id="portfolio"
        className="py-20 sm:py-28 bg-white text-[#181112] border-t border-[#E8D5D7]/70 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9E1928] font-bold mb-3">
                <span className="w-6 h-[1.5px] bg-[#9E1928]" />
                <span>Curated Archives</span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#181112] leading-tight">
                Best Works —{" "}
                <span className="italic text-[#9E1928]">Stills &amp; Cinema</span>
              </h2>
            </div>

            {/* Stills vs Films Toggle Pill */}
            <div className="inline-flex items-center p-1.5 rounded-full bg-[#FDF6F6] border border-[#E8D5D7] self-start lg:self-end">
              <Button
                onClick={() => setMediaFilter("all")}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  mediaFilter === "all"
                    ? "bg-[#9E1928] text-white shadow-xs"
                    : "text-[#5C4A4D] hover:text-[#9E1928]"
                }`}
              >
                All Media
              </Button>
              <Button
                onClick={() => setMediaFilter("photo")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  mediaFilter === "photo"
                    ? "bg-[#9E1928] text-white shadow-xs"
                    : "text-[#5C4A4D] hover:text-[#9E1928]"
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Photos</span>
              </Button>
              <Button
                onClick={() => setMediaFilter("film")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  mediaFilter === "film"
                    ? "bg-[#9E1928] text-white shadow-xs"
                    : "text-[#5C4A4D] hover:text-[#9E1928]"
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>Films</span>
              </Button>
            </div>
          </div>

          {/* Interactive Category Filter Tabs (Includes 'Other') */}
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {[
              "All Works",
              "Weddings",
              "Pre-Wedding",
              "Baby & Maternity",
              "Business Shoots",
              "Other"
            ].map((category) => {
              const isActive = activeCategory === category;
              return (
                <Button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? "bg-[#9E1928] text-white border-[#9E1928] shadow-[0_6px_18px_rgba(158,25,40,0.22)]"
                      : "bg-[#FDF6F6] text-[#5C4A4D] border-[#E8D5D7] hover:border-[#9E1928] hover:text-[#9E1928]"
                  }`}
                >
                  {category}
                </Button>
              );
            })}
          </div>

          <div className="mb-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/galleries" variant="secondary">View Galleries</ButtonLink>
            <ButtonLink href="/films" variant="secondary">View Films</ButtonLink>
          </div>

          {/* Editorial Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPortfolio.map((item) => (
              <Button
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className={`group relative text-left rounded-2xl overflow-hidden bg-[#181112] border border-[#E8D5D7] cursor-pointer shadow-xs hover:shadow-[0_20px_50px_rgba(158,25,40,0.16)] transition-all duration-500 ${
                  item.aspect === "wide" ? "sm:col-span-2" : ""
                }`}
              >
                <div className="aspect-[4/5] sm:h-[420px] w-full overflow-hidden">
                  <Image unoptimized width={1200} height={800}
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-95 group-hover:opacity-100"
                  />
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#181112]/90 via-[#181112]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-white/95 text-[#9E1928] shadow-xs">
                    {item.category}
                  </span>

                  {item.type === "film" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#9E1928] text-white shadow-lg">
                      <Play className="w-3 h-3 fill-white" />
                      <span>{item.duration}</span>
                    </span>
                  ) : (
                    <span className="p-2 rounded-full bg-white/90 text-[#9E1928] opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                      <Camera className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                {/* Center Play Ring for Film Cards */}
                {item.type === "film" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-14 h-14 rounded-full bg-white/95 text-[#9E1928] flex items-center justify-center shadow-[0_0_30px_rgba(158,25,40,0.45)] transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-6 h-6 fill-[#9E1928] ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Bottom Title & Location */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <p className="text-xs text-[#FDE2E4] flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3 h-3 text-[#FF8FA3]" />
                    <span>{item.location}</span>
                  </p>
                  <h3 className="font-editorial text-2xl text-white leading-snug group-hover:text-[#FDE2E4] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Button>
            ))}
          </div>

          {/* Portfolio Bottom Crimson & White CTA Banner */}
          <div className="mt-14 p-7 sm:p-9 rounded-3xl bg-[#9E1928] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_rgba(158,25,40,0.25)]">
            <div className="text-center md:text-left">
              <p className="text-xs uppercase tracking-[0.25em] text-[#FDE2E4] font-semibold mb-1">
                Planning Your Special Date?
              </p>
              <h3 className="font-editorial text-2xl sm:text-4xl">
                Loved our visual storytelling? Let’s craft yours.
              </h3>
            </div>
            <Button
              onClick={() => openQuoteModal()}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#FDF6F6] text-[#9E1928] font-bold px-8 py-4 rounded-full transition-all cursor-pointer shrink-0 shadow-lg"
            >
              <span>Request Custom Quote</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 sm:py-28 bg-[#FDF6F6] border-t border-[#E8D5D7] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9E1928] font-bold mb-3">
              <span className="w-6 h-[1.5px] bg-[#9E1928]" />
              <span>What We Frame</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#181112] leading-tight">
              Tailored Collections for{" "}
              <span className="italic text-[#9E1928]">Every Milestone</span>
            </h2>
            <p className="mt-4 text-[#5C4A4D] text-base sm:text-lg leading-relaxed">
              Whether it’s a multi-day royal wedding, an intimate maternity session, a commercial brand film, or a custom celebration, select your shoot category below for a tailored estimate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                className="group rounded-3xl bg-white border border-[#E8D5D7] hover:border-[#9E1928]/50 overflow-hidden flex flex-col justify-between transition-all duration-500 shadow-xs hover:shadow-[0_20px_50px_rgba(158,25,40,0.12)]"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <Image unoptimized width={1200} height={800}
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#9E1928] font-editorial text-xl italic font-bold shadow-xs">
                      {service.number}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E1928] font-semibold mb-1">
                      {service.subtitle}
                    </p>
                    <h3 className="font-editorial text-3xl text-[#181112] mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#5C4A4D] leading-relaxed mb-5">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {service.deliverables.map((feat) => (
                        <span
                          key={feat}
                          className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#FDF6F6] text-[#181112] border border-[#E8D5D7]"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-1">
                  <Button
                    onClick={() => openQuoteModal(service.id)}
                    className="w-full py-3.5 px-5 rounded-xl bg-[#FDF6F6] group-hover:bg-[#9E1928] text-[#9E1928] group-hover:text-white border border-[#E8D5D7] group-hover:border-[#9E1928] font-semibold text-sm flex items-center justify-between transition-all duration-300 cursor-pointer"
                  >
                    <span>Inquire for {service.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="philosophy"
        className="py-20 sm:py-28 bg-white text-[#181112] border-t border-[#E8D5D7]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative p-3 bg-[#FDF6F6] rounded-[2rem] border border-[#E8D5D7] shadow-xl">
                <div className="relative rounded-[1.5rem] overflow-hidden">
                  <Image unoptimized width={900} height={1125}
                    src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=85"
                    alt="Saga Of Souls Filmmakers"
                    className="w-full aspect-[4/5] object-cover"
                  />
                </div>
                <div className="mt-3 p-4 rounded-2xl bg-[#9E1928] text-white">
                  <p className="font-editorial italic text-xl">
                    “We don’t stage moments; we preserve the pulse between two breaths.”
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9E1928] font-bold">
                <span className="w-6 h-[1.5px] bg-[#9E1928]" />
                <span>About Saga Of Souls</span>
              </div>

              <h2 className="font-editorial text-4xl sm:text-5xl text-[#181112] leading-tight">
                Where Fine-Art Editorial Meets Raw Human Emotion.
              </h2>

              <p className="text-[#5C4A4D] text-base sm:text-lg leading-relaxed">
                At <strong className="text-[#181112]">Saga Of Souls</strong>, we believe photographs and films grow more precious with every passing decade. Our team of visual directors, candid photographers, and colorists blend cinema-grade optics with heartfelt warmth—so you can relive not just how your day looked, but how it felt.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#E8D5D7]">
                <div>
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#9E1928]">
                    250+
                  </p>
                  <p className="text-xs sm:text-sm text-[#5C4A4D] mt-1">
                    Weddings &amp; Shoots
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#181112]">
                    4K RAW
                  </p>
                  <p className="text-xs sm:text-sm text-[#5C4A4D] mt-1">
                    Cinema Color Grading
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#9E1928]">
                    100%
                  </p>
                  <p className="text-xs sm:text-sm text-[#5C4A4D] mt-1">
                    Bespoke Storytelling
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  onClick={() => openQuoteModal()}
                  className="inline-flex items-center gap-3 bg-[#9E1928] hover:bg-[#B81D2E] text-white font-semibold px-8 py-4 rounded-full transition-all shadow-[0_12px_30px_rgba(158,25,40,0.28)] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#FDE2E4]" />
                  <span>Check Availability &amp; Get Quote</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed bottom-5 right-5 z-30">
        <Button
          onClick={() => openQuoteModal()}
          className="inline-flex items-center gap-2.5 bg-[#9E1928] hover:bg-[#B81D2E] text-white font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-full shadow-[0_12px_35px_rgba(158,25,40,0.45)] border-2 border-white transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#FDE2E4]" />
          <span>Get a Quote</span>
        </Button>
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#181112]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white border border-[#E8D5D7] rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/95 text-[#181112] hover:text-[#9E1928] border border-[#E8D5D7] shadow-md cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </Button>

            <div className="relative aspect-video bg-[#181112] overflow-hidden">
              <Image unoptimized width={1200} height={800}
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
              />
              {lightboxItem.type === "film" && (
                <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-[#9E1928] text-white flex items-center justify-center shadow-2xl mb-3 border-2 border-white">
                    <Play className="w-7 h-7 fill-white ml-0.5" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.25em] text-white font-semibold">
                    4K Cinematic Film Preview • {lightboxItem.duration}
                  </p>
                  <ButtonLink href="/films" variant="secondary" className="mt-3">Browse Films</ButtonLink>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#9E1928] font-bold uppercase tracking-wider mb-1">
                  <span>{lightboxItem.category}</span>
                  <span>•</span>
                  <span>{lightboxItem.location}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#181112]">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#5C4A4D] mt-1">{lightboxItem.caption}</p>
              </div>

              <Button
                onClick={() => {
                  const cat =
                    lightboxItem.category === "Weddings"
                      ? "Wedding"
                      : lightboxItem.category === "Business Shoots"
                      ? "Business Shoot"
                      : lightboxItem.category;
                  setLightboxItem(null);
                  openQuoteModal(cat);
                }}
                className="shrink-0 bg-[#9E1928] hover:bg-[#B81D2E] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-md"
              >
                Book Similar Shoot
              </Button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
