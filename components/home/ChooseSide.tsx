import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LoopVideo } from "@/components/fx/LoopVideo";

/** Scene 2: two equal doors — businesses (defend) and learners (train). */
export function ChooseSide() {
  return (
    <section data-scene className="relative bg-black" aria-label="Choose your path">
      <p className="absolute left-1/2 top-6 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.5em] text-muted">Choose your side</p>
      <div className="flex flex-col md:h-[82vh] md:flex-row">
        <Door
          href="/services"
          video="svc-network-security"
          word="Defend"
          who="For businesses"
          tone="green"
          sfx="pulse"
        />
        <div className="h-px w-full bg-line md:h-auto md:w-px" aria-hidden="true" />
        <Door
          href="/courses"
          video="course-ethical-hacking"
          word="Attack"
          who="For learners · ethically"
          tone="red"
          sfx="arcade"
        />
      </div>
    </section>
  );
}

function Door({ href, video, word, who, tone, sfx }: { href: string; video: string; word: string; who: string; tone: "green" | "red"; sfx: string }) {
  const red = tone === "red";
  return (
    <Link
      href={href}
      data-sfx-hover={sfx}
      data-sfx-click="whoosh"
      className="door group relative isolate flex min-h-[50vh] flex-1 items-end overflow-hidden p-8 transition-[flex-grow] duration-700 ease-out hover:flex-[1.6] sm:p-12 md:min-h-0"
    >
      <LoopVideo
        name={video}
        className="absolute inset-0 -z-10 h-full w-full scale-110 object-contain opacity-40 transition duration-700 group-hover:scale-125 group-hover:opacity-90"
      />
      <span
        className={`absolute inset-0 -z-10 transition duration-700 ${red ? "bg-[radial-gradient(circle_at_50%_40%,rgba(255,42,77,0.25),transparent_65%)]" : "bg-[radial-gradient(circle_at_50%_40%,rgba(0,255,156,0.18),transparent_65%)]"} opacity-60 group-hover:opacity-100`}
        aria-hidden="true"
      />
      <span className="relative">
        <span className={`block font-mono text-[11px] uppercase tracking-[0.4em] ${red ? "text-blood" : "text-brand"}`}>{who}</span>
        <span className={`door-word mt-2 block font-mono text-6xl font-extrabold uppercase leading-none tracking-tighter sm:text-8xl ${red ? "text-blood" : "text-[#eafff5]"}`} data-text={word}>
          {word}
        </span>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-ink opacity-0 transition duration-500 group-hover:translate-x-1 group-hover:opacity-100 md:opacity-0 max-md:opacity-100">
          Enter <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
