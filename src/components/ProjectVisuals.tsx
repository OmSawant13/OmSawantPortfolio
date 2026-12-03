import TechIcon from "./TechIcon";

// Illustrations for the projects that have no demo video. They are diagrams of
// how each project works, drawn from real facts, not fake screenshots.

export function SandboxVisual() {
  const langs = ["Python", "Java", "C++", "Node.js"];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-5 p-6 sm:p-8">
      <div className="rounded-2xl border border-dashed border-white/25 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-white/45">
          <span className="flex items-center gap-1.5 text-white/70">
            <TechIcon name="Docker" size={13} /> sandbox
          </span>
          <span>no network · read-only · 512 MB · non-root</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {langs.map((l) => (
            <span
              key={l}
              className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-white/80"
            >
              <TechIcon name={l} size={12} /> {l === "C++" ? "C++17" : l}
            </span>
          ))}
        </div>
      </div>
      <div>
        <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-[3px]" aria-hidden>
          {Array.from({ length: 72 }, (_, i) => (
            <span
              key={i}
              className="test-cell aspect-square rounded-[2px] bg-white/10"
              style={{ animationDelay: `${(i * 0.045).toFixed(3)}s` }}
            />
          ))}
        </div>
        <p className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-wider text-white/45">
          <span>175 problems</span>
          <span className="text-emerald-400/90">1,134 hidden tests</span>
        </p>
      </div>
    </div>
  );
}

export function DocVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5 p-6 sm:gap-8">
      <div className="relative h-[78%] w-[42%] max-w-44 -rotate-3 overflow-hidden rounded-lg bg-[#f4f1ea] p-3 shadow-2xl shadow-black/40">
        <div className="h-2 w-1/2 rounded bg-black/25" />
        <div className="mt-1.5 h-1.5 w-1/3 rounded bg-black/15" />
        <div className="mt-3 grid grid-cols-4 gap-[3px]">
          {Array.from({ length: 36 }, (_, i) => (
            <span key={i} className={`h-2.5 rounded-[2px] ${i % 4 === 0 ? "bg-black/20" : "bg-black/[0.08]"}`} />
          ))}
        </div>
        <span className="scan-line absolute inset-x-0 h-8 border-b-2 border-accent bg-gradient-to-b from-transparent to-accent/25" />
      </div>

      <div className="flex flex-col gap-2.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="mail-in flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2"
            style={{ animationDelay: `${0.8 + i * 0.5}s` }}
          >
            <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden className="text-white/70">
              <rect x="0.75" y="0.75" width="14.5" height="10.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M1 1.5 L8 6.5 L15 1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="h-1.5 w-12 rounded bg-white/25 sm:w-16" />
            <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden className="text-emerald-400">
              <rect x="1" y="5" width="8" height="6.5" rx="1" fill="currentColor" />
              <path d="M2.8 5 V3.5 a2.2 2.2 0 0 1 4.4 0 V5" fill="none" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </div>
        ))}
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white/45">
          each student · only their result
        </p>
      </div>
    </div>
  );
}

