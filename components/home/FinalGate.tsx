import Link from "next/link";
import { LoopVideo } from "@/components/fx/LoopVideo";
import { ScrambleText } from "@/components/fx/ScrambleText";

/** Scene 7: the closing call to action, watched by the AI eye. */
export function FinalGate() {
  return (
    <section data-scene aria-label="Get in touch" className="relative isolate flex min-h-[90vh] items-center justify-center overflow-hidden bg-black text-center">
      <LoopVideo name="course-soc-l1-ai" className="absolute left-1/2 top-1/2 -z-10 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 object-contain opacity-30" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle,transparent_20%,#000_70%)]" aria-hidden="true" />
      <div className="container-page">
        <p className="font-mono text-[11px] uppercase tracking-[0.5em] text-blood">It&apos;s already watching</p>
        <ScrambleText as="h2" text="The door is open." className="mt-4 block font-mono text-5xl font-extrabold uppercase tracking-tighter sm:text-8xl" />
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href="/contact?type=business#business" className="bg-brand-dark px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em]">[ Business enquiry ]</Link>
          <Link href="/contact?type=student#student" data-sfx-click="select" className="border border-blood px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-blood hover:bg-blood hover:text-white">[ Student enquiry ]</Link>
        </div>
      </div>
    </section>
  );
}
