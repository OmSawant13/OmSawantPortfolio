"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Project, Visual } from "@/content";
import TechIcon, { hasIcon } from "./TechIcon";
import { ArmVisual, ChatVisual, DocVisual, HealthVisual, PhoneVisual, SandboxVisual } from "./ProjectVisuals";

// Wide projects span the full row; the rest alternate 7/5 and 5/7 on the 12-column grid.
const pattern = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

const visuals: Record<Visual, () => React.ReactElement> = {
  sandbox: SandboxVisual,
  doc: DocVisual,
  chat: ChatVisual,
  arm: ArmVisual,
  health: HealthVisual,
  phone: PhoneVisual,
};

// Each tile gets a soft glow in its own colour.
const glows: Record<Visual, string> = {
  sandbox: "radial-gradient(60% 70% at 85% 0%, rgba(52,211,153,0.16), transparent 70%)",
  doc: "radial-gradient(60% 70% at 10% 100%, rgba(255,91,31,0.18), transparent 70%)",
  chat: "radial-gradient(60% 70% at 90% 100%, rgba(38,165,228,0.2), transparent 70%)",
  arm: "radial-gradient(60% 70% at 50% 100%, rgba(255,91,31,0.16), transparent 70%)",
  health: "radial-gradient(60% 70% at 0% 0%, rgba(142,117,178,0.22), transparent 70%)",
  phone: "radial-gradient(55% 80% at 50% 50%, rgba(232,23,93,0.22), transparent 70%)",
};

function StatusBadge({ text, light = false }: { text: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur ${
        light ? "bg-green-500/10 text-green-700" : "bg-black/50 text-green-300 ring-1 ring-green-400/30"
      }`}
    >
      <span className="status-dot h-1.5 w-1.5 rounded-full bg-green-500" />
      {text}
    </span>
  );
}

function Plus() {
  return (
    <svg width="9" height="9" viewBox="0 0 9 9" aria-hidden>
      <path d="M4.5 0 V9 M0 4.5 H9" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function DemoLink({ id }: { id: string }) {
  return (
    <Link
      href={`/demos#${id}`}
      onClick={(e) => e.stopPropagation()}
      className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/70 transition-colors hover:border-white hover:text-white"
    >
      <svg width="7" height="8" viewBox="0 0 8 10" aria-hidden>
        <path d="M0 0 L8 5 L0 10 Z" fill="currentColor" />
      </svg>
      Demo
    </Link>
  );
}

function LiveLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="flex shrink-0 items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300 transition-colors hover:border-emerald-300 hover:bg-emerald-500/20 hover:text-white"
    >
      <span className="status-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
      Live
    </a>
  );
}

