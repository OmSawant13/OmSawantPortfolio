"use client";

import { useState } from "react";
import type { Archive } from "@/content";
import TechIcon, { hasIcon } from "./TechIcon";
import { Arrow } from "./SiteChrome";

type Cat = Archive["category"];

const cats: Record<Cat, { color: string; glow: string; label: string }> = {
  AI: { color: "#a78bfa", glow: "rgba(167,139,250,0.55)", label: "AI" },
  Mobile: { color: "#fb7185", glow: "rgba(251,113,133,0.5)", label: "Mobile" },
  Web: { color: "#38bdf8", glow: "rgba(56,189,248,0.5)", label: "Web" },
  Hackathon: { color: "#ff5b1f", glow: "rgba(255,91,31,0.5)", label: "Hackathon" },
};

function Glyph({ cat, size = 22 }: { cat: Cat; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": true } as const;
  switch (cat) {
    case "AI":
      return (
        <svg {...common}>
          <path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z" />
          <path d="M19 3 v4 M17 5 h4" />
        </svg>
      );
    case "Mobile":
      return (
        <svg {...common}>
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
          <path d="M10.5 18.5 h3" />
        </svg>
      );
    case "Web":
      return (
        <svg {...common}>
          <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
          <path d="M2.5 8.5 h19 M5.5 6.3 h.01 M8 6.3 h.01" />
        </svg>
      );
    case "Hackathon":
      return (
        <svg {...common}>
          <path d="M13 2 L5 13.5 h6 L10 22 L19 10 h-6 Z" />
        </svg>
      );
  }
}

// Illustrated cover for projects without a screenshot: a small mock of the
// kind of product it is, tinted with the category colour.
function Cover({ a }: { a: Archive }) {
  const c = cats[a.category];
  const tint = (o: number) => `color-mix(in oklab, ${c.color} ${o}%, transparent)`;
  const panel = "border border-white/10 bg-[#1d1d1c] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)]";
  return (
    <div
      className="relative flex h-56 items-center justify-center overflow-hidden bg-ink"
      style={{
        backgroundImage: `radial-gradient(70% 85% at 50% 0%, ${tint(45)}, transparent 72%), radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)`,
        backgroundSize: "100% 100%, 18px 18px",
      }}
    >
      {a.category === "AI" && (
        <div className={`-mt-4 w-[74%] rotate-[-2deg] rounded-2xl p-3 ${panel}`}>
          <div className="ml-auto w-3/5 rounded-xl rounded-br-sm bg-white/[0.08] p-2.5">
            <div className="h-1.5 w-full rounded bg-white/30" />
            <div className="mt-1.5 h-1.5 w-2/3 rounded bg-white/30" />
          </div>
          <div className="mt-2.5 flex gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink" style={{ background: c.color }}>
              <Glyph cat="AI" size={13} />
            </span>
            <div className="w-4/5 rounded-xl rounded-tl-sm p-2.5" style={{ background: tint(22) }}>
              <div className="h-1.5 w-full rounded" style={{ background: c.color }} />
              <div className="mt-1.5 h-1.5 w-5/6 rounded" style={{ background: tint(70) }} />
              <div className="mt-1.5 h-1.5 w-1/2 rounded" style={{ background: tint(70) }} />
            </div>
          </div>
        </div>
      )}

      {a.category === "Web" && (
        <div className={`-mt-4 w-[74%] rotate-[-2deg] overflow-hidden rounded-xl ${panel}`}>
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 truncate rounded-md bg-white/[0.07] px-2 py-0.5 font-mono text-[9px] text-white/60">{a.name}</span>
          </div>
          <div className="p-3">
            <div className="flex items-center justify-between">
              <div className="h-2 w-16 rounded" style={{ background: c.color }} />
              <div className="flex gap-1.5">
                <div className="h-1.5 w-6 rounded bg-white/20" />
                <div className="h-1.5 w-6 rounded bg-white/20" />
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[85, 45, 65].map((o, i) => (
                <div key={i}>
                  <div className="aspect-[4/3] rounded-lg" style={{ background: tint(o) }} />
                  <div className="mt-1.5 h-1.5 w-4/5 rounded bg-white/20" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {(a.category === "Mobile" || a.category === "Hackathon") && (
        <div className={`h-[84%] rotate-[-3deg] rounded-[22px] p-1.5 ${panel}`} style={{ aspectRatio: "9 / 17" }}>
          <div className="relative h-full overflow-hidden rounded-[16px] bg-white/[0.05]">
            <div className="absolute inset-x-2 top-3 bottom-9 rounded-xl" style={{ background: `linear-gradient(160deg, ${c.color}, ${tint(35)})` }} />
            <div className="absolute inset-x-0 bottom-2 flex justify-center gap-2">
              <span className="h-5 w-5 rounded-full bg-white/20" />
              <span className="h-5 w-5 rounded-full" style={{ background: c.color }} />
            </div>
          </div>
        </div>
      )}

      <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.08] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
        {c.label} · {a.year}
      </span>
    </div>
  );
}

function Preview({ a }: { a: Archive }) {
  const c = cats[a.category];
  return (
    <div key={a.id} className="preview-in overflow-hidden rounded-[28px] border border-line bg-card">
      {a.image ? (
        <div className="relative h-56 overflow-hidden border-b border-line bg-[#f5f2eb]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.image} alt={`${a.name} preview`} className="h-full w-full object-cover object-center" />
          <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper backdrop-blur">
            {c.label} · {a.year}
          </span>
        </div>
      ) : (
        <Cover a={a} />
      )}
      <div className="p-6">
        <h3 className="text-[28px] font-medium leading-tight tracking-[-0.03em]">{a.name}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {a.stack.map((s) => (
            <li key={s} className="flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1 text-[12px]">
              {hasIcon(s) && <TechIcon name={s} size={12} />}
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {a.live && (
            <a
              href={a.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-white transition-colors hover:bg-ink"
            >
              Visit live site
              <Arrow />
            </a>
          )}
          {a.url ? (
            <a
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                a.live
                  ? "border border-line bg-paper text-ink hover:border-ink"
                  : "bg-ink text-paper hover:bg-accent"
              }`}
            >
              View on GitHub
              <Arrow />
            </a>
          ) : (
            !a.live && (
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted">
                <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden>
                  <rect x="1" y="5" width="8" height="6.5" rx="1" fill="currentColor" />
                  <path d="M2.8 5 V3.5 a2.2 2.2 0 0 1 4.4 0 V5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>
                Private repo
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default function ArchiveIndex({ items }: { items: Archive[] }) {
  const [filter, setFilter] = useState<Cat | "All">("All");
  const [activeId, setActiveId] = useState(items[0].id);

  const shown = filter === "All" ? items : items.filter((a) => a.category === filter);
  const active = shown.find((a) => a.id === activeId) ?? shown[0];
  const counts = (Object.keys(cats) as Cat[]).filter((c) => items.some((a) => a.category === c));

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {(["All", ...counts] as const).map((f) => {
            const on = filter === f;
            const n = f === "All" ? items.length : items.filter((a) => a.category === f).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(f);
                  const first = f === "All" ? items[0] : items.find((a) => a.category === f);
                  if (first) setActiveId(first.id);
                }}
                className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
                  on ? "border-ink bg-ink text-paper" : "border-line bg-card text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {f !== "All" && <span className="h-1.5 w-1.5 rounded-full" style={{ background: cats[f].color }} />}
                {f}
                <span className={`font-mono text-[10px] ${on ? "text-paper/60" : "text-faint"}`}>{n}</span>
              </button>
            );
          })}
        </div>

        <ul className="mt-8 border-t border-line">
          {shown.map((a) => {
            const on = a.id === active.id;
            const c = cats[a.category];
            return (
              <li key={a.id} id={a.id} className="scroll-mt-28 border-b border-line">
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(a.id)}
                  onFocus={() => setActiveId(a.id)}
                  onClick={() => setActiveId(a.id)}
                  aria-expanded={on}
                  className="group flex w-full items-center gap-4 py-4 text-left sm:py-5"
                >
                  <span
                    className={`text-[clamp(1.7rem,3.4vw,2.6rem)] font-medium leading-none tracking-[-0.04em] transition-all duration-300 ${
                      on ? "translate-x-2 text-ink" : "text-ink/35 group-hover:text-ink/70"
                    }`}
                  >
                    {a.name}
                  </span>
                  <span className="font-mono text-[10px] text-faint">{a.year}</span>
                  <span className="ml-auto flex items-center gap-2">
                    {a.live && (
                      <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-700 sm:inline-flex">
                        <span className="status-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        live
                      </span>
                    )}
                    {!a.url && (
                      <span className="hidden rounded-full border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-faint sm:inline">
                        private
                      </span>
                    )}
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                        on ? "border-transparent text-white" : "border-line text-faint"
                      }`}
                      style={on ? { background: c.color } : undefined}
                    >
                      <Glyph cat={a.category} size={15} />
                    </span>
                  </span>
                </button>

                {/* On small screens the preview opens inline under the name */}
                {on && (
                  <div className="preview-in pb-5 lg:hidden">
                    {a.image && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={a.image}
                        alt={`${a.name} preview`}
                        className="mb-3 aspect-[16/7] w-full rounded-2xl border border-line object-cover object-center"
                      />
                    )}
                    <p className="text-[15px] leading-relaxed text-muted">{a.description}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[11px] text-faint">{a.stack.join(" · ")}</span>
                      <span className="ml-auto flex items-center gap-3">
                        {a.live && (
                          <a href={a.live} target="_blank" rel="noopener noreferrer" className="link-draw text-sm font-medium text-accent">
                            Live ↗
                          </a>
                        )}
                        {a.url ? (
                          <a href={a.url} target="_blank" rel="noopener noreferrer" className="link-draw text-sm font-medium">
                            GitHub ↗
                          </a>
                        ) : (
                          !a.live && <span className="font-mono text-[10px] uppercase tracking-wider text-faint">private repo</span>
                        )}
                      </span>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <Preview a={active} />
        </div>
      </div>
    </div>
  );
}
