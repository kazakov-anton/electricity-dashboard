# Electro Depo — Product Brief

This file is the source of truth for the product. Read it before designing or building anything, and update it when a decision changes.

Repo: https://github.com/kazakov-anton/electricity-dashboard · Site: https://kazakov-anton.github.io/electricity-dashboard/

## 1. Product

**Electro Depo** is an independent personal account for residential electricity customers in Germany. It works with any supplier (it is **not** the supplier itself).

Users can:
- submit meter readings and see that they were accepted,
- see what they owe or what they're forecast to owe,
- pay,
- understand their consumption and why the amount is what it is.

**Goal:** the monthly electricity routine takes **about one minute** and leaves no open questions:
- "Was my reading accepted?"
- "How much do I have to pay, and by when?"
- "Why is the amount this high?"

**Key task:** submit a meter reading → know the amount due. Everything else supports this flow.

## 2. Audience

- Owners and tenants of apartments and private houses in Germany, aged **25–65**.
- Some manage accounts for their parents or a holiday home (multi-account is post-MVP, but the data model must allow several homes per user from day one).
- Top priorities: **clarity and peace of mind**. They are not energy experts and don't want to become one.
- **Primary persona: The Confirmer.** Submits the reading in the supplier app every month, pays a fixed Abschlag, and wants proof that the reading arrived. Secondary: The Delegator, The Pay-per-reading customer. See [`personas.md`](personas.md) (registry) and [`personas.html`](personas.html).
- **Main job (J0):** "When my monthly meter reading is due, I want to hand over the reading and know at once what I owe, so that this month's electricity is settled and I can stop thinking about it." MVP core jobs: J2 (reading accepted, with proof), J0, J3 (understand a refusal). See [`jtbd.md`](jtbd.md).

## 3. Market: Germany

- Currency is EUR and energy is measured in kWh. Use German number and date formats in the German UI (`1.234,56 €`, `04.12.2026`) and English formats in the English UI (`€1,234.56`, `4 Dec 2026`).
- **Two contract/billing models, supported per contract:**
  1. **Abschlag + Jahresabrechnung** (the usual German model). The user pays a fixed monthly advance and gets a yearly settlement. Each reading updates a **live forecast** of the year-end result (refund or back-payment, *Nachzahlung / Guthaben*) and, if it drifts, suggests adjusting the Abschlag.
  2. **Monthly actual bill.** Each reading produces a bill for that period's actual consumption.
- **Price structure to show and explain:** *Grundpreis* (standing charge, €/month) + *Arbeitspreis* (unit price, ct/kWh) per tariff zone. Prices include VAT.
- **Identifiers a user may need:** Zählernummer (meter number), Kundennummer (customer number), Vertragskonto (contract account), Marktlokations-ID (optional).
- Accessibility: aim for **WCAG 2.2 AA** (also relevant under the German BFSG accessibility law).

## 4. Meters and tariffs

- **Single-rate** meters (one reading).
- **Multi-zone** meters: 2-zone (HT/NT, day/night) and 3-zone (peak / semi-peak / night).
- The reading form adapts to the meter: one input per zone, labelled with the zone and the last reading.
- **Plausibility checks before sending:** a new reading lower than the last one, an unusually high jump versus the user's history, or the wrong number of digits gets a calm, specific warning with a "Yes, this is correct" path. Never a dead end.
- Optional: attach a photo of the meter as proof.

## 5. MVP scope

### 5.1 Readings (core)
- Clear call to action on the home screen: "Submit reading", with the due window ("Due 20–25 Dec").
- **Hybrid delivery to the supplier:**
  - **Connected suppliers** (simulated API): the reading is sent directly, and its status is shown as `Sent → Accepted` or `Rejected — here's why and how to fix it`.
  - **Other suppliers:** the app stores the reading and generates a ready-to-send confirmation (PDF and pre-filled email with all identifiers) plus a "Mark as submitted" step.
- Right after submitting, show the result: status, consumption for the period, and its effect on the amount due or the forecast.
- Reading history with status per entry.