export default function ProjectsBento({ projects }: { projects: Project[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Project | null>(null);

  const open = (p: Project) => {
    setActive(p);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-12">
        {projects.map((p, i) => {
          const wide = !!p.wide;
          const span = wide ? "lg:col-span-12" : pattern[projects.slice(0, i).filter((x) => !x.wide).length % pattern.length];
          const Art = visuals[p.visual];
          return (
            <article
              key={p.id}
              id={p.id}
              onClick={() => open(p)}
              className={`reveal group relative flex cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-white/25 ${span} ${
                wide ? "flex-col lg:flex-row" : "flex-col"
              }`}
            >
              <div
                className={`relative overflow-hidden border-white/10 ${
                  wide ? "h-72 border-b lg:h-auto lg:w-1/2 lg:border-b-0 lg:border-r" : "h-72 border-b sm:h-80"
                }`}
                style={{ backgroundImage: glows[p.visual] }}
              >
                <Art />
                {p.status && (
                  <span className="absolute left-4 top-4 z-10">
                    <StatusBadge text={p.status} />
                  </span>
                )}
              </div>

              <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
                <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {p.kind}
                  <span className="ml-auto">{p.year}</span>
                </p>
                <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">{p.name}</h3>

                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="border-l-2 border-white/15 pl-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">The problem</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-white/65">{p.problem}</dd>
                  </div>
                  <div className="border-l-2 border-accent pl-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                      {p.status ? "What I'm building" : "What I built"}
                    </dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-white">{p.solution}</dd>
                  </div>
                </dl>

                <div className="mt-auto flex items-center justify-between gap-3 pt-7">
                  <span className="flex flex-wrap items-center gap-2.5 text-white/70">
                    {p.stack.filter(hasIcon).map((s) => (
                      <span key={s} title={s} className="flex items-center">
                        <TechIcon name={s} size={17} />
                      </span>
                    ))}
                  </span>
                  <span className="flex items-center gap-2">
                    {p.live && <LiveLink href={p.live} />}
                    {p.demo && <DemoLink id={p.id} />}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        open(p);
                      }}
                      aria-label={`Open details for ${p.name}`}
                      className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/70 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                    >
                      Details <Plus />
                    </button>
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && close()}
        onClose={() => setActive(null)}
        className="m-auto max-h-[92dvh] w-[min(46rem,calc(100%-1.5rem))] overflow-y-auto rounded-3xl bg-paper p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        aria-label={active ? `${active.name} details` : "Project details"}
      >
        {active &&
          (() => {
            const Art = visuals[active.visual];
            return (
              <div className="p-3 sm:p-4">
                <div className="relative h-72 overflow-hidden rounded-2xl bg-ink" style={{ backgroundImage: glows[active.visual] }}>
                  <Art />
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-paper/90 text-ink shadow backdrop-blur transition-colors hover:bg-accent hover:text-white"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                      <path d="M1 1 L11 11 M11 1 L1 11" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                </div>

                <div className="px-3 pb-4 pt-6 sm:px-5">
                  <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {active.kind}
                    <span className="h-px flex-1 bg-line" />
                    {active.year}
                  </p>
                  <h3 className="mt-3 flex flex-wrap items-center gap-3 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                    {active.name}
                    {active.status && <StatusBadge text={active.status} light />}
                  </h3>

                  <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-line bg-card p-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">The problem</dt>
                      <dd className="mt-2 text-[15px] leading-relaxed">{active.problem}</dd>
                    </div>
                    <div className="rounded-2xl bg-ink p-4 text-paper">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {active.status ? "What I'm building" : "What I built"}
                      </dt>
                      <dd className="mt-2 text-[15px] leading-relaxed">{active.solution}</dd>
                    </div>
                  </dl>

                  <h4 className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">How it works</h4>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {active.points.map((pt, k) => (
                      <li key={pt} className="flex gap-4 py-3 text-[15px] leading-relaxed">
                        <span className="pt-0.5 font-mono text-[11px] text-accent">0{k + 1}</span>
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {active.stack.map((s) => (
                      <span key={s} className="flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-[13px]">
                        {hasIcon(s) && <TechIcon name={s} size={14} />} {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2">
                    {!active.repo && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-muted">
                        <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden>
                          <rect x="1" y="5" width="8" height="6.5" rx="1" fill="currentColor" />
                          <path d="M2.8 5 V3.5 a2.2 2.2 0 0 1 4.4 0 V5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                        </svg>
                        Private repo{active.status ? " · in progress" : ""}
                      </span>
                    )}
                    {active.live && (
                      <a
                        href={active.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-white transition-colors hover:bg-ink"
                      >
                        Visit live site
                        <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden>
                          <path d="M2 9 L9 2 M3.5 2 H9 V7.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      </a>
                    )}
                    {active.repo && (
                      <a
                        href={active.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors ${
                          active.live
                            ? "border border-line bg-card text-ink hover:border-ink"
                            : "bg-ink text-paper hover:bg-accent"
                        }`}
                      >
                        View the code
                        <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden>
                          <path d="M2 9 L9 2 M3.5 2 H9 V7.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      </a>
                    )}
                    {active.demo && (
                      <Link
                        href={`/demos#${active.id}`}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm transition-colors hover:border-ink"
                      >
                        <svg width="8" height="10" viewBox="0 0 8 10" aria-hidden>
                          <path d="M0 0 L8 5 L0 10 Z" fill="currentColor" />
                        </svg>
                        Watch the demo
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
      </dialog>
    </>
  );
}
