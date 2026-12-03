"use client";

import { useEffect, useRef } from "react";

// A three-joint planar arm solved with FABRIK inverse kinematics.
// It follows the pointer anywhere on the page; when the pointer is idle
// or the device has no hover, it traces a slow figure-eight on its own.

const W = 420;
const H = 420;
const BASE = { x: 210, y: 352 };
const LENGTHS = [118, 100, 46];
const REACH = LENGTHS.reduce((a, b) => a + b, 0);
const FLOOR = BASE.y - 18;
const IDLE_AFTER_MS = 2600;

type P = { x: number; y: number };

function solve(joints: P[], target: P) {
  const n = joints.length - 1;
  const base = joints[0];
  const dx = target.x - base.x;
  const dy = target.y - base.y;
  const dist = Math.hypot(dx, dy);

  if (dist >= REACH) {
    for (let i = 0; i < n; i++) {
      const prev = joints[i];
      const d = Math.hypot(target.x - prev.x, target.y - prev.y) || 1;
      joints[i + 1] = {
        x: prev.x + ((target.x - prev.x) / d) * LENGTHS[i],
        y: prev.y + ((target.y - prev.y) / d) * LENGTHS[i],
      };
    }
    return;
  }

  for (let iter = 0; iter < 12; iter++) {
    joints[n] = { ...target };
    for (let i = n - 1; i >= 0; i--) {
      const a = joints[i + 1];
      const b = joints[i];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      joints[i] = {
        x: a.x + ((b.x - a.x) / d) * LENGTHS[i],
        y: a.y + ((b.y - a.y) / d) * LENGTHS[i],
      };
    }
    joints[0] = { ...base };
    for (let i = 0; i < n; i++) {
      const a = joints[i];
      const b = joints[i + 1];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      joints[i + 1] = {
        x: a.x + ((b.x - a.x) / d) * LENGTHS[i],
        y: a.y + ((b.y - a.y) / d) * LENGTHS[i],
      };
      // Keep the elbow and wrist above the floor.
      if (joints[i + 1].y > FLOOR) joints[i + 1].y = FLOOR;
    }
    const end = joints[n];
    if (Math.hypot(end.x - target.x, end.y - target.y) < 0.5) break;
  }
}

const deg = (r: number) => Math.round((r * 180) / Math.PI);