### 5.2 Amount due and payments
- One unambiguous answer at the top: **what to pay, by when, and the status** (paid / due / overdue / covered by direct debit).
- Abschlag contracts: next Abschlag, plus the forecast year-end refund or back-payment.
- Monthly contracts: current bill with a line-item breakdown.
- **All payment methods are acceptable** (all simulated in the prototype):
  - SEPA direct debit (status only: "will be debited on …"),
  - pay via bank / open banking (PSD2 payment initiation to the supplier's IBAN, reference pre-filled),
  - card, PayPal, Apple Pay / Google Pay,
  - manual bank transfer: IBAN, reference (*Verwendungszweck*), and a GiroCode (EPC QR) to copy or scan.
- Payment history and receipts.

### 5.3 Consumption insights
- Consumption by month and year, comparison with the same period last year, and cost per month.
- **"Why is it higher?"** A plain-language explanation that splits a change into its causes: more kWh used, a price change, more days in the period, or a seasonal effect.
- Forecast to the end of the billing year.
- Gentle, optional tips. No lecturing.

### 5.4 Post-MVP (designed for, not built)
- Scheduled power outages by address (from the grid operator, *Netzbetreiber*).
- Several homes or contracts per user (parents, holiday home), plus account sharing.
- Native mobile apps.

## 6. Experience principles

1. **One minute, one answer.** The home screen answers "What do I need to do now, and how much?" without scrolling.
2. **Always confirm.** Every action ends in an explicit, persistent status. No silent states.
3. **Explain every number.** Every amount can be expanded to show how it was calculated.
4. **Calm by default.** No alarming red unless something actually needs action. Warnings are specific and include the fix.
5. **Plain language.** Explain jargon in place: Abschlag → "monthly advance payment".
6. **Forgiving.** Readings can be corrected before they are accepted, and every flow can be undone or retried.

## 7. Visual direction: calm and trustworthy

- Quiet and airy: a neutral base with **one warm energy accent**. It should feel like a good banking app.
- Big, clear numbers for amounts and readings; tabular figures for digits.
- Generous spacing; body text at least 16 px; high contrast; light and dark themes.
- Minimal decoration; charts are simple and labelled directly.

## 8. Platform and build

- **Desktop web first** (from 1280 px), then adapted for mobile (from 360 px). Layouts must not break at either size.
- **Deliverable at this stage:** a clickable, front-end-only prototype with realistic mock data.
- **Stack:** React + TypeScript + Vite. Mock data and a simulated supplier API (latency, accept/reject) live in a separate layer so a real backend can replace them later.
- **i18n:** **English is the default** and German is the second language; all copy goes through translation files from day one.
- **Mock data:** at least two personas:
  - a single-rate apartment on an Abschlag contract,
  - a 2-zone house on a monthly bill,

  plus one connected supplier and one non-connected supplier, and 2+ years of readings.

## 9. Success criteria

- Submitting a reading and seeing the amount due takes ≤ 60 s for a returning user.
- Zero ambiguous states: every reading and payment has a visible status.
- A user can answer "why is it higher?" without leaving the app.

## 10. Working conventions

- Designs can live in Figma (the Figma MCP is connected); implementation goes in this repo.
- Use Playwright (MCP) to check pages visually at desktop and mobile widths.
- Keep this brief current. Record decisions and their reasons here.
- **Create only what is needed now.** Add a directory or registry only when the current lesson or step requires it — never in advance.
- **Wireframe hygiene:** keep all styling in `wireframes/_frame.css` using its grayscale variables (no inline colors or visual styling in `wireframes/*.html`), and make every action label link to the screen that performs that action.
- **OpenAI Codex is for graphics only.** It runs with the API key through the AUTO1 Delorean gateway. Use it only for graphic work: images, illustrations, icons and other visual assets. Don't use it for code, research, copy or analysis; that work stays with Claude.

## 11. Repository

Published with GitHub Pages from the root of `main`. The empty `.nojekyll` file must stay, otherwise Pages hides `_`-prefixed folders such as `_nav/`.

```
index.html          landing page (product summary + navigator)
_nav/tree.js        page tree — single source for the navigator
_nav/nav.js         renders the sidebar from tree.js
_nav/nav.css        navigator styles (neutral tooling, not product UI)
research/           research artifacts
research/notes/     research write-ups, numbered by step (03-competitors.md, …)
research/screens/   screen research (references, captures)
personas.md         persona registry (primary: The Confirmer)
jtbd.md             jobs to be done + JTBD matrix
personas.html       personas, jobs and matrix as one dark page
.nojekyll           lets Pages serve _nav/
CLAUDE.md           this brief
README.md           summary + index of artifacts
```

## 12. Navigator

Research conclusions: `research/research.md` (synthesis of 03–06) and `research/research.html`. Screen map: `sitemap.md`. User routes: `flows.md` (interactive: `ia.html#flows`). IA preview: `ia.html`.


The navigator is the left sidebar that appears on every HTML page in the repository. It is a tool for working on the project, not part of the product, so its styling stays neutral.

- Wiring: the page sets its depth to the repo root on `<body data-root="…">` (`./` at the root, `../` one level down, `../../` two levels down), links `_nav/nav.css`, and loads `_nav/tree.js` and then `_nav/nav.js` at the end of `<body>`, all through that root.
- The navigator follows the site light/dark theme (same theme as the page). It does not keep a separate fixed palette.
- Shared page assets: `assets/site.css` (semantic tokens and layout), `assets/theme-init.js` (early theme/language setup to prevent flash), `assets/i18n.js` (runtime language switch), and `assets/i18n-data.js` (EN/UA dictionary). The EN / UA and theme toggles sit in the nav head, on one row, and are also reachable in the mobile menu.
- `review.html` and `wireframes/*.html` have no `data-i18n` keys. They load `assets/i18n-wireframes.js` (Ukrainian text keyed by the exact English text) and `assets/text-i18n.js` (swaps text nodes and attributes). When you change English text on these pages, update its key in `assets/i18n-wireframes.js`. Navigator items can carry their own Ukrainian label as `uk:` in `_nav/tree.js`.
- The navigator renders inside a Shadow DOM, so page styles cannot change it; its width is reserved in CSS before it mounts, so pages do not shift.
- Every top-level item in `tree.js` has an `icon` (a key of `ICONS` in `nav.js`, Lucide icons). On desktop the whole sidebar collapses to an icon rail; the choice is remembered per browser. On mobile it is a top bar with a "Menu" button.
- `tree.js` lists only pages that exist. A branch appears with its first page, and nested pages (e.g. screen states) go in `children`.
- A node with children is a collapsible branch; the branch with the current page opens automatically; the user's choice is remembered per browser.

**Page skeleton (content pages):** H1 → one `.lede` paragraph (max 2 sentences) → H2 sections → a "Related" list at the end (`section.related`, key `common.related`). No kicker, pill or date line above the H1, and no "Electro Depo —" prefix in the H1. Say each fact once and link to it from other places. Explanatory text follows ASD-STE100, and every change updates the EN and UA text together.

**Rule:** whenever a new HTML page is created, it must include the navigator and be added as an entry in `_nav/tree.js` in that same step.

Exception: a redirect-only page (such as `flows.html`) has no navigator and no tree.js entry.

## 13. Names

Names for screens, personas, components, tokens and text keys are **never invented in prompts**. Take them from their registry:

| What | Registry |
|---|---|
| Screens (including "main" and "contrast" variants) | `sitemap.md` |
| Personas (with the "primary" persona identified) | `personas.md` |
| Components | `design-system/inventory.md` and `design-system/docs/` (from Lesson 9) |
| Color roles | `design-system/tokens.css` |
| Text keys | `microcopy.md` |
| Pages | `_nav/tree.js` |

- If a prompt refers to an item by its role (e.g. "main screen", "primary persona"), look up its specific name in the corresponding registry.
- Renaming an item requires updating the registry, the navigator, and every reference to it, all in the same step.
- Registries are created only when a lesson first needs them (see §10). Until a registry exists, add it in the step that introduces its first item instead of naming things in passing.
