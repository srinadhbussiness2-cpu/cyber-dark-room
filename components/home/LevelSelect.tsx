import Link from "next/link";
import { LoopVideo } from "@/components/fx/LoopVideo";
import { courses } from "@/lib/content/courses";
import { courseFx } from "@/lib/fx-map";

/** Scene 4: the four courses as a game's level-select screen. */
export function LevelSelect() {
  return (
    <section data-scene aria-label="Courses" className="relative overflow-hidden bg-black py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,42,77,0.14),transparent_60%)]" aria-hidden="true" />
      <div className="container-page relative">
        <div className="mb-12 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.5em] text-blood">CyberDarkRoom Academy</p>
          <h2 className="mt-3 font-mono text-4xl font-extrabold uppercase tracking-tighter sm:text-6xl">Select your level</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((c, i) => (
            <Link
              key={c.slug}
              href={`/courses/${c.slug}`}
              data-sfx-hover="arcade"
              data-sfx-click="select"
              className="level group relative flex flex-col border border-line bg-void/90 transition duration-300 hover:-translate-y-2 hover:border-blood"
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em]">
                <span className="text-blood">Level {String(i + 1).padStart(2, "0")}</span>
                <span className="text-muted">12 modules</span>
              </div>
              <div className="relative aspect-square overflow-hidden">
                <LoopVideo name={courseFx[c.slug]?.video ?? "course-ethical-hacking"} className="h-full w-full object-contain transition duration-500 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <h3 className="font-mono text-lg font-extrabold uppercase leading-tight tracking-tight">{c.title}</h3>
                <span className="press-start mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.3em] text-brand opacity-60 group-hover:opacity-100">&#9654; Press start</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
