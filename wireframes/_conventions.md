# Wireframe conventions (Electro Depo)

**Status:** rules for Lesson 8 wireframes. Do **not** create the actual screen designs until the next step asks for them.  
**Source of truth:** this file + [`../sitemap.md`](../sitemap.md) + [`../CLAUDE.md`](../CLAUDE.md) + [`../flows.md`](../flows.md).

## 1. Detail level (skeleton only)

- Show **structure, hierarchy, and zones only**, rendered in **grayscale**.
- **No** colors, fonts/branding typography, brand styling, icons, illustrations, shadows, chart styling, or final UI polish.
- Use simple boxes, rules, and labels to communicate layout and priority. Content is real; visual treatment is placeholder.

## 2. Frame and width

- **Desktop-first** (brief §8): primary product width **from 1280 px**.
- Every screen is placed inside a `.device` frame of that width. For this desktop-first product use: `max-width: 1280px` (the main product width from the brief).
- For a mobile-first product the rule would be a standard mobile phone width; this product is desktop-first, so use the 1280px desktop frame now. **A second width is added in Lesson 10** (mobile, from 360 px) — do not add it now.
- Styles for the frame and skeleton live in [`_frame.css`](./_frame.css). **Every screen must link to this file.**
- Layouts must not break at the product widths (desktop 1280+; mobile 360+ is validated in Lesson 10).

## 3. Header and global navigation

- Header and global navigation are **standard components**. Their **markup must be identical across every product screen**.
- Navigation follows the model defined in `sitemap.md`: a **sidebar** for desktop (global nav). The product sidebar is product UI (not the repo `_nav/`).
- Global nav items (per sitemap): **Home** → `home.html`, **Readings** → `readings.html`, **Money** → `forecast.html` (Abschlag contract) or `bill.html` (monthly-bill contract, per contract context). `contract.html` is deep (account area at the bottom of the sidebar / account button on mobile header) — not a global nav item, but its access point must be present consistently. No extra items.
- Mark the current location consistently (same pattern on every screen).
- The product sidebar/header is product UI. The repo navigator (`_nav/`) is separate project tooling and must also be included on every HTML page created (see CLAUDE.md §12).

## 4. Markup

- Use **semantic HTML**: `header`, `nav`, `main`, `section`, `aside`, `article`, `form`, `button`, `table`, lists (`ul`/`ol`), headings, labels, etc.
- Do **not** rely solely on `div` elements. Use `div` only when no semantic element fits.
- Forms use real `<form>`, `<label>`, `<input>`, `<button>` structure. Data tables/lists of records use `<table>` where appropriate.

## 5. Content (no lorem ipsum)

- Use **actual content relevant to the product domain** — no "lorem ipsum" placeholders.
- Use the entities and fields defined in [`../sitemap.md`](../sitemap.md) (Entities section) and the scenarios/states in [`../flows.md`](../flows.md).
- Use the mock-data reality from the brief (§8): at least two personas — a **single-rate apartment on an Abschlag contract** and a **2-zone house on a monthly bill** — plus one connected supplier and one non-connected supplier, and 2+ years of readings. Reflect these in screen content.
- Copy must be clear and plain-language (brief §6.5). German domain terms may appear with their plain meaning where helpful (e.g. Abschlag = monthly advance payment).

## 6. File naming

- Base screen page: `wireframes/<name>.html`.
- State page: `wireframes/<name>-<state>.html`.
- Use the **screen names provided in `sitemap.md`** (registry). Do not invent names.

**MVP screens (registry, after orphan resolution):** `home.html`, `reading.html`, `readings.html`, `forecast.html`, `bill.html`, `contract.html`.

## 7. States (separate pages)

- **Each state is a SEPARATE page.** The base page is the functional/default view of the screen.
  - For an input/action screen, the base page is the form/ready view (e.g. home shows the reading panel in its due-window default as defined per screen).
- State suffixes: `-empty`, `-error`, `-loading`. Action screens also include `-success` (confirmation following an action).
- **Structure stays the same; content varies.**
- A state marked with **"—"** in `sitemap.md` does **not** get a page.
- Only create state pages that exist in the sitemap states list for that screen.

### State pages implied by the sitemap (from `sitemap.md`)

For each screen, the base page is the functional/default view. Each named state below becomes its own page (`<name>-<state>.html`) with the **same structure** and different content. Use `-empty`, `-error`, `-loading`, and `-success` (action confirmation) where they apply; use a descriptive suffix for other named states (e.g. `reading-rejected.html`). Do not invent states not in the sitemap.

| File (base = functional view) | States from sitemap (each a separate page when built) |
|---|---|
| `home.html` (functional: reading due / panel ready) | No contract yet (`home-empty.html`) · Reading due · Reading panel open · Plausibility warning `Needs your check` · Sending · Send failed / `Saved` not sent (retry) · Result after sending (status, consumption, effect) · `Sent to supplier` (no answer yet) · `Confirmation ready` (not marked submitted) · Nothing due (all done) · Loading (`home-loading.html`) · Error (`home-error.html`) |
| `reading.html` (functional: one reading, default status view) | Per Meter reading status: `Saved`, `Sent to supplier`, `Accepted`, `Rejected — reason and fix`, `Rejected — no reason from supplier`, `Confirmation ready`, `Marked as submitted by you`; `Under check by supplier` `[?]` · Correcting (before acceptance) · Proof/confirmation view (PDF/email) · Proof creation loading (`reading-loading.html` / named loading state) · Proof/PDF error (`reading-error.html` or named) · Loading (`reading-loading.html`) · Error (`reading-error.html`) |
| `readings.html` (functional: list) | Empty (`readings-empty.html`) · List (base) · Loading (`readings-loading.html`) · Error (`readings-error.html`) |
| `forecast.html` (functional: forecast view) | `Refund expected` · `Back-payment expected` · `Not updated: reading under check` · Abschlag change sent (`forecast-success.html`) · Loading (`forecast-loading.html`) · Error (`forecast-error.html`) |
| `bill.html` (functional: bill due / view) | `Due` (base/default) · `Covered by direct debit` · `Paid` · `Overdue` · Pay panel open · Payment done (`bill-success.html`) · Payment failed `[?]` (`bill-error.html`/named) · `Expected (not issued yet)` `[?]` · Loading (`bill-loading.html`) · Error (`bill-error.html`) |
| `contract.html` (functional: view contract) | Empty / add first contract (`contract-empty.html`) · View (base) · Edit · Record a meter change · Contract `Not started yet` / `Active` / `Ended` · Saved (`contract-success.html`) · Field/validation error (`contract-error.html`/named) · Error (`contract-error.html`) |

**Note:** where sitemap lists several named variants that share a suffix category (e.g. multiple error cases), pick clear descriptive names during build but keep the same structure and do not add states beyond the sitemap.

## 8. Deferred (later)

- Color, typography, shadows, icons, chart styling, and the final UI (Lesson 9+ / design system).
- Mobile adaptation as a second frame width (Lesson 10).
- Real backend; prototype uses mock data / simulated supplier API (brief §8).

## 9. Naming / registries

- Never invent screen names. Use `sitemap.md`. When a page is created, add it to `_nav/tree.js` in the same step and include the repo navigator (CLAUDE.md §12).
