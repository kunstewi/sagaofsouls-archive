const VERIFIED_WEDDING_IMAGES = [
  { url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1525772764200-be829a350797?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1509927083803-4bd519298ac4?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80", ratio: "landscape" },
  { url: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?auto=format&fit=crop&w=900&q=80", ratio: "portrait" },
  { url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=80&sat=15", ratio: "landscape" }
];

// Helper to create distinct 28-photo sequences per couple
const buildCouplePhotos = (coupleId: string, offset: number) => {
  const total = VERIFIED_WEDDING_IMAGES.length;
  return Array.from({ length: total }, (_, idx) => {
    const source = VERIFIED_WEDDING_IMAGES[(idx + offset) % total];
    return {
      id: `${coupleId}-photo-${idx + 1}`,
      index: idx + 1,
      src: source.url,
      ratio: source.ratio,
      filename: `${coupleId.toUpperCase()}_SOS_${String(idx + 1).padStart(3, "0")}.jpg`
    };
  });
};

const INDEX_GALLERIES = [
  {
    id: "aarav-meera",
    coupleName: "Aarav & Meera",
    galleryTitle: "Crimson Vows Over Lake Pichola — Editorial Wedding Stills",
    category: "Weddings",
    location: "The Oberoi Udaivilas, Udaipur",
    date: "Winter 2025",
    coverImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "rohan-devika",
    coupleName: "Rohan & Devika",
    galleryTitle: "Whispers of Monsoon — Pre-Wedding Portrait Series",
    category: "Pre-Wedding",
    location: "Munnar Tea Estates, Kerala",
    date: "Monsoon 2025",
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "kabir-ananya",
    coupleName: "Kabir & Ananya",
    galleryTitle: "Sacred Flames by the Ganges — Intimate Union",
    category: "Intimate",
    location: "Rishikesh, Uttarakhand",
    date: "Autumn 2025",
    coverImage:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "vikram-diya",
    coupleName: "Vikram & Diya",
    galleryTitle: "A North Kolkata Rajbari Union — Heritage Stills",
    category: "Weddings",
    location: "Kolkata, West Bengal",
    date: "Winter 2025",
    coverImage:
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "sahil-naina",
    coupleName: "Sahil & Naina",
    galleryTitle: "Roka & Ring Ceremony — Fine Art Chronicles",
    category: "Engagements",
    location: "New Delhi",
    date: "Spring 2026",
    coverImage:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "dev-tara",
    coupleName: "Dev & Tara",
    galleryTitle: "Sunset Tides & Forever Promises — Coastal Stills",
    category: "Destination",
    location: "South Goa",
    date: "Winter 2026",
    coverImage:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85"
  }
];
const RIYA_AND_RAJ = {
  id: "riya-raj",
  coupleName: "Riya & Raj",
  galleryTitle: "Kolkata Heritage Courtyard — Wedding Stills",
  category: "Weddings",
  location: "Kolkata Heritage Courtyard",
  date: "Winter 2025",
  coverImage: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85",
};

export const GALLERIES = [...INDEX_GALLERIES, RIYA_AND_RAJ].map((gallery, index) => ({
  ...gallery,
  photos: buildCouplePhotos(gallery.id, index * 5),
}));

export type Gallery = (typeof GALLERIES)[number];
export const galleryHref = (id: string) => `/galleries/${id}`;
