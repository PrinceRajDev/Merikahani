/**
 * assets.js — Original CDN asset URLs
 *
 * All images and videos are served directly from the original CDN.
 * Base: https://d1yei2z3i6k35z.cloudfront.net/2701321/
 *
 * Rules:
 *  - Never replace these URLs with placeholders or stock images.
 *  - Never generate new images.
 *  - Add any new season assets in the same pattern when instructed.
 */

const CDN = 'https://d1yei2z3i6k35z.cloudfront.net/2701321'

// ─── Logos ────────────────────────────────────────────────────────────────
export const LOGOS = {
  /** Primary MKMK logo — white book icon + Hindi lettering + "Magic of Writing" */
  mkmkLogo: `${CDN}/669f75acae587_mkmklogonew.png`,
}

// ─── Hero / Scroll Indicator ──────────────────────────────────────────────
export const HERO = {
  /** Animated green chevron scroll-down arrow used in the hero */
  arrowDownGreen: `${CDN}/6697a67a10c87_arrow-down-green.gif`,
}

// ─── Host ─────────────────────────────────────────────────────────────────
export const HOST = {
  /** Legacy key for the trophy collage shown in Benefit #7. */
  shalinSoniPhoto: `${CDN}/66a2080b25021_AUTHOR2.jpg`,
}

// ─── Benefit Section Images ───────────────────────────────────────────────
export const BENEFITS = {
  /** Benefit #2 — 10,000+ Guaranteed Views supporting graphic */
  tenKViews: `${CDN}/669f7778c7192_10000views.jpg`,

  /** Benefit #1 — Personal Author Interview collage (WhatsApp image 1) */
  interviewCollage1: `${CDN}/669a45869547d_WhatsAppImage2024-07-19at4.15.58PM.jpeg`,

  /** Benefit #1 — Personal Author Interview collage (WhatsApp image 2) */
  interviewCollage2: `${CDN}/669a459c7bda3_WhatsAppImage2024-07-19at4.15.58PM1.jpeg`,

  /** Benefit #1 — Personal Author Interview collage (WhatsApp image 3) */
  interviewCollage3: `${CDN}/669a45c61a013_WhatsAppImage2024-07-19at4.15.58PM2.jpeg`,

  /** Benefit #5 — Book Promotion / Amazon link visual */
  bookPromotion: `${CDN}/669a442e9f005_bookshow.jpg`,

  /** Benefit #6 — Certificate of Participation template */
  certificateTemplate: `${CDN}/669aaee19abcd_retro-certificate-template.png`,

  /** Legacy key for the crossed-out total-value graphic in the original summary. */
  momentoPhoto: `${CDN}/66a1f6ea31b34_Untitled-1.jpg`,
}

// ─── Season Gallery / Previous Seasons ───────────────────────────────────
export const SEASONS = {
  /** Season collage photo 1 — group interview screenshot */
  collage1: `${CDN}/669a5046ec3c1_mkmk.jpg`,

  /** Season collage photo 2 */
  collage2: `${CDN}/669f85dd8c78a_mkmk2.jpg`,

  /** Season collage photo 3 */
  collage3: `${CDN}/669f86ce053aa_mkmk3.jpg`,

  /** Season 10 highlight image */
  season10: `${CDN}/6900ac130b38a_SEASON10.png`,

  /** Host award photograph shown in Benefit #4. */
  recentPromo1: `${CDN}/6823470df150d_1.png`,

  /** Host award photograph shown in Benefit #4. */
  recentPromo2: `${CDN}/68234720681fe_2.png`,

  /** Host award photograph shown in Benefit #4. */
  recentPromo3: `${CDN}/68234732edc60_3.png`,
}

// ─── Videos ───────────────────────────────────────────────────────────────
export const VIDEOS = {
  /**
   * Main Season 11 promo video — played in the hero.
   * Poster: posterMainPromo
   */
  mainPromo: `${CDN}/6a2fc928e23c98.80607613_WhatsAppVideo2026-06-15at12.16.02PM.mp4`,

  /** Poster/thumbnail for the main promo video */
  posterMainPromo: `${CDN}/6a2fc90d9d5c54.16367309_WhatsAppImage2026-06-15at1.17.11PM.jpeg`,

  /** Season 1 Trailer */
  season1Trailer: `${CDN}/66a2139214260_Season1Trailer.mp4`,

  /** Season 2 Trailer */
  season2Trailer: `${CDN}/669fa10b5920b_S2trailermkmk.mp4`,

  /** Season 3 Trailer */
  season3Trailer: `${CDN}/66a2296e3dd2b_Season3Trailer.mp4`,

  /** Season 4 Trailer */
  season4Trailer: `${CDN}/66a3334f50414_MKMKSeason4Trailer.mp4`,

  /** Season 5 Trailer */
  season5Trailer: `${CDN}/66a382baeb3fa_MKMKS5Trailer-MadewithClipchamp.mp4`,

  /** Season 11 Trailer */
  season11Trailer: `${CDN}/68248c543decf_trailer.mp4`,
}

// ─── Default export (all assets flat) ────────────────────────────────────
export const ASSETS = {
  ...LOGOS,
  ...HERO,
  ...HOST,
  ...BENEFITS,
  ...SEASONS,
  ...VIDEOS,
}
