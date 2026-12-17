"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { play, ready, setEnabled } from "@/components/fx/sound";
import { media } from "@/lib/media";

/** Moments in intro.mp4 (seconds), from the media pack notes. */
const EYES_AT = 1.85;
const GLITCH_AT = 2.75;

function fingerprint(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return `${tz} · ${window.screen.width}×${window.screen.height} · ${navigator.language}`;
  } catch {
    return "unknown";
  }
}

/**
 * Intro gate, shown once per browser session.
 * 1. Gate: skull + "enter with sound" (that click is what lets the browser play audio).
 * 2. The skull video plays full screen; the laugh and boom hit when its eyes ignite.
 * 3. "Access granted", then the site.
 * Esc or "skip" ends it at any time.
 */
export function BootScreen() {
  const [phase, setPhase] = useState<"gate" | "film" | "granted" | "gone">("gate");
  const [fp, setFp] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
  const cancelled = useRef(false);

  const finish = useCallback(() => {
    if (cancelled.current) return;
    cancelled.current = true;
    try { sessionStorage.setItem("cdr-booted", "1"); } catch { /* ignore */ }
    filmRef.current?.pause();
    document.documentElement.setAttribute("data-booted", "");
    document.body.style.overflow = "";
    const el = rootRef.current;
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.display = "flex";
      el.classList.add("boot-out");
      setTimeout(() => setPhase("gone"), 700);
    } else {
      setPhase("gone");
    }
  }, []);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-booted")) { setPhase("gone"); return; }
    document.body.style.overflow = "hidden";
    enterRef.current?.focus();
    if (filmRef.current) { filmRef.current.preload = "auto"; filmRef.current.load(); }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [finish]);

  const granted = useCallback(() => {
    if (cancelled.current) return;
    setPhase("granted");
    play("granted");
    setTimeout(finish, 1300);
  }, [finish]);

  const enter = useCallback(async (withSound: boolean) => {
    setEnabled(withSound);
    setFp(fingerprint());
    play("drop");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { granted(); return; }
    // give the laugh a moment to download so it lands on the beat
    await Promise.race([ready(), new Promise((r) => setTimeout(r, 1500))]);
    if (cancelled.current) return;
    setPhase("film");
  }, [granted]);

  // Drive the sound cues from the video's own clock so they stay in sync.
  useEffect(() => {
    if (phase !== "film") return;
    const v = filmRef.current;
    if (!v) return;
    let raf = 0;
    let eyes = false, glitch = false;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!eyes && v.currentTime >= EYES_AT) { eyes = true; play("laugh2"); play("boom"); }
      if (!glitch && v.currentTime >= GLITCH_AT) {
        glitch = true;
        play("glitch");
        document.documentElement.classList.add("fx-glitch");
        setTimeout(() => document.documentElement.classList.remove("fx-glitch"), 240);
      }
    };
    v.currentTime = 0;
    v.play().then(() => { raf = requestAnimationFrame(tick); }).catch(granted);
    const end = () => granted();
    v.addEventListener("ended", end);
    return () => { cancelAnimationFrame(raf); v.removeEventListener("ended", end); };
  }, [phase, granted]);

  if (phase === "gone") return null;

  return (
    <div id="boot" ref={rootRef} role="dialog" aria-modal="true" aria-label="Intro" className="font-mono">
      <button type="button" onClick={finish} className="absolute right-4 top-4 z-20 border border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.25em] text-muted hover:border-brand hover:text-brand">
        Skip &gt;&gt;
      </button>

      {/* the film is always mounted so it can buffer while the gate is shown */}
      <video
        ref={filmRef}
        src={media("/media/intro.mp4")}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${phase === "film" ? "opacity-100" : "opacity-0"}`}
      />

      {phase === "gate" && (
        <div className="relative z-10 mx-5 max-w-xl text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media("/media/skull.jpg")} alt="" width={180} height={180} className="skull-img boot-skull mx-auto h-36 w-36 mix-blend-screen sm:h-44 sm:w-44" />
          <p className="mt-6 text-[11px] uppercase tracking-[0.5em] text-blood">Restricted zone</p>
          <p className="mt-3 text-3xl font-extrabold uppercase text-navy sm:text-5xl">Enter the<br /><span className="text-blood [text-shadow:0_0_28px_rgba(255,42,77,0.55)]">dark room</span></p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button ref={enterRef} type="button" onClick={() => enter(true)} className="border border-blood bg-blood/15 focus-visible:outline-blood px-7 py-4 text-sm font-bold uppercase tracking-[0.25em] text-white shadow-[inset_0_0_0_1px_#ff2a4d,0_0_26px_rgba(255,42,77,0.45)] transition hover:bg-blood hover:shadow-[0_0_36px_rgba(255,42,77,0.75)]">
              [ Enter with sound ]
            </button>
            <button type="button" onClick={() => enter(false)} className="border border-line px-6 py-4 text-xs uppercase tracking-[0.2em] text-muted hover:border-brand hover:text-brand">
              Enter silently
            </button>
          </div>
          <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-muted">Headphones recommended</p>
        </div>
      )}

      {phase !== "gate" && fp && (
        <div className="absolute bottom-6 left-6 z-10 max-w-[90vw] text-left text-[11px] uppercase leading-5 tracking-[0.2em]">
          <p className="text-blood">&#9679; Target acquired</p>
          <p className="text-ink">{fp}</p>
          <p className="normal-case tracking-normal text-muted">Read by your own browser. Nothing is sent anywhere.</p>
        </div>
      )}

      {phase === "granted" && (
        <p className="relative z-10 text-center text-4xl font-extrabold uppercase tracking-[0.2em] text-brand sm:text-7xl" style={{ animation: "rgbsplit 0.9s infinite" }}>
          Access granted
        </p>
      )}
    </div>
  );
}
