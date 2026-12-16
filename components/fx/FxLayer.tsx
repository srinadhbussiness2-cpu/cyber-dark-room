"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX } from "lucide-react";
import { media } from "@/lib/media";
import { initFromPref, isEnabled, pauseAmbient, play, setEnabled, subscribe, unlock, type Sfx } from "@/components/fx/sound";

const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789ABCDEF<>/{}[]#$%&*";
const INTERACTIVE = "a, button, summary, select, input[type=checkbox], [role=button]";
const IDLE_MS = 35000;
const MAX_SCARES = 2;

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Full-screen "digital rain" behind the page. Mostly green, a few blood-red streams. */
function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reducedMotion()) return;
    const g = canvas.getContext("2d");
    if (!g) return;
    const size = 16;
    let cols = 0;
    let drops: number[] = [];
    let red: boolean[] = [];
    let speed: number[] = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.ceil(canvas.width / size);
      drops = Array.from({ length: cols }, () => Math.random() * -60);
      red = Array.from({ length: cols }, () => Math.random() < 0.07);
      speed = Array.from({ length: cols }, () => 0.45 + Math.random() * 0.75);
      g.fillStyle = "#030507";
      g.fillRect(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);
    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 45) return;
      last = now;
      g.fillStyle = "rgba(3,5,7,0.11)";
      g.fillRect(0, 0, canvas.width, canvas.height);
      g.font = `${size - 2}px "JetBrains Mono Variable", monospace`;
      for (let i = 0; i < cols; i++) {
        const y = drops[i] * size;
        if (y > 0) {
          g.fillStyle = red[i] ? "rgba(255,42,77,0.9)" : "rgba(0,255,156,0.75)";
          g.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * size, y);
          g.fillStyle = red[i] ? "#ffd0d8" : "#d8ffef";
          g.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * size, y + size);
        }
        drops[i] += speed[i];
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = Math.random() * -20;
          red[i] = Math.random() < 0.07;
        }
      }
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.22] sm:opacity-[0.28]" />;
}

function SoundToggle() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const unsub = subscribe(setOn);
    setOn(initFromPref());
    return unsub;
  }, []);
  return (
    <button
      type="button"
      aria-pressed={on}
      data-sfx-click="none"
      onClick={() => { const next = !isEnabled(); setEnabled(next); if (next) play("granted"); }}
      className="fixed bottom-4 left-4 z-[70] inline-flex items-center gap-2 border border-brand/40 bg-void/90 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-brand shadow-[0_0_18px_rgba(0,255,156,0.15)] hover:border-brand hover:bg-brand/10"
    >
      {on ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4 text-blood" aria-hidden="true" />}
      <span className="sr-only sm:not-sr-only">Audio: {on ? "on" : "off"}</span>
    </button>
  );
}

/** Which sound an element makes. data-sfx-hover / data-sfx-click override the defaults. */
function hoverSound(el: Element): Sfx | null {
  const custom = (el as HTMLElement).dataset?.sfxHover;
  if (custom) return custom === "none" ? null : (custom as Sfx);
  if (el.closest("header nav")) return "radio";
  return "hover";
}
function clickSound(el: Element): Sfx | null {
  const custom = (el as HTMLElement).dataset?.sfxClick;
  if (custom) return custom === "none" ? null : (custom as Sfx);
  if (el.closest("header nav") || el.closest("#mobile-menu")) return "radio";
  if (el.classList.contains("bg-brand-dark") || el.classList.contains("bg-blood")) return "impact";
  if (el.tagName === "SUMMARY") return null; // the <details> toggle has its own sound
  return "click";
}

