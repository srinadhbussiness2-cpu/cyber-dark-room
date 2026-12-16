// Static preview build (no server features): STATIC_EXPORT=1 npm run build
const staticExport = process.env.STATIC_EXPORT === "1";

// Optional privacy-friendly analytics (see .env.example)
const analytics = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ? " https://plausible.io" : "";

// Media served from another host (NEXT_PUBLIC_MEDIA_BASE) must be allowed explicitly.
let mediaOrigin = "";
try { if (process.env.NEXT_PUBLIC_MEDIA_BASE) mediaOrigin = " " + new URL(process.env.NEXT_PUBLIC_MEDIA_BASE).origin; } catch { /* ignore bad value */ }

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${analytics}`, // Next.js inline bootstrap scripts; tighten with nonces if you add middleware
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${mediaOrigin}`,
  `media-src 'self' blob:${mediaOrigin}`,
  "font-src 'self' data:",
  `connect-src 'self'${analytics}${mediaOrigin}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // HSTS: confirm HTTPS works on your final domain before relying on this.
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(staticExport
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : { async headers() { return [{ source: "/:path*", headers: securityHeaders }]; } }),
};

export default config;
