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
    businessEmail: "cyberdarkroom.in@gmail.com" as string | null,
    trainingEmail: "darkpsycho546@gmail.com" as string | null,
    privacyEmail: null as string | null,
    /** Shown as written; `tel` is the dialable form (India, +91). */
    phones: [
      { display: "+91 73311 76488", tel: "+917331176488" },
      { display: "+91 93471 72201", tel: "+919347172201" },
    ] as { display: string; tel: string }[],
    whatsapp: [
      { display: "+91 73311 76488", href: "https://wa.me/917331176488" },
      { display: "+91 93471 72201", href: "https://wa.me/919347172201" },
    ] as { display: string; href: string }[],
    address: null as string | null,
    hours: null as string | null,
  },

  social: {
    linkedin: "https://www.linkedin.com/in/cyber-room-5189ba456/" as string | null,
    instagram: "https://www.instagram.com/cyberdarkroom" as string | null,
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