export function ChatVisual() {
  const msgs = [
    { badge: "verified · 2+ sources", ok: true, w: ["w-11/12", "w-1/2"] },
    { badge: "single source", ok: false, w: ["w-10/12", "w-2/3"] },
    { badge: "verified · 2+ sources", ok: true, w: ["w-9/12", "w-1/3"] },
  ];
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#17212b] p-3 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#26A5E4] text-white">
            <TechIcon name="Telegram" size={14} mono />
          </span>
          <div>
            <p className="text-[13px] font-medium text-white">Khabri</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">3 briefings a day</p>
          </div>
        </div>
        <div className="mt-2.5 space-y-1.5">
          {msgs.map((m, i) => (
            <div
              key={i}
              className="bubble-in w-[88%] rounded-xl rounded-tl-sm bg-[#182533] px-2.5 py-2"
              style={{ animationDelay: `${0.3 + i * 0.6}s` }}
            >
              <span
                className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                  m.ok ? "bg-emerald-400/15 text-emerald-300" : "bg-amber-400/15 text-amber-300"
                }`}
              >
                {m.ok ? "✓" : "!"} {m.badge}
              </span>
              <div className="mt-1.5 space-y-1">
                {m.w.map((w, j) => (
                  <div key={j} className={`h-1.5 rounded bg-white/20 ${w}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// RoboGui-Arm: hand landmarks (what MediaPipe tracks) driving an arm.
const HAND: [number, number][] = [
  [50, 110],
  [36, 101], [26, 90], [19, 80], [13, 72],
  [39, 72], [37, 55], [36, 44], [35, 34],
  [50, 70], [50, 51], [50, 39], [50, 28],
  [61, 72], [63, 55], [64, 44], [65, 35],
  [71, 78], [76, 64], [79, 55], [81, 47],
];
const BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [9, 10], [10, 11], [11, 12],
  [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
];

export function ArmVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-3 p-6 sm:gap-6">
      <figure className="flex flex-col items-center gap-3">
        <svg viewBox="0 0 100 120" className="float-y h-28 w-auto sm:h-48" aria-hidden>
          {BONES.map(([a, b], i) => (
            <line key={i} x1={HAND[a][0]} y1={HAND[a][1]} x2={HAND[b][0]} y2={HAND[b][1]} stroke="rgb(255 255 255 / 0.45)" strokeWidth="1.2" />
          ))}
          {HAND.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 0 ? 3 : 2.2} fill={i === 0 ? "#ff5b1f" : "#fff"} />
          ))}
        </svg>
        <figcaption className="font-mono text-[10px] uppercase tracking-wider text-white/45">21 hand points</figcaption>
      </figure>

      <div className="flex flex-col items-center gap-2 pb-6">
        <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/60">IK</span>
        <svg width="64" height="10" viewBox="0 0 64 10" aria-hidden>
          <line x1="0" y1="5" x2="56" y2="5" stroke="#ff5b1f" strokeWidth="1.4" strokeDasharray="3 4" className="dash-flow" />
          <path d="M56 1 L63 5 L56 9" fill="none" stroke="#ff5b1f" strokeWidth="1.4" />
        </svg>
      </div>

      <figure className="flex flex-col items-center gap-3">
        <svg viewBox="0 0 120 120" className="h-28 w-auto sm:h-48" aria-hidden>
          <line x1="10" y1="112" x2="110" y2="112" stroke="rgb(255 255 255 / 0.3)" />
          <path d="M44 112 L48 103 L72 103 L76 112 Z" fill="none" stroke="#fff" strokeWidth="1.4" />
          <g className="arm-sway" style={{ transformOrigin: "60px 103px" }}>
            <line x1="60" y1="103" x2="48" y2="58" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
            <g className="arm-sway-2" style={{ transformOrigin: "48px 58px" }}>
              <line x1="48" y1="58" x2="88" y2="38" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M88 38 l9 -3 M88 38 l6 6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
              <circle cx="88" cy="38" r="3.5" fill="#161616" stroke="#fff" strokeWidth="1.4" />
            </g>
            <circle cx="48" cy="58" r="4" fill="#161616" stroke="#fff" strokeWidth="1.4" />
          </g>
          <circle cx="60" cy="103" r="4.5" fill="#161616" stroke="#fff" strokeWidth="1.4" />
        </svg>
        <figcaption className="font-mono text-[10px] uppercase tracking-wider text-white/45">6-axis arm</figcaption>
      </figure>
    </div>
  );
}

// Health-Link: a QR booking code next to a Health Locker with an access log.
function qrCells(n = 21) {
  const cells: [number, number][] = [];
  let seed = 7;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (!inFinder(x, y) && rand() > 0.52) cells.push([x, y]);
  return cells;
}
const QR = qrCells();

