// =============================================================================
// ARTIST DATA
// =============================================================================
// All editable content is centralized here for easy updates.
// Update values here rather than hunting through components.
// =============================================================================

export const artist = {
  name: "JadenIsBored",
  tagline: "DJ / Producer / Creator",
  location: "Los Angeles",
  availability: "Available Worldwide",
  bio: "JadenIsBored is a Southern California-based DJ, producer, and creator blending K-pop, K-hip-hop, dance music, electronic music, and open-format influences into high-energy live sets and original mashups.",
} as const;

// =============================================================================
// SOCIAL LINKS
// =============================================================================
// Update URLs when ready. Set to null or empty string if not yet available.

export const socials = {
  instagram: "https://instagram.com/jadenisbored", // TODO: Update with real URL
  tiktok: "https://tiktok.com/@jadenisbored", // TODO: Update with real URL
  youtube: "https://youtube.com/@jadenisbored", // TODO: Update with real URL
  soundcloud: "https://soundcloud.com/jadenisbored", // TODO: Update with real URL
  spotify: "", // TODO: Add when available
} as const;

// =============================================================================
// CONTACT
// =============================================================================

export const contact = {
  bookingEmail: "booking@example.com", // TODO: Update with real email
  pressEmail: "", // TODO: Add when available
  managementEmail: "", // TODO: Add when available
} as const;

// =============================================================================
// REACH / METRICS
// =============================================================================
// Update these numbers as they change.

export const reach = {
  followers: "500K+",
  followersLabel: "Followers Across Platforms",
  views: "310M+",
  viewsLabel: "Total Views",
} as const;

// =============================================================================
// PERFORMANCES
// =============================================================================
// Add new performances here. Only include confirmed/completed shows.

export interface Performance {
  id: string;
  event: string;
  venue?: string;
  location: string;
  country: string;
  year: number;
  date?: string; // Optional specific date
  image?: string; // Path to image in /public/images/live/
  video?: string; // Optional video URL
  featured?: boolean; // Highlight on homepage
}

export const performances: Performance[] = [
  {
    id: "kpop-days-nibiru-2026",
    event: "KPOP DAYS",
    venue: "Nibiru Festival",
    location: "Romania",
    country: "Romania",
    year: 2026,
    featured: true,
    // TODO: Add image path when available, e.g.:
    // image: "/images/live/kpop-days-romania.jpg",
  },
  // Add more performances as they happen:
  // {
  //   id: "example-show",
  //   event: "Event Name",
  //   venue: "Venue Name",
  //   location: "City",
  //   country: "Country",
  //   year: 2026,
  //   image: "/images/live/example.jpg",
  // },
];

// =============================================================================
// BOOKING CATEGORIES
// =============================================================================

export const bookingCategories = [
  "Festivals",
  "Concert Support",
  "Clubs",
  "K-pop Events",
  "Brand Events",
  "Private Events",
] as const;

// =============================================================================
// MUSIC / RELEASES
// =============================================================================
// Add releases, mixes, and embeds here.

export interface MusicItem {
  id: string;
  title: string;
  type: "release" | "mix" | "mashup" | "remix";
  platform: "soundcloud" | "spotify" | "youtube";
  embedUrl?: string; // Embed URL for the platform
  externalUrl?: string; // Link to open in new tab
  coverImage?: string; // Path to cover art
  year?: number;
}

export const music: MusicItem[] = [
  // TODO: Add music items when available
  // Example:
  // {
  //   id: "summer-mix-2026",
  //   title: "Summer Mix 2026",
  //   type: "mix",
  //   platform: "soundcloud",
  //   embedUrl: "https://w.soundcloud.com/player/?url=...",
  //   externalUrl: "https://soundcloud.com/jadenisbored/...",
  //   year: 2026,
  // },
];

// =============================================================================
// NAVIGATION
// =============================================================================

export const navigation = [
  { label: "Live", href: "#live" },
  { label: "About", href: "#about" },
  { label: "Music", href: "#music" },
  { label: "Reach", href: "#reach" },
  { label: "Contact", href: "#contact" },
] as const;

// =============================================================================
// HERO MEDIA
// =============================================================================
// Configure hero background. Supports image or video.

export const heroMedia = {
  type: "image" as "image" | "video",
  // For image:
  imageSrc: "/images/hero/hero-bg.jpg", // TODO: Add your hero image
  imageAlt: "JadenIsBored performing live",
  // For video (when ready):
  // type: "video",
  // videoSrc: "/videos/hero/hero-loop.mp4",
  // videoPoster: "/images/hero/hero-poster.jpg",
} as const;
