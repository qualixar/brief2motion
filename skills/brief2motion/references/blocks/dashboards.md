# Dashboards & Interactive App Screens

Landing pages sell the product; app screens prove it exists (`scrolltide.co/ui`, `kibo`, `originui`). Whether you are building a full dashboard app or embedding a live interactive product preview inside a SaaS hero, build real interactive state rather than static placeholder rectangles.

## 1. Anatomy of a High-Craft App Screen

- **App Chrome:** Compact sidebar or top workspace switcher, search / `Cmd+K` filter input, environment or timeframe switcher, and crisp 1 px structural borders (`rgb(255 255 255 / 0.09)` on dark, `rgb(15 23 42 / 0.09)` on light).
- **KPI Metric Row:** 3 to 4 compact tiles using `font-variant-numeric: tabular-nums`, inline SVG sparklines (drawn sharply from real data points), and semantic delta pills (+ text/icon, never color alone).
- **Live Interactive Workspace:** Filterable data table, tabbed inspector, or status queue where clicking a timeframe (`7d`, `30d`, `90d`) or filter tab genuinely updates the KPIs, SVG chart path, and rows smoothly.
- **Declared UI States:** Include reachable empty/no-results, loading skeleton, and detail drawer states so the screen behaves like shipped software.

## 2. Interactive Timeframe + Sparkline Widget Sketch (Vanilla HTML + React Notes)

```html
<section class="app-frame" aria-label="Workspace telemetry preview">
  <header class="app-bar">
    <div class="app-title"><span class="dot" aria-hidden="true"></span><strong>Production</strong><span class="pill">Sample data</span></div>
    <div class="seg" role="tablist" aria-label="Time range">
      <button role="tab" aria-selected="true" data-range="7d">7d</button>
      <button role="tab" aria-selected="false" data-range="30d">30d</button>
      <button role="tab" aria-selected="false" data-range="90d">90d</button>
    </div>
  </header>
  <div class="kpi-grid">
    <article class="kpi">
      <span class="kpi-label">Median latency</span>
      <strong class="kpi-val" data-kpi="latency">18.4 ms</strong>
      <svg class="spark" viewBox="0 0 120 32" aria-hidden="true"><path data-spark="latency" d="M2 22 L28 19 L54 24 L82 14 L118 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </article>
    <article class="kpi">
      <span class="kpi-label">Checks passed</span>
      <strong class="kpi-val" data-kpi="pass">99.4%</strong>
      <svg class="spark" viewBox="0 0 120 32" aria-hidden="true"><path data-spark="pass" d="M2 24 L28 20 L54 18 L82 12 L118 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </article>
    <article class="kpi">
      <span class="kpi-label">Active builds</span>
      <strong class="kpi-val" data-kpi="builds">142</strong>
      <svg class="spark" viewBox="0 0 120 32" aria-hidden="true"><path data-spark="builds" d="M2 26 L28 21 L54 15 L82 17 L118 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </article>
  </div>
</section>
```

```css
.app-frame {
  border-radius: 20px; border: 1px solid rgb(255 255 255 / 0.12);
  background: linear-gradient(180deg, rgb(18 22 34 / 0.92), rgb(11 14 22 / 0.96));
  box-shadow: 0 28px 80px rgb(0 0 0 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.08);
  padding: clamp(16px, 2.5vw, 24px); color: #f8fafc;
}
.app-bar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid rgb(255 255 255 / 0.08); }
.seg { display: inline-flex; gap: 4px; padding: 3px; border-radius: 10px; background: rgb(255 255 255 / 0.06); }
.seg button { min-height: 32px; padding: 0 12px; border: 0; border-radius: 8px; background: transparent; color: #cbd5e1; cursor: pointer; font-weight: 500; }
.seg button[aria-selected="true"] { background: #f8fafc; color: #090d16; font-weight: 600; }
.kpi-grid { margin-top: 16px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.kpi { padding: 14px; border-radius: 14px; background: rgb(255 255 255 / 0.04); border: 1px solid rgb(255 255 255 / 0.07); display: grid; gap: 6px; }
.kpi-label { font-size: 0.8125rem; color: #94a3b8; }
.kpi-val { font-size: clamp(1.35rem, 2.4vw, 1.85rem); font-variant-numeric: tabular-nums; letter-spacing: -0.025em; }
.spark { width: 100%; height: 28px; color: #f97316; }
@media (max-width: 680px) { .kpi-grid { grid-template-columns: 1fr; } }
```

## 3. React / Next.js Stack for Dashboards

- **Charts & sparklines:** crisp hand-crafted SVG for compact sparklines, or `shadcn/ui` Charts (Recharts) for full multi-series analytics.
- **Data tables & Kanban:** `@tanstack/react-table` + `kibo` (MIT) or `originui` / `coss` (MIT) composable primitives.
- **Command palette & drawers:** `cmdk` (MIT) + `vaul` (MIT) + `sonner` (MIT) for instant keyboard triage.
- **Honest labeling:** any illustrative preview inside a marketing site MUST visibly state `Sample data` so no visitor confuses a demo fixture with live telemetry.
