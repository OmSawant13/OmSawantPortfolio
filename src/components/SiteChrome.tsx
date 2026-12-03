import Link from "next/link";
import { site, withBasePath } from "@/content";

export const Arrow = ({ className = "", size = 11 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 11 11" aria-hidden className={className}>
    <path d="M2 9 L9 2 M3.5 2 H9 V7.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/demos", label: "Demos" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-line/80 bg-paper/85 px-2 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2.5 pl-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath("/avatar-face.webp")}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full border border-line bg-[#e8e4dc] object-cover"
          />
          <span className="text-[15px] font-semibold tracking-tight">
            Om Sawant<span className="text-accent">.</span>
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-ink/[0.05] hover:text-ink ${
                l.href === "/demos" ? "hidden sm:inline" : "hidden md:inline"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] text-paper transition-colors hover:bg-accent"
          >
            Résumé <Arrow />
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-2 px-5 pb-10 pt-6 font-mono text-[11px] text-muted sm:flex-row sm:justify-between sm:px-8">
      <span>© 2026 {site.name}</span>
      <span>Designed & built in Navi Mumbai</span>
      <a href="#top" className="link-draw self-start hover:text-ink sm:self-auto">
        Back to top ↑
      </a>
    </footer>
  );
}
