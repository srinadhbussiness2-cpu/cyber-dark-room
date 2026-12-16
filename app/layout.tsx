import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BootScreen } from "@/components/fx/BootScreen";
import { FxLayer } from "@/components/fx/FxLayer";
import { siteConfig } from "@/lib/site-config";
import { organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "CyberDarkRoom | Cybersecurity Services & Professional Training", template: "%s | CyberDarkRoom" },
  description:
    "CyberDarkRoom provides cybersecurity services including VAPT, ethical hacking, API security, SOC and incident response, alongside practical cybersecurity training programs.",
  alternates: { canonical: "/" },
  openGraph: { siteName: siteConfig.name, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#030507", width: "device-width", initialScale: 1, colorScheme: "dark" };

const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

// Runs before paint: skip the intro if it was already shown in this browser session.
const bootCheck = `try{if(sessionStorage.getItem('cdr-booted'))document.documentElement.setAttribute('data-booted','')}catch(e){document.documentElement.setAttribute('data-booted','')}`;

const warnings = [
  "ALL TESTING IS AUTHORIZED AND SCOPED",
  "UNAUTHORIZED ACCESS IS A CRIME",
  "THREATS DO NOT SLEEP",
  "SECURE // DEFEND // EMPOWER",
  "LEARN THE ATTACK. BUILD THE DEFENCE.",
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootCheck }} />
        <noscript><style>{`#boot{display:none!important}`}</style></noscript>
      </head>
      <body>
        <BootScreen />
        <div className="ticker relative z-[41] border-b border-blood/40 bg-[#14030a] py-1.5 font-mono text-[11px] uppercase tracking-[0.3em] text-blood" aria-hidden="true">
          <div>{[...warnings, ...warnings].map((w, i) => <span key={i} className="mx-6">⚠ {w}</span>)}</div>
        </div>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <FxLayer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        {plausibleDomain && <Script defer data-domain={plausibleDomain} src="https://plausible.io/js/script.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