export function HealthVisual() {
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="none" stroke="#141413" strokeWidth="1" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#141413" />
    </g>
  );
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5 p-6 sm:gap-8">
      <figure className="flex flex-col items-center gap-3">
        <div className="rounded-2xl bg-white p-3 shadow-2xl shadow-black/40">
          <svg viewBox="-0.5 -0.5 22 22" className="h-28 w-28 sm:h-32 sm:w-32" aria-hidden shapeRendering="crispEdges">
            {QR.map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#141413" />
            ))}
            {finder(0, 0)}
            {finder(14, 0)}
            {finder(0, 14)}
          </svg>
        </div>
        <figcaption className="font-mono text-[10px] uppercase tracking-wider text-white/45">book by QR</figcaption>
      </figure>

      <div className="w-full max-w-60 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
        <p className="flex items-center gap-2 text-[13px] font-medium text-white">
          <svg width="12" height="14" viewBox="0 0 10 12" aria-hidden className="text-emerald-400">
            <rect x="1" y="5" width="8" height="6.5" rx="1" fill="currentColor" />
            <path d="M2.8 5 V3.5 a2.2 2.2 0 0 1 4.4 0 V5" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          Health Locker
        </p>
        <div className="mt-2.5 flex gap-1">
          {["Patient", "Doctor", "Hospital"].map((r) => (
            <span key={r} className="rounded-full border border-white/15 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-white/60">
              {r}
            </span>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {["X-ray", "Lab report", "Prescription"].map((r, i) => (
            <div key={r} className="flex items-center gap-2 rounded-lg bg-white/[0.05] px-2.5 py-1.5">
              <span className={`h-2 w-2 rounded-sm ${i === 0 ? "bg-sky-400" : i === 1 ? "bg-violet-400" : "bg-amber-400"}`} />
              <span className="text-[12px] text-white/80">{r}</span>
              {i < 2 && (
                <span className="ml-auto rounded-full bg-[#8E75B2]/25 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-[#c9b8ec]">
                  AI read
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[9px] uppercase tracking-wider text-white/40">access log</p>
        <div className="mt-2 space-y-1.5">
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-full bg-white/20" />
              <span className={`h-1.5 rounded bg-white/20 ${i ? "w-14" : "w-20"}`} />
              <span className="ml-auto h-1.5 w-8 rounded bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Vibe: a phone with a swipe deck whose colour theme cycles Rose → Ocean → Violet.
export function PhoneVisual() {
  const themes = [
    { name: "Rose", color: "#E8175D" },
    { name: "Ocean", color: "#2F6BFF" },
    { name: "Violet", color: "#8B5CF6" },
  ];
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-6 p-6 sm:gap-12">
      <div className="relative h-[86%] max-h-80 min-h-60 aspect-[9/18] rounded-[30px] border border-white/15 bg-[#0d0d0d] p-2 shadow-2xl shadow-black/50">
        <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-white/15" />
        <div className="relative h-[calc(100%-3.75rem)]">
          <div className="absolute inset-x-3 top-2 bottom-1 rotate-[-5deg] rounded-2xl bg-white/[0.06]" />
          <div className="absolute inset-x-2 top-1 bottom-0.5 rotate-[4deg] rounded-2xl bg-white/[0.09]" />
          <div className="vibe-swipe absolute inset-0 overflow-hidden rounded-2xl">
            <div className="vibe-theme absolute inset-0 opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/70" />
            <svg viewBox="0 0 40 40" className="absolute left-1/2 top-[28%] w-1/3 -translate-x-1/2 text-white/35" aria-hidden>
              <circle cx="20" cy="14" r="8" fill="currentColor" />
              <path d="M4 40c0-9 7-16 16-16s16 7 16 16z" fill="currentColor" />
            </svg>
            <div className="absolute inset-x-3 bottom-3">
              <div className="h-2.5 w-1/2 rounded bg-white/90" />
              <div className="mt-1.5 h-1.5 w-1/3 rounded bg-white/50" />
              <div className="mt-2.5 flex gap-1">
                <span className="h-3 w-8 rounded-full bg-white/25" />
                <span className="h-3 w-6 rounded-full bg-white/25" />
                <span className="h-3 w-9 rounded-full bg-white/25" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[11px] text-white/60">✕</span>
          <span className="vibe-theme flex h-9 w-9 items-center justify-center rounded-full text-white">
            <svg width="14" height="13" viewBox="0 0 24 22" aria-hidden>
              <path d="M12 21 C5 15.5 1 12 1 7.2 A5.7 5.7 0 0 1 12 4.3 A5.7 5.7 0 0 1 23 7.2 C23 12 19 15.5 12 21Z" fill="currentColor" />
            </svg>
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[11px] text-white/60">★</span>
        </div>
      </div>

      <div className="hidden flex-col gap-2 sm:flex">
        <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-white/45">theme per user</p>
        {themes.map((t, i) => (
          <span
            key={t.name}
            className="vibe-chip flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[12px] text-white"
            style={{ animationDelay: `${-((3 - i) % 3) * 3}s` }}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.color }} />
            {t.name}
          </span>
        ))}
      </div>
    </div>
  );
}
