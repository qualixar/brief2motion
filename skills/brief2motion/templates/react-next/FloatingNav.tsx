'use client';
import { useEffect, useState } from 'react';

export interface NavLink {
  label: string;
  href: string;
}

export function FloatingNav({
  brand,
  links,
  ctaLabel,
  ctaHref,
}: {
  brand: string;
  links: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 py-3 sm:px-8">
      <div
        className={`mx-auto flex items-center justify-between gap-4 rounded-full border transition-all duration-300 ${
          scrolled
            ? 'max-w-3xl border-white/15 bg-slate-950/80 px-5 py-2.5 shadow-2xl shadow-black/40 backdrop-blur-xl'
            : 'max-w-6xl border-transparent bg-transparent px-4 py-3'
        }`}
      >
        <a href="#top" className="text-base font-bold tracking-tight text-white">
          {brand}
        </a>
        <nav aria-label="Primary" className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={ctaHref}
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-slate-950 transition-transform hover:bg-amber-50 active:scale-[0.97]"
          >
            {ctaLabel}
          </a>
        </nav>
      </div>
    </header>
  );
}
