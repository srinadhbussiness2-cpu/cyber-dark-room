"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const WORDS = ["Every", "system", "has", "a", "weakness.", "We", "find", "it", "first."];
const RED_FROM = 5;

/** Scene 5: one sentence that lights up word by word as you scroll. */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section ref={ref} data-scene className="relative h-[220vh] bg-black" aria-label="Our belief">
      <div className="sticky top-0 flex h-screen items-center">
        <p className="container-page font-mono text-[10vw] font-extrabold uppercase leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">
          {WORDS.map((w, i) => (
            <Word key={i} word={w} i={i} p={scrollYProgress} red={i >= RED_FROM} />
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({ word, i, p, red }: { word: string; i: number; p: MotionValue<number>; red: boolean }) {
  const start = 0.08 + (i / WORDS.length) * 0.75;
  const opacity = useTransform(p, [start, start + 0.08], [0.1, 1]);
  const blur = useTransform(p, [start, start + 0.08], ["blur(8px)", "blur(0px)"]);
  return (
    <motion.span style={{ opacity, filter: blur }} className={`mr-[0.25em] inline-block ${red ? "text-blood [text-shadow:0_0_30px_rgba(255,42,77,0.5)]" : "text-[#eafff5]"}`}>
      {word}
    </motion.span>
  );
}
