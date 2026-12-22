export const FILMS_CATALOG = [
  {
    id: "film-1",
    coupleName: "Aarav & Meera",
    filmTitle: "Crimson Vows Over Lake Pichola — Official Wedding Film",
    category: "Wedding Films",
    duration: "14:28",
    location: "The Oberoi Udaivilas, Udaipur",
    date: "Winter 2025",
    youtubeId: "aqz-KE-bpKQ",
    thumbnail:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
    synopsis:
      "Set against the regal marble courtyards of Udaipur, Aarav & Meera’s three-day celebration weaves together sacred sunrise rituals, heirloom crimson silk, and unscripted tears of joy."
  },
  {
    id: "film-2",
    coupleName: "Rohan & Devika",
    filmTitle: "Whispers of Monsoon — Pre-Wedding Short Film",
    category: "Pre-Wedding",
    duration: "03:42",
    location: "Munnar Tea Estates, Kerala",
    date: "Monsoon 2025",
    youtubeId: "LXb3EKWsInQ",
    thumbnail:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    synopsis:
      "Shot on 4K anamorphic lenses high above the emerald tea hills of Munnar, capturing quiet intimacy, mist-drenched mornings, and seven years of friendship."
  },
  {
    id: "film-3",
    coupleName: "Kabir & Ananya",
    filmTitle: "Sacred Flames by the Ganges — Cinematic Teaser",
    category: "Teasers",
    duration: "04:15",
    location: "Rishikesh, Uttarakhand",
    date: "Autumn 2025",
    youtubeId: "ysz5S6PUM-U",
    thumbnail:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
    synopsis:
      "With temple bells echoing across the riverbanks at twilight, Kabir & Ananya exchanged timeless vows surrounded by their closest family."
  },
  {
    id: "film-4",
    coupleName: "Vikram & Diya",
    filmTitle: "A North Kolkata Rajbari Union — Feature Film",
    category: "Wedding Films",
    duration: "18:05",
    location: "Kolkata, West Bengal",
    date: "Winter 2025",
    youtubeId: "ScMzIvxBSi4",
    thumbnail:
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1200&q=85",
    synopsis:
      "From the resonant beats of the dhak during Shubho Drishti to an emotional Sindoor Daan inside a 19th-century heritage mansion in Kolkata."
  },
  {
    id: "film-5",
    coupleName: "Sahil & Naina",
    filmTitle: "Roka & Ring Ceremony — Soulful Highlights",
    category: "Engagements",
    duration: "03:18",
    location: "New Delhi",
    date: "Spring 2026",
    youtubeId: "M7lc1UVf-VE",
    thumbnail:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85",
    synopsis:
      "An intimate afternoon of floral elegance, heartfelt family toasts, and candid laughter marking the beginning of Sahil & Naina’s forever."
  },
  {
    id: "film-6",
    coupleName: "Dev & Tara",
    filmTitle: "Sunset Tides & Forever Promises — Destination Film",
    category: "Destination",
    duration: "11:50",
    location: "South Goa",
    date: "Winter 2026",
    youtubeId: "jNQXAC9IVRw",
    thumbnail:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
    synopsis:
      "Barefoot on the golden sands of South Goa, Dev & Tara brought together loved ones from across three continents for an unforgettable coastal celebration."
  }
];

export type FilmEntry = (typeof FILMS_CATALOG)[number];
