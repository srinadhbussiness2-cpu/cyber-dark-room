"use client";

import { motion } from "framer-motion";

const STEPS = ["Consult", "Scope", "Authorize", "Test", "Report", "Fix"];

/** Scene 6: how an engagement runs, as a circuit that lights up node by node. */
export function Method() {
  return (
    <section data-scene aria-label="How we operate" className="relative overflow-hidden bg-void py-28">
      <div className="container-page">
        <p className="eyebrow">How we operate</p>
        <h2 className="font-mono text-4xl font-extrabold uppercase tracking-tighter sm:text-6xl">Six moves. <span className="text-blood">Zero surprises.</span></h2>

        <ol className="relative mt-20 grid grid-cols-2 gap-y-14 sm:grid-cols-3 lg:grid-cols-6">
          <motion.span
            aria-hidden="true"
            className="absolute left-0 top-[18px] hidden h-px bg-gradient-to-r from-brand via-brand to-blood shadow-[0_0_12px_#00ff9c] lg:block"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />
          {STEPS.map((s, i) => (
            <motion.li
              key={s}
              className="relative flex flex-col items-start"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ delay: i * 0.38, duration: 0.4 }}
            >
              <span className={`node relative z-10 flex h-9 w-9 items-center justify-center border font-mono text-xs ${i === 3 ? "border-blood text-blood" : "border-brand text-brand"} bg-black`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-4 font-mono text-lg font-bold uppercase tracking-tight text-[#eafff5]">{s}</span>
            </motion.li>
          ))}
        </ol>
        <p className="mt-16 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Nothing is touched without written authorization.</p>
      </div>
    </section>
  );
}
