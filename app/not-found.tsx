import { Button } from "@/components/Button";
import { NotFoundLaugh } from "@/components/fx/NotFoundLaugh";
import { media } from "@/lib/media";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-black">
      <NotFoundLaugh />
      <div className="container-page relative max-w-xl text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media("/media/skull.jpg")} alt="" width={220} height={220} className="skull-img boot-skull mx-auto h-44 w-44 mix-blend-screen" />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.5em] text-blood">Error 404 // dead end</p>
        <h1 className="mt-3 font-mono text-4xl font-extrabold uppercase sm:text-6xl">Nothing here.</h1>
        <p className="mt-3 font-mono text-sm text-muted">Except us.</p>
        <div className="mt-8 flex justify-center gap-3"><Button href="/">Get out</Button><Button href="/contact" variant="secondary">Contact us</Button></div>
      </div>
    </section>
  );
}
