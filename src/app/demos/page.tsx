import type { Metadata } from "next";
import Link from "next/link";
import { projects, site } from "@/content";
import { Arrow, Footer, Header } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: `Demos | ${site.name}`,
  description: "Screen recordings of RoboGui-Arm and Health-Link in action.",
  alternates: { canonical: `${site.url}/demos` },
  openGraph: { url: `${site.url}/demos`, title: `Demos | ${site.name}` },
};

export default function DemosPage() {
  const demos = projects.filter((p) => p.demo);

  return (
    <>
      <Header />
      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-ink hover:text-ink"
          >
            ← All projects
          </Link>
          <h1 className="rise mt-6 text-[clamp(2.8rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
            See them <span className="font-serif font-normal italic text-accent">in action</span>.
          </h1>
          <p className="rise mt-6 max-w-lg text-[17px] leading-relaxed text-muted" style={{ animationDelay: "100ms" }}>
            Screen recordings of {demos.length} projects, start to finish. No sound, so press play
            anywhere.
          </p>
        </section>

        <div className="space-y-6 pb-20 sm:space-y-8">
          {demos.map((p, i) => (
            <article
              key={p.id}
              id={p.id}
              className="reveal grid scroll-mt-24 gap-6 rounded-[32px] border border-line bg-card p-3 sm:p-4 lg:grid-cols-12 lg:gap-8"
            >
              <div className="self-start overflow-hidden rounded-[24px] bg-ink lg:col-span-8">
                <div className="flex items-center gap-1.5 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-white/40">
                    {p.name.toLowerCase()} · demo
                  </span>
                </div>
                <video
                  src={p.demo!.src}
                  poster={p.demo!.poster}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full bg-black object-contain"
                  aria-label={`${p.name} demo`}
                />
              </div>

              <div className="flex flex-col px-3 pb-4 sm:px-4 lg:col-span-4 lg:py-6 lg:pr-6">
                <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {p.kind}
                </p>
                <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em]">{p.name}</h2>
                <p className="mt-2 font-serif text-xl italic leading-snug text-ink/75">{p.demo!.caption}</p>

                <dl className="mt-6 space-y-4">
                  <div className="border-l-2 border-line pl-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">The problem</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-muted">{p.problem}</dd>
                  </div>
                  <div className="border-l-2 border-accent pl-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">What I built</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed">{p.solution}</dd>
                  </div>
                </dl>

                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-white transition-colors hover:bg-ink"
                    >
                      Live site <Arrow />
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                        p.live
                          ? "border border-line bg-paper text-ink hover:border-ink"
                          : "bg-ink text-paper hover:bg-accent"
                      }`}
                    >
                      Code <Arrow />
                    </a>
                  )}
                  <Link
                    href={`/#${p.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm transition-colors hover:border-ink"
                  >
                    Project details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