export function FxLayer() {
  const pathname = usePathname();
  const first = useRef(true);
  const glitchRef = useRef<HTMLVideoElement>(null);
  const [scare, setScare] = useState(false);

  // Interaction sounds, delegated so every element gets them.
  useEffect(() => {
    let lastHover: Element | null = null;
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as Element;
      const el = target?.closest?.("[data-sfx-hover]") ?? target?.closest?.(INTERACTIVE) ?? null;
      if (el && el !== lastHover) { const s = hoverSound(el); if (s) play(s); }
      lastHover = el;
    };
    const down = (e: PointerEvent) => {
      unlock();
      const el = (e.target as Element)?.closest?.("[data-sfx-click]") ?? (e.target as Element)?.closest?.(INTERACTIVE);
      if (el) { const s = clickSound(el); if (s) play(s); }
    };
    const key = (e: KeyboardEvent) => {
      unlock();
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA") && e.key.length === 1) play("key");
    };
    const toggle = (e: Event) => { if ((e.target as Element).tagName === "DETAILS") play("open"); };
    const vis = () => pauseAmbient(document.hidden);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    document.addEventListener("toggle", toggle, true);
    document.addEventListener("visibilitychange", vis);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
      document.removeEventListener("toggle", toggle, true);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  // A whoosh the first time each big scene scrolls into view.
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting && !seen.has(e.target)) { seen.add(e.target); play("whoosh"); }
      }
    }, { threshold: 0.35 });
    const t = setTimeout(() => document.querySelectorAll("[data-scene]").forEach((el, i) => { if (i > 0) io.observe(el); }), 400);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);

  // Page change: a one-second glitch film over the screen.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reducedMotion()) return;
    const v = glitchRef.current;
    play("glitch");
    if (v) {
      v.currentTime = 0;
      v.style.opacity = "1";
      void v.play().catch(() => { v.style.opacity = "0"; });
    }
  }, [pathname]);

  // Idle visitor: the skull comes back for them (at most twice per session).
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let hide: ReturnType<typeof setTimeout>;
    const arm = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        let n = 0;
        try { n = Number(sessionStorage.getItem("cdr-scares") || 0); } catch { /* ignore */ }
        if (n >= MAX_SCARES || document.hidden || !document.documentElement.hasAttribute("data-booted")) return;
        try { sessionStorage.setItem("cdr-scares", String(n + 1)); } catch { /* ignore */ }
        setScare(true);
        play("whisper");
        setTimeout(() => play("laugh3"), 1500);
        hide = setTimeout(() => setScare(false), 4200);
      }, IDLE_MS);
    };
    const activity = () => { setScare(false); arm(); };
    const evs = ["pointermove", "keydown", "scroll", "touchstart"] as const;
    evs.forEach((ev) => window.addEventListener(ev, activity, { passive: true }));
    arm();
    return () => { clearTimeout(timer); clearTimeout(hide); evs.forEach((ev) => window.removeEventListener(ev, activity)); };
  }, []);

  // Random interference: a brief jolt + static.
  useEffect(() => {
    if (reducedMotion()) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timer = setTimeout(() => {
        if (!document.hidden && document.documentElement.hasAttribute("data-booted")) {
          document.documentElement.classList.add("fx-glitch");
          play("static");
          setTimeout(() => document.documentElement.classList.remove("fx-glitch"), 240);
        }
        schedule();
      }, 18000 + Math.random() * 24000);
    };
    schedule();
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <MatrixRain />
      <div className="crt-vignette" aria-hidden="true" />
      <div className="crt" aria-hidden="true" />
      <div className="crt-sweep" aria-hidden="true" />
      <video
        ref={glitchRef}
        src={media("/media/glitch.mp4")}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onEnded={(e) => { e.currentTarget.style.opacity = "0"; }}
        className="pointer-events-none fixed inset-0 z-[66] h-full w-full object-cover opacity-0 mix-blend-screen"
      />
      {scare && (
        <div className="idle-scare pointer-events-none fixed inset-0 z-[68] flex flex-col items-center justify-center" role="status" aria-live="polite">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media("/media/skull.jpg")} alt="" className="skull-img h-48 w-48 mix-blend-screen sm:h-64 sm:w-64" />
          <p className="mt-4 font-mono text-2xl font-extrabold uppercase tracking-[0.3em] text-blood sm:text-4xl">Still here?</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.4em] text-muted">We see you.</p>
        </div>
      )}
      <SoundToggle />
    </>
  );
}
