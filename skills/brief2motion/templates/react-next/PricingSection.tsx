'use client';
import { useState } from 'react';
import { motion } from 'motion/react';

export interface PlanItem {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  annual: number;
  features: string[];
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

const SPRING = { type: 'spring' as const, stiffness: 480, damping: 36 };

export function PricingSection({ plans }: { plans: PlanItem[] }) {
  const [annual, setAnnual] = useState(true);

  return (
    <section aria-labelledby="pricing-heading" className="mx-auto max-w-5xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-400">Pricing</p>
          <h2 id="pricing-heading" className="mt-2 text-4xl font-bold tracking-tight text-white">
            Clear plans, zero surprise seats
          </h2>
        </div>
        <div role="group" aria-label="Billing interval" className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
          {(['monthly', 'annual'] as const).map((mode) => {
            const active = (mode === 'annual') === annual;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                onClick={() => setAnnual(mode === 'annual')}
                className="relative min-h-9 rounded-full px-4 text-sm font-medium text-slate-200 transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="billing-pill"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className={`relative z-10 ${active ? 'text-slate-950 font-semibold' : ''}`}>
                  {mode === 'annual' ? 'Annual (-20%)' : 'Monthly'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {plans.map((p) => (
          <article
            key={p.id}
            className={`rounded-3xl border p-8 ${
              p.featured
                ? 'border-amber-400/50 bg-slate-900/90 shadow-2xl shadow-amber-500/10'
                : 'border-white/10 bg-slate-950/70'
            }`}
          >
            <h3 className="text-xl font-semibold text-white">{p.name}</h3>
            <p className="mt-1 text-sm text-slate-300">{p.tagline}</p>
            <p className="mt-6 text-5xl font-bold tabular-nums tracking-tight text-white">
              ${annual ? p.annual : p.monthly}
              <span className="text-base font-normal text-slate-400">/mo</span>
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a
              href={p.ctaHref}
              className={`mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-full px-6 text-sm font-semibold transition-transform active:scale-[0.98] ${
                p.featured
                  ? 'bg-white text-slate-950 hover:bg-amber-50'
                  : 'border border-white/20 text-white hover:bg-white/10'
              }`}
            >
              {p.ctaLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
