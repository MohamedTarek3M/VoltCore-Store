# VoltCore (فولت كور) — Electronics & Maker Components Store

CSE219 E-Commerce UX project: a static electronics storefront prototype used for UX experiments
(theme variants, checkout variants, session telemetry, CSV export).

The 44-product catalog (development boards, sensors, motors & robotics, power & batteries,
displays & LEDs, components & ICs, tools & prototyping) — including item names, EGP prices,
specifications and product photos — is based on [Most Electronics](https://mostelectronic.com)
in Abbassia, Cairo.

## Project Structure

```
voltcore-store/
├── index.html          # App entry point (open directly in a browser)
├── styles.css          # All styles and experiment theme variants
├── app.js              # Catalog, storefront logic, checkout variants, telemetry & dashboard
├── favicon.svg         # Custom VoltCore bolt favicon
└── docs/               # Reports and presentation
    ├── 01-method-and-experimental-design.pdf
    ├── 02-introduction-research-plan-and-procedure.pdf
    ├── 03-results-and-discussion.pdf
    ├── 04-recommendations-redesign-and-conclusion.pdf
    ├── ux-research-plan-and-design-alternatives.pdf
    └── electronati-presentation.pdf
```

## Running

No build step or server is required. Open `index.html` in a browser.

The top "CSE219 Lab" bar lets you switch design themes, checkout variants (A/B/C),
start a telemetry session, and open the results dashboard with CSV export.
