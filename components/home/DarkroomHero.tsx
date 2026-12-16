"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { media } from "@/lib/media";

/**
 * Scene 1: the dark room. The hacker video is almost invisible; the visitor's
 * cursor is a flashlight that reveals it. On touch screens the light drifts on its own.
 */
export function DarkroomHero() {
  const sec = useRef<HTMLElement>(null);
  const hud = useRef<HTMLSpanElement>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 767px)").matches);
    const el = sec.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = el.clientWidth * 0.68, y = el.clientHeight * 0.45, tx = x, ty = y;
    let raf = 0;
    let lastMove = 0;
    const set = () => {
      el.style.setProperty("--lx", `${x}px`);
      el.style.setProperty("--ly", `${y}px`);
      if (hud.current) hud.current.textContent = `X:${String(Math.round(x)).padStart(4, "0")}  Y:${String(Math.round(y)).padStart(4, "0")}`;
    };
    set();
    if (reduce) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      lastMove = performance.now();
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - lastMove > 2500) {
        // idle / touch: the light searches the room by itself
        const w = el.clientWidth, h = el.clientHeight;
        tx = w * (0.62 + 0.22 * Math.sin(now / 2300));
        ty = h * (0.45 + 0.2 * Math.sin(now / 1700 + 1));
      }
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      set();
    };
    raf = requestAnimationFrame(loop);
    el.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); };
  }, []);

  return (
    <section
      ref={sec}
      data-scene
      className="darkroom relative isolate flex min-h-[600px] items-center overflow-hidden bg-black"
      style={{ height: "calc(100svh - 94px)" }}
    >
      <video
        key={mobile ? "m" : "d"}
        className="absolute inset-0 -z-20 h-full w-full object-cover [filter:brightness(1.9)_contrast(1.15)_saturate(1.2)]"
        src={media(mobile ? "/media/hero-mobile.mp4" : "/media/hero.mp4")}
        poster={media(mobile ? "/media/hero-mobile.jpg" : "/media/hero.jpg")}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      {/* darkness with a flashlight hole */}
      <div className="flashlight pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      {/* HUD */}
      <div className="pointer-events-none absolute inset-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted sm:inset-6" aria-hidden="true">
        <span className="absolute left-0 top-0 flex items-center gap-2 text-blood"><span className="h-2 w-2 animate-pulse rounded-full bg-blood" /> rec</span>
        <span ref={hud} className="absolute right-0 top-0" />
        <span className="absolute bottom-0 left-0 hidden sm:block">cam_03 // darkroom</span>
        <span className="absolute bottom-0 right-0">signal: unstable</span>
        <span className="absolute left-0 top-6 h-6 w-6 border-l border-t border-brand/50" />
        <span className="absolute right-0 top-6 h-6 w-6 border-r border-t border-brand/50" />
        <span className="absolute bottom-6 left-0 h-6 w-6 border-b border-l border-brand/50" />
        <span className="absolute bottom-6 right-0 h-6 w-6 border-b border-r border-brand/50" />
      </div>

      <div className="container-page relative">
        <p className="eyebrow">CyberDarkRoom // security · training</p>
        <h1 className="max-w-4xl font-mono text-[9.5vw] font-extrabold uppercase leading-[0.92] tracking-tighter sm:text-7xl lg:text-[6.5rem]">
          <ScrambleText text="We think" className="block" />
          <ScrambleText text="like attackers." className="block text-blood" delay={250} />
        </h1>
        <p className="mt-6 max-w-md font-mono text-sm text-ink/80">Authorized security testing &amp; hands-on hacking training.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/services" className="bg-brand-dark px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em]">[ Secure my business ]</Link>
          <Link href="/courses" data-sfx-click="arcade" className="border border-blood bg-blood/10 px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-blood shadow-[0_0_24px_rgba(255,42,77,0.25)] hover:bg-blood hover:text-white">[ Train me ]</Link>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.4em] text-muted" aria-hidden="true">
        scroll
        <span className="scroll-line block h-10 w-px bg-gradient-to-b from-brand to-transparent" />
      </div>
    </section>
  );
}
