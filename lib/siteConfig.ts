/**
 * siteConfig.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for all owner-supplied details.
 *
 * HOW TO FILL IN PLACEHOLDERS
 * ----------------------------
 * Search for the string  PLACEHOLDER_  in this file.
 * Replace each value with the real data before deploying to production.
 * Any page that reads a PLACEHOLDER_ value will suppress that section
 * automatically — nothing fake will appear on the live site.
 *
 * Fields marked CONFIRMED are safe to publish as-is.
 * Fields marked OWNER MUST CONFIRM require the owner's approval before use.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── Helper ──────────────────────────────────────────────────────────────────
/** Returns true when a value is a filled-in real value (not a placeholder). */
export function isReady(value: string | null | undefined): boolean {
  if (!value) return false;
  return !value.startsWith("PLACEHOLDER_");
}

// ─── Base URL & Canonical Configuration ───────────────────────────────────────
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.johnbalconysafetynets.com").replace(/\/+$/, "");

/**
 * Generates an absolute URL using the canonical base URL without trailing slash issues.
 */
export function canonicalUrl(path: string = ""): string {
  if (!path || path === "/") return SITE_URL;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath.replace(/\/+$/, "")}`;
}

// ─── Brand ───────────────────────────────────────────────────────────────────
export const brand = {
  name: "John Enterprises",           // CONFIRMED
  tagline: "Balcony Safety Nets & Invisible Grills",
  baseUrl: SITE_URL,
  logoUrl: `${SITE_URL}/logo.png`,
  faviconUrl: "/logo.ico",
};

// ─── Default / Chennai contact ────────────────────────────────────────────────
export const defaultContact = {
  phone: "+91 72000 92393",           // CONFIRMED
  phoneHref: "tel:+917200092393",
  whatsapp: "917200092393",           // CONFIRMED  (used as wa.me/XXXXXXX)
  email: "johnsafetynets7@gmail.com", // CONFIRMED
};

// ─── Coimbatore contact ───────────────────────────────────────────────────────
// OWNER: Fill in the values below before going live.
export const coimbatoreContact = {
  /**
   * Coimbatore phone number.
   * OWNER MUST CONFIRM: Replace with the real Coimbatore number, e.g. "+91 72000 92393"
   * If the same number covers Coimbatore, copy it here.
   */
  phone: "PLACEHOLDER_CBE_PHONE",
  phoneHref: "PLACEHOLDER_CBE_PHONE_HREF",   // e.g. "tel:+917200092393"

  /**
   * WhatsApp number for Coimbatore enquiries (digits only, no + or spaces).
   * OWNER MUST CONFIRM: e.g. "917200092393"
   */
  whatsapp: "PLACEHOLDER_CBE_WHATSAPP",

  /**
   * Email for Coimbatore enquiries.
   * OWNER MUST CONFIRM: e.g. "johnsafetynets7@gmail.com"
   */
  email: "PLACEHOLDER_CBE_EMAIL",

  /**
   * Coimbatore service address (displayed in footer and schema).
   * OWNER MUST CONFIRM: e.g. "RS Puram, Coimbatore, Tamil Nadu – 641002"
   */
  address: "PLACEHOLDER_CBE_ADDRESS",

  /**
   * Google Maps embed URL for Coimbatore location.
   * OWNER MUST CONFIRM: Paste your Google Maps embed src here.
   */
  mapEmbedUrl: "PLACEHOLDER_CBE_MAP_URL",

  /**
   * Opening hours string.
   * OWNER MUST CONFIRM: e.g. "Mon – Sun, 8 AM – 8 PM"
   */
  openingHours: "PLACEHOLDER_CBE_HOURS",

  /** WGS-84 coordinates for Coimbatore (used in LocalBusiness schema). */
  coordinates: { lat: 11.0168, lng: 76.9558 }, // CONFIRMED (city centre)
};

// ─── Social media ─────────────────────────────────────────────────────────────
export const social = {
  /**
   * OWNER MUST CONFIRM: Verify these are the correct handles / URLs.
   */
  instagram: "https://instagram.com/johnenterprises_safetynets",
  facebook: "https://facebook.com/johnenterprisessafetynets",
  twitter: "https://twitter.com/johnsafetynets",
  youtube: "PLACEHOLDER_YOUTUBE_URL",   // Set to null or fill in URL
};

// ─── Trust claims ─────────────────────────────────────────────────────────────
/**
 * OWNER: Set each claim only when you can verify it.
 * Leave as null to suppress it everywhere on the site.
 *
 * googleRating   — Must match your verified Google Business Profile rating.
 * reviewCount    — Must be the actual number of Google reviews.
 * projectCount   — Approximate number of completed projects.
 * isoCertified   — Set to true only if ISO certificate is current and on-hand.
 * loadTested     — The cable tensile spec from manufacturer data sheet (safe to show).
 * warrantyYears  — Warranty backed by written certificate given to customers.
 */
export const trustClaims = {
  googleRating: null as string | null,      // OWNER MUST CONFIRM: e.g. "4.9"
  reviewCount: null as string | null,       // OWNER MUST CONFIRM: e.g. "520"
  projectCount: null as string | null,      // OWNER MUST CONFIRM: e.g. "500+"
  isoCertified: false as boolean,           // OWNER MUST CONFIRM
  loadTested: "400kg+",                     // CONFIRMED (manufacturer spec)
  warrantyYears: "5",                       // CONFIRMED (written warranty given)
  serviceYears: "10+",                      // CONFIRMED
};

// ─── Google verification ──────────────────────────────────────────────────────
export const googleVerification = "p5yGXwViT7sjb0FrwubUroEyZHrtTSh-VDhA4qsn7Mw"; // CONFIRMED

// ─── GA4 ──────────────────────────────────────────────────────────────────────
/**
 * Set NEXT_PUBLIC_GA4_ID in .env.local
 * OWNER MUST CONFIRM: Paste your GA4 Measurement ID (G-XXXXXXXXXX).
 */
export const ga4MeasurementId = process.env.NEXT_PUBLIC_GA4_ID ?? "";

// ─── Pricing (confirmed from existing site) ───────────────────────────────────
export const pricing = {
  balconyNets: { min: 18, max: 28, unit: "per sq.ft", currency: "₹" },        // CONFIRMED
  invisibleGrills: { min: 110, max: 160, unit: "per sq.ft", currency: "₹" },  // CONFIRMED
};

// ─── Coimbatore Tier-1 neighbourhoods (for nav + footer links) ────────────────
export const coimbatoreAreas = [
  "saravanampatti",
  "rs-puram",
  "peelamedu",
  "gandhipuram",
  "vadavalli",
  "race-course",
  "singanallur",
  "ganapathy",
  "sulur",
  "kovaipudur",
] as const;

export type CoimbatoreArea = typeof coimbatoreAreas[number];

// ─── Coimbatore service slugs ─────────────────────────────────────────────────
export const coimbatoreServiceSlugs = [
  "balcony-safety-nets",
  "invisible-grills",
  "pigeon-safety-nets",
  "child-safety-nets",
  "pet-safety-nets",
  "sports-practice-nets",
  "cloth-hanger-services",
  "duct-area-nets",
  "monkey-safety-nets",
  "staircase-invisible-grills",
  "coconut-tree-safety-nets",
  "bird-spikes",
  "mosquito-nets",
  "industrial-safety-nets",
  "terrace-top-safety-nets",
  "car-parking-pool-safety-nets",
] as const;

export type CoimbatoreServiceSlug = typeof coimbatoreServiceSlugs[number];