export default function RoboArm() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const q = <T extends Element>(sel: string) => svg.querySelector<T>(sel)!;

    const segs = [0, 1, 2].map((i) => q<SVGLineElement>(`[data-seg="${i}"]`));
    const segsShadow = [0, 1, 2].map((i) =>
      q<SVGLineElement>(`[data-seg-shadow="${i}"]`)
    );
    const nodes = [0, 1, 2].map((i) => q<SVGGElement>(`[data-joint="${i}"]`));
    const labels = [0, 1, 2].map((i) =>
      q<SVGTextElement>(`[data-label="${i}"]`)
    );
    const gripper = q<SVGGElement>("[data-gripper]");
    const jawA = q<SVGPathElement>("[data-jaw-a]");
    const jawB = q<SVGPathElement>("[data-jaw-b]");
    const reticle = q<SVGGElement>("[data-reticle]");
    const tether = q<SVGLineElement>("[data-tether]");
    const readout = q<SVGTextElement>("[data-readout]");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover)").matches;

    const joints: P[] = [
      { ...BASE },
      { x: BASE.x - 40, y: BASE.y - 110 },
      { x: BASE.x + 50, y: BASE.y - 170 },
      { x: BASE.x + 90, y: BASE.y - 150 },
    ];
    let goal: P = { x: 300, y: 170 };
    const current: P = { ...goal };
    let lastMove = -Infinity;
    let grip = 0; // 0 open, 1 closed
    let gripGoal = 0;
    let raf = 0;
    let visible = true;

    const toLocal = (cx: number, cy: number): P => {
      const ctm = svg.getScreenCTM();
      if (!ctm) return goal;
      const pt = new DOMPoint(cx, cy).matrixTransform(ctm.inverse());
      return { x: pt.x, y: pt.y };
    };

    const clampGoal = (p: P): P => {
      let { x, y } = p;
      y = Math.min(y, FLOOR - 6);
      // Keep the reticle inside the figure frame.
      x = Math.max(18, Math.min(W - 18, x));
      y = Math.max(18, y);
      return { x, y };
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && !canHover) return;
      lastMove = performance.now();
      goal = clampGoal(toLocal(e.clientX, e.clientY));
    };
    const onDown = () => (gripGoal = 1);
    const onUp = () => (gripGoal = 0);

    const render = (t: number) => {
      if (performance.now() - lastMove > IDLE_AFTER_MS || !canHover) {
        const s = t / 1000;
        goal = clampGoal({
          x: BASE.x + Math.sin(s * 0.55) * 150,
          y: 190 + Math.sin(s * 1.1) * 70,
        });
        // Close the gripper briefly at the lowest point of the loop.
        gripGoal = Math.sin(s * 1.1) > 0.92 ? 1 : 0;
      }

      const ease = reduced ? 1 : 0.12;
      current.x += (goal.x - current.x) * ease;
      current.y += (goal.y - current.y) * ease;
      grip += (gripGoal - grip) * 0.25;

      solve(joints, current);

      for (let i = 0; i < 3; i++) {
        const a = joints[i];
        const b = joints[i + 1];
        for (const el of [segs[i], segsShadow[i]]) {
          el.setAttribute("x1", a.x.toFixed(2));
          el.setAttribute("y1", a.y.toFixed(2));
          el.setAttribute("x2", b.x.toFixed(2));
          el.setAttribute("y2", b.y.toFixed(2));
        }
        nodes[i].setAttribute(
          "transform",
          `translate(${a.x.toFixed(2)} ${a.y.toFixed(2)})`
        );
      }

      // Joint angles: shoulder from horizontal, others relative to parent.
      const angles: number[] = [];
      let prev = 0;
      for (let i = 0; i < 3; i++) {
        const a = joints[i];
        const b = joints[i + 1];
        const abs = Math.atan2(a.y - b.y, b.x - a.x);
        let rel = i === 0 ? abs : abs - prev;
        rel = Math.atan2(Math.sin(rel), Math.cos(rel));
        angles.push(rel);
        prev = abs;
      }
      for (let i = 0; i < 3; i++) {
        const j = joints[i];
        labels[i].setAttribute("x", (j.x + 12).toFixed(1));
        labels[i].setAttribute("y", (j.y - 10).toFixed(1));
        labels[i].textContent = `J${i + 1} ${deg(angles[i])}°`;
      }

      const end = joints[3];
      const wrist = joints[2];
      const heading = (Math.atan2(end.y - wrist.y, end.x - wrist.x) * 180) / Math.PI;
      gripper.setAttribute(
        "transform",
        `translate(${end.x.toFixed(2)} ${end.y.toFixed(2)}) rotate(${heading.toFixed(2)})`
      );
      const open = 7 - grip * 5;
      jawA.setAttribute("d", `M0 ${-open} L14 ${-open} L18 ${-open + 3}`);
      jawB.setAttribute("d", `M0 ${open} L14 ${open} L18 ${open - 3}`);

      reticle.setAttribute(
        "transform",
        `translate(${goal.x.toFixed(2)} ${goal.y.toFixed(2)})`
      );
      tether.setAttribute("x1", end.x.toFixed(2));
      tether.setAttribute("y1", end.y.toFixed(2));
      tether.setAttribute("x2", goal.x.toFixed(2));
      tether.setAttribute("y2", goal.y.toFixed(2));

      readout.textContent = `X ${String(Math.round(current.x - BASE.x)).padStart(4, " ")}  Y ${String(
        Math.round(BASE.y - current.y)
      ).padStart(4, " ")}  GRIP ${grip > 0.5 ? "CLOSED" : "OPEN"}`;

      if (visible) raf = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(render);
    });
    io.observe(svg);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      className="h-full w-full select-none touch-none"
      role="img"
      aria-label="A line drawing of a three-joint robotic arm that follows your cursor"
    >
      {/* Floor and hatching */}
      <line x1="24" x2={W - 24} y1={BASE.y + 22} y2={BASE.y + 22} className="stroke-ink" strokeWidth="1" />
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          x1={30 + i * 16}
          x2={22 + i * 16}
          y1={BASE.y + 22}
          y2={BASE.y + 32}
          className="stroke-faint"
          strokeWidth="1"
        />
      ))}

      {/* Reach envelope */}
      <path
        d={`M ${BASE.x - REACH} ${FLOOR} A ${REACH} ${REACH} 0 0 1 ${BASE.x + REACH} ${FLOOR}`}
        fill="none"
        className="stroke-line"
        strokeDasharray="2 5"
      />

      {/* Base plinth */}
      <path
        d={`M ${BASE.x - 34} ${BASE.y + 22} L ${BASE.x - 24} ${BASE.y + 2} L ${BASE.x + 24} ${BASE.y + 2} L ${BASE.x + 34} ${BASE.y + 22} Z`}
        className="fill-card stroke-ink"
        strokeWidth="1.25"
      />

      {/* Tether from tool to target */}
      <line data-tether className="stroke-accent" strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />

      {/* Links: a wide light stroke under a thin ink stroke reads as a machined part */}
      {[0, 1, 2].map((i) => (
        <line
          key={`s${i}`}
          data-seg-shadow={i}
          className="stroke-card"
          strokeWidth={i === 2 ? 9 : 14 - i * 2}
          strokeLinecap="round"
        />
      ))}
      {[0, 1, 2].map((i) => (
        <line
          key={`l${i}`}
          data-seg={i}
          className="stroke-ink"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}

      {/* Gripper */}
      <g data-gripper>
        <line x1="-4" x2="2" y1="0" y2="0" className="stroke-ink" strokeWidth="1.5" />
        <line x1="0" x2="0" y1="-9" y2="9" className="stroke-ink" strokeWidth="1.5" />
        <path data-jaw-a fill="none" className="stroke-ink" strokeWidth="1.5" strokeLinejoin="round" />
        <path data-jaw-b fill="none" className="stroke-ink" strokeWidth="1.5" strokeLinejoin="round" />
      </g>

      {/* Joints */}
      {[0, 1, 2].map((i) => (
        <g key={`j${i}`} data-joint={i}>
          <circle r={i === 0 ? 9 : 7} className="fill-card stroke-ink" strokeWidth="1.5" />
          <circle r="1.75" className="fill-ink" />
        </g>
      ))}

      {/* Joint angle labels */}
      {[0, 1, 2].map((i) => (
        <text
          key={`t${i}`}
          data-label={i}
          className="fill-muted font-mono"
          fontSize="10"
          letterSpacing="0.02em"
        />
      ))}

      {/* Target reticle */}
      <g data-reticle className="stroke-accent" fill="none" strokeWidth="1.25">
        <circle r="9" />
        <line x1="-15" x2="-5" y1="0" y2="0" />
        <line x1="5" x2="15" y1="0" y2="0" />
        <line x1="0" x2="0" y1="-15" y2="-5" />
        <line x1="0" x2="0" y1="5" y2="15" />
      </g>

      <text
        data-readout
        x="24"
        y="30"
        className="fill-muted font-mono"
        fontSize="10"
        letterSpacing="0.04em"
        style={{ whiteSpace: "pre" }}
      />
    </svg>
  );
}
