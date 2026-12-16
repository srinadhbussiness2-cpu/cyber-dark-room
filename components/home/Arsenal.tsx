"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { LoopVideo } from "@/components/fx/LoopVideo";
import { services } from "@/lib/content/services";
import { serviceFx } from "@/lib/fx-map";

/**
 * Scene 3: the six services. On desktop the page pins and scrolling slides the
 * row sideways; on phones it is a swipeable row.
 */
export function Arsenal() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState(false);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      setDesktop(mq.matches);
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 64));
    };
    update();
    mq.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => { mq.removeEventListener("change", update); window.removeEventListener("resize", update); };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -dist]);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <section ref={outer} data-scene aria-label="Services" className="relative bg-void lg:h-[360vh]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="container-page mb-8 flex items-end justify-between gap-6 pt-20 lg:pt-0">
          <div>
            <p className="eyebrow">The arsenal</p>
            <h2 className="font-mono text-4xl font-extrabold uppercase tracking-tighter sm:text-6xl">Six ways in.</h2>
          </div>
          <p className="hidden max-w-[16rem] text-right font-mono text-[11px] uppercase leading-5 tracking-[0.2em] text-muted sm:block">
            Every one of them <span className="text-blood">with written permission.</span>
          </p>
        </div>

        <motion.div
          ref={track}
          style={desktop ? { x } : undefined}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-10 sm:px-8 lg:snap-none lg:overflow-visible lg:pb-0 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        >
          {services.map((s, i) => {
            const fx = serviceFx[s.slug];
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                data-sfx-hover={fx?.sfx}
                className="weapon group relative flex w-[82vw] shrink-0 snap-center flex-col border border-line bg-black/80 sm:w-[420px] lg:w-[min(440px,54vh)]"
              >
                <div className="relative aspect-square overflow-hidden">
                  {fx && <LoopVideo name={fx.video} className="h-full w-full object-contain transition duration-500 group-hover:scale-110" />}
                  <span className="absolute left-4 top-4 font-mono text-[11px] tracking-[0.3em] text-muted">{String(i + 1).padStart(2, "0")} / 06</span>
                  <span className="weapon-scan pointer-events-none absolute inset-x-0 top-0 h-1/3 opacity-0 group-hover:opacity-100" aria-hidden="true" />
                </div>
                <div className="border-t border-line p-6">
                  <h3 className="font-mono text-2xl font-extrabold uppercase tracking-tight group-hover:text-brand">{fx?.label ?? s.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{s.short}</p>
                  <span className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.3em] text-blood">Deploy &rarr;</span>
                </div>
              </Link>
            );
          })}
        </motion.div>

        <div className="container-page hidden lg:block">
          <div className="mt-8 h-px w-full bg-line">
            <motion.div className="h-px bg-brand shadow-[0_0_10px_#00ff9c]" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}
