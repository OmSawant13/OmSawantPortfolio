import type { ReactNode } from "react";
import { archive, education, experience, highlights, leadership, projects, site, skills, withBasePath } from "@/content";
import RoboArm from "@/components/RoboArm";
import LocalTime from "@/components/LocalTime";
import CopyEmail from "@/components/CopyEmail";
import TechIcon, { hasIcon } from "@/components/TechIcon";
import ProjectsBento from "@/components/ProjectsBento";
import ArchiveIndex from "@/components/ArchiveIndex";
import { Arrow, Footer, Header } from "@/components/SiteChrome";

const card = "rounded-[28px] border border-line bg-card";

/* ---------- Section heading ---------- */

function Heading({
  id,
  index,
  label,
  children,
  intro,
  dark = false,
}: {
  id: string;
  index: string;
  label: string;
  children: ReactNode;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="reveal mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
      <div>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] ${
            dark ? "border-white/15 text-white/60" : "border-line text-muted"
          }`}
        >
          <span className="text-accent">{index}</span> {label}
        </span>
        <h2 id={id} className="mt-5 text-[clamp(2.6rem,6vw,4.75rem)] font-medium leading-[0.95] tracking-[-0.045em]">
          {children}
        </h2>
      </div>
      {intro && (
        <p className={`max-w-xs text-[15px] leading-relaxed ${dark ? "text-white/55" : "text-muted"}`}>{intro}</p>
      )}
    </div>
  );
}

const Serif = ({ children, accent = false }: { children: ReactNode; accent?: boolean }) => (
  <span className={`font-serif font-normal italic tracking-[-0.02em] ${accent ? "text-accent" : ""}`}>{children}</span>
);

/* ---------- Hero ---------- */

function Hero() {
  const word =
    "font-serif italic font-normal tracking-[-0.01em] decoration-1 underline-offset-[0.12em] transition-colors hover:text-accent hover:underline";
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-6 pt-6 sm:px-6 sm:pt-8">
      <div className="grid gap-3 lg:grid-cols-12">
        <div className={`${card} rise flex min-h-[30rem] flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-8`}>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span className="h-px w-8 bg-accent" />
            {site.role}
          </p>
          <h1 className="text-[clamp(2.7rem,6.6vw,5.6rem)] font-medium leading-[0.95] tracking-[-0.045em]">
            I build software that{" "}
            <a href="#astra" className={word}>listens</a>,{" "}
            <a href="#result-dispatcher" className={word}>sees</a> and{" "}
            <a href="#robogui-arm" className={word}>moves</a>.
          </h1>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-[17px] leading-relaxed text-muted">
              CS undergrad and full-stack developer. I ship real products and build AI with
              LLMs, RAG and computer vision.
            </p>
            <div className="flex shrink-0 gap-2">
              <a href="#projects" className="rounded-full bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-accent">
                See projects
              </a>
              <a
                href={`mailto:${site.email}`}
                className="rounded-full border border-ink/15 bg-paper px-5 py-3 text-sm transition-colors hover:border-ink"
              >
                Say hi
              </a>
            </div>
          </div>
        </div>

        <figure className={`${card} dot-grid rise relative min-h-[22rem] overflow-hidden lg:col-span-4`} style={{ animationDelay: "100ms" }}>
          <div className="absolute inset-0">
            <RoboArm />
          </div>
          <figcaption className="absolute inset-x-0 bottom-0 flex justify-between px-5 pb-4 font-mono text-[10px] uppercase tracking-wider text-muted">
            <span>Inverse kinematics · live</span>
            <span className="hidden [@media(hover:hover)]:inline">click to grip</span>
          </figcaption>
        </figure>

        <div className="grid grid-cols-2 gap-3 lg:col-span-12 lg:grid-cols-4">
          <div className={`${card} rise p-5 sm:p-6`} style={{ animationDelay: "160ms" }}>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Status</p>
            <p className="mt-6 flex items-center gap-2.5 text-lg font-medium leading-tight tracking-tight sm:text-xl">
              <span className="status-dot h-2.5 w-2.5 shrink-0 rounded-full bg-green-500" />
              {site.status}
            </p>
          </div>

          <div className={`${card} rise p-5 sm:p-6`} style={{ animationDelay: "200ms" }}>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{site.location}</p>
            <p className="mt-5 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
              <LocalTime timeZone={site.timezone} />
            </p>
          </div>

          <a
            href={site.latest.href}
            className={`${card} rise group flex flex-col justify-between p-5 transition-colors hover:border-ink sm:p-6`}
            style={{ animationDelay: "240ms" }}
          >
            <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span className="flex items-center gap-2">
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-green-500" />
                {site.latest.label}
              </span>
              <Arrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </p>
            <p className="mt-5">
              <span className="block text-lg font-medium tracking-tight sm:text-xl">{site.latest.name}</span>
              <span className="text-sm text-muted">{site.latest.text}</span>
            </p>
          </a>

          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rise group flex flex-col justify-between rounded-[28px] bg-accent p-5 text-white transition-colors hover:bg-ink sm:p-6"
            style={{ animationDelay: "280ms" }}
          >
            <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
              PDF
              <Arrow size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </p>
            <p className="mt-5 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">Résumé</p>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Logo strip ---------- */

function Marquee() {
  const items = Array.from(new Set(skills.flatMap((s) => s.items)));
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2.5 whitespace-nowrap text-[15px] text-muted">
          {hasIcon(t) && <TechIcon name={t} size={18} />}
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Tools I use" className="marquee-wrap relative overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

/* ---------- Experience ---------- */

function Experience() {
  return (
    <section aria-labelledby="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Heading id="experience" index="01" label="Experience" intro="Two early-stage startups so far, and an internship at Viliyo starting January 2027.">
        Where I&apos;ve <Serif>worked</Serif>.
      </Heading>

      <ol className="relative ml-2 border-l border-dashed border-ink/20 sm:ml-4">
        {experience.map((job) => (
          <li key={job.company} className="reveal relative pb-6 pl-6 sm:pl-10">
            <span className="absolute -left-[7px] top-9 h-3.5 w-3.5 rounded-full border-[3px] border-paper bg-accent ring-1 ring-accent" />
            <article className={`${card} p-6 sm:p-8`}>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                {job.logo ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={job.logo} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-2xl border border-line object-cover" />
                ) : (
                  <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-2xl font-semibold text-paper">
                    {job.company[0]}
                  </span>
                )}
                <div className="flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="flex flex-wrap items-center gap-2.5 text-2xl font-medium tracking-[-0.02em]">
                        {job.role}
                        {job.upcoming && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-600/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green-700">
                            <span className="status-dot h-1.5 w-1.5 rounded-full bg-green-500" />
                            Starting 4 Jan
                          </span>
                        )}
                      </h3>
                      <p className="mt-0.5 text-muted">
                        {job.company}
                        {job.note && <Serif> · {job.note}</Serif>}
                      </p>
                    </div>
                    <span className="w-fit shrink-0 rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-4 text-[17px] leading-relaxed">{job.summary}</p>
                  {job.tags.length > 0 && (
                  <ul className="mt-4 hidden flex-wrap gap-2 sm:flex">
                    {job.tags.map((t) => (
                      <li key={t} className="flex items-center gap-1.5 rounded-full bg-ink/[0.05] px-3 py-1 text-[13px]">
                        {hasIcon(t) && <TechIcon name={t} size={13} />}
                        {t}
                      </li>
                    ))}
                  </ul>
                  )}
                  {job.points.length > 0 && (
                  <details className="group/d mt-5 border-t border-line pt-4">
                    <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-ink [&::-webkit-details-marker]:hidden">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current transition-transform group-open/d:rotate-45">
                        <svg width="8" height="8" viewBox="0 0 9 9" aria-hidden>
                          <path d="M4.5 0 V9 M0 4.5 H9" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      </span>
                      What I did
                    </summary>
                    <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-muted">
                      {job.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span className="mt-[0.7em] h-[1.5px] w-3 shrink-0 bg-accent" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </details>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}

        <li className="reveal relative pl-6 sm:pl-10">
          <span className="absolute -left-[7px] top-9 h-3.5 w-3.5 rounded-full border-[3px] border-paper bg-ink ring-1 ring-ink" />
          <div className="grid gap-3 sm:grid-cols-2">
            {leadership.map((l, i) => (
              <article key={l.title} className={`${card} p-6`}>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                    {i === 0 ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                        <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
                      </svg>
                    )}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{l.period}</span>
                </div>
                <h3 className="mt-5 text-lg font-medium tracking-tight">{l.title}</h3>
                <p className="text-muted">
                  <Serif>{l.where}</Serif>
                </p>
                <p className="mt-3 hidden text-sm leading-relaxed text-muted sm:block">{l.text}</p>
              </article>
            ))}
          </div>
        </li>
      </ol>
    </section>
  );
}

/* ---------- Projects (dark) ---------- */

function Projects() {
  return (
    <section aria-labelledby="projects" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Heading
          id="projects"
          index="02"
          label="Projects"
          dark
          intro="What each one solves, at a glance. Click a project for how it works."
        >
          Things I&apos;ve <Serif accent>built</Serif>.
        </Heading>
        <ProjectsBento projects={projects} />
      </div>
    </section>
  );
}

/* ---------- More projects ---------- */

function AlsoBuilt() {
  return (
    <section aria-labelledby="more-projects" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="reveal mb-10 flex flex-col gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span className="text-accent">03</span> More projects
          </span>
          <h2 id="more-projects" className="mt-4 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            Smaller builds &amp; <Serif>experiments</Serif>
          </h2>
        </div>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-draw flex w-fit items-center gap-1.5 text-sm text-muted hover:text-ink"
        >
          All repos on GitHub <Arrow />
        </a>
      </div>
      <ArchiveIndex items={archive} />
    </section>
  );
}

/* ---------- About (bento) ---------- */

function About() {
  return (
    <section aria-labelledby="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Heading id="about" index="04" label="About">
        A bit about <Serif>me</Serif>.
      </Heading>

      <div className="grid gap-3 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="reveal flex flex-1 flex-col justify-between gap-8 rounded-[28px] bg-ink p-8 text-paper sm:p-10">
            <p className="font-serif text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.1] tracking-[-0.01em]">
              Third-year CS student by day, <span className="text-accent">shipping side projects</span> by night.
            </p>
            <p className="max-w-lg text-[15px] leading-relaxed text-paper/60">
              I learn by building: at startups, at hackathons, and on problems a little too big for me. Right now I care
              most about AI that does real work. From January 2027 I&apos;m interning at Viliyo for six months.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {highlights.map((h) => (
              <div key={h.label} className={`${card} reveal flex flex-col-reverse justify-end p-5`}>
                <dt className="mt-1.5 text-[13px] leading-snug text-muted">{h.label}</dt>
                <dd className="text-4xl font-medium tabular-nums tracking-[-0.05em] sm:text-[44px]">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="reveal overflow-hidden rounded-[28px] border border-line lg:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath("/om-poster.webp")}
            alt="Om Sawant, full-stack and AI developer, at his laptop"
            width={1086}
            height={1448}
            loading="lazy"
            className="aspect-[3/4] h-auto w-full object-cover"
          />
        </figure>

        <div className={`${card} reveal p-6 sm:p-7 lg:col-span-4`}>
          <div className="flex items-start justify-between">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBasePath("/logos/itm_logo.svg")} alt="" width={56} height={56} className="h-14 w-14 rounded-2xl border border-line bg-white object-contain p-1.5" />
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] text-white">{education.grade}</span>
          </div>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Education · {education.period}</p>
          <h3 className="mt-2 text-xl font-medium tracking-tight">{education.school}</h3>
          <p className="text-[15px] text-muted">{education.degree}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {education.coursework.map((c) => (
              <li key={c} className="rounded-full border border-line bg-paper px-2.5 py-1 text-[12px] text-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className={`${card} reveal hidden p-6 sm:block sm:p-7 lg:col-span-8`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Toolbox</p>
          <div className="mt-5 space-y-4">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-2 sm:grid-cols-[8rem_1fr] sm:items-start">
                <span className="pt-1.5 text-sm font-medium">{s.group}</span>
                <ul className="flex flex-wrap gap-1.5">
                  {s.items.map((t) => (
                    <li key={t} className="flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1 text-[13px]">
                      {hasIcon(t) && <TechIcon name={t} size={13} />}
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  return (
    <section aria-labelledby="contact" className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
      <div className="reveal relative grid overflow-hidden rounded-[36px] bg-ink px-6 pt-16 text-paper sm:px-14 sm:pt-24 lg:grid-cols-12 lg:gap-6">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full opacity-70 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(255,91,31,0.55), transparent 65%)" }}
        />

        <div className="relative pb-6 lg:col-span-8 lg:pb-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
            <span className="text-accent">05</span> Contact
          </span>
          <h2
            id="contact"
            className="mt-6 text-[clamp(2.6rem,6vw,5.2rem)] font-medium leading-[0.95] tracking-[-0.045em]"
          >
            Got a project or an idea <Serif accent>worth building?</Serif>
          </h2>
          <div className="mt-12 border-t border-white/10 pt-8">
            <a href={`mailto:${site.email}`} className="link-draw break-all text-xl sm:text-3xl">
              {site.email}
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-2 [&_button]:border-white/20 [&_button]:text-white/70 [&_button:hover]:border-white [&_button:hover]:text-white">
              <CopyEmail email={site.email} />
              {[
                { href: site.github, label: "GitHub" },
                { href: site.linkedin, label: "LinkedIn" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white/70 transition-colors hover:border-white hover:text-white"
                >
                  {l.label} <Arrow />
                </a>
              ))}
            </div>
          </div>
        </div>

        <figure className="relative mx-auto h-80 w-64 self-end sm:h-96 sm:w-72 lg:col-span-4 lg:h-[36rem] lg:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath("/avatar.webp")}
            alt="Illustrated Om Sawant in a cream blazer, arms open in welcome"
            width={643}
            height={1511}
            className="absolute left-1/2 top-0 w-full max-w-[19rem] -translate-x-1/2 drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
          />
          <figcaption className="float-y absolute -right-6 top-28 rounded-2xl rounded-bl-sm bg-paper px-4 py-2.5 text-sm font-medium text-ink shadow-xl lg:right-auto lg:-left-6 lg:top-10">
            so… let&apos;s talk? 👋
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
    alumniOf: education.school,
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Projects />
        <AlsoBuilt />
        <About />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
