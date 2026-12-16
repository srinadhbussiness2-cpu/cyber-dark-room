/**
 * Single place for business facts that must be CONFIRMED before launch
 * (blueprint section 12). Anything left as `null` renders as
 * "To be confirmed" (or is hidden) — nothing is invented.
 */
export const TBC_LABEL = "To be confirmed";

export const siteConfig = {
  name: "CyberDarkRoom",
  tagline: "Secure. Defend. Empower.",
  brandStatement: "A Cybersecurity Services & Professional Training Company",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",

  /** Registered company / proprietorship name. */
  legalName: null as string | null,

  contact: {
    businessEmail: null as string | null, // e.g. "business@yourdomain.com"
    trainingEmail: null as string | null, // e.g. "training@yourdomain.com"
    privacyEmail: null as string | null,
    phone: null as string | null,
    whatsapp: null as string | null, // full https://wa.me/... link
    address: null as string | null,
    hours: null as string | null,
  },

  social: {
    linkedin: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
  },

  /** Set to true only after a qualified professional has reviewed the legal pages. */
  legalReviewed: false,

  /** Which flags must be true before the site makes the matching claim. */
  claims: {
    certificatesOffered: null as boolean | null,
    placementSupport: null as boolean | null,
  },
};

export const orTbc = (v: string | null | undefined) => (v && v.trim() ? v : TBC_LABEL);
export const isSet = (v: string | null | undefined): v is string => !!v && !!v.trim();
