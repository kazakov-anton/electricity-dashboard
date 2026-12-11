# Electro Depo

Repo: https://github.com/kazakov-anton/electricity-dashboard · Site: https://kazakov-anton.github.io/electricity-dashboard/

An independent personal account for household electricity customers in Germany. It makes the monthly routine take about one minute: **submit a reading → see it accepted → know what to pay**.

## What it does (MVP)

- **Meter readings:** single-rate and multi-zone meters, with plausibility checks. Readings go straight to connected suppliers with live status (`Sent → Accepted`); for other suppliers, the app generates a ready-to-send confirmation.
- **Amount due and payments:** works with both German contract models (monthly Abschlag + yearly settlement with a live forecast, or a monthly actual bill). Payment options include SEPA direct debit, bank payment, card, PayPal, Apple Pay / Google Pay, and bank transfer with a GiroCode QR.
- **Consumption insights:** monthly and yearly trends, comparison with last year, and a plain-language answer to "why is it higher?"

Later: scheduled outages and several homes per user (parents, holiday home).

## For whom

Apartment and house owners and tenants aged 25–65 who want clarity and peace of mind.

## Artifacts

| Artifact | What it is |
|---|---|
| [Site home](https://kazakov-anton.github.io/electricity-dashboard/) · [`index.html`](./index.html) | Landing page with the navigator and a product summary |
| [`CLAUDE.md`](./CLAUDE.md) | Full product brief and working rules (navigator, names) |
| [`_nav/tree.js`](./_nav/tree.js) | Page tree — the single source for the navigator |
| [`_nav/nav.js`](./_nav/nav.js) · [`_nav/nav.css`](./_nav/nav.css) | Navigator script and styles |
| [Research index](https://kazakov-anton.github.io/electricity-dashboard/research/) · [`research/index.html`](./research/index.html) | Research landing page (links to notes and captures) |
| [Research synthesis (HTML)](https://kazakov-anton.github.io/electricity-dashboard/research/research.html) · [`research/research.html`](./research/research.html) | One-page synthesis (dark layout): competitors, benchmark, patterns, conclusions + screens |
| [`research/research.md`](./research/research.md) | Synthesis of steps 03–06 (markdown source) |
| [`research/notes/03-competitors.md`](./research/notes/03-competitors.md) | Competitor analysis: hard, soft and aspirational, including what's visible without login |
| [`research/notes/04-matrix.md`](./research/notes/04-matrix.md) | Competitor matrix: five competitors compared on first screen, key task, amount due, completion and language |
| [`research/notes/05-benchmark.md`](./research/notes/05-benchmark.md) | Benchmark on submission-status transparency: criteria, cross-niche exemplars, MVP takeaways |
| [`research/notes/06-patterns.md`](./research/notes/06-patterns.md) | UX patterns for the key task: five approaches, best-fit recommendation, unsuitable pattern |
| [`research/notes/people.md`](./research/notes/people.md) | People: who uses and pays, motivation, fears, mistakes, support reasons — sourced observations from research.md, plus a list of unknowns |
| [Personas & JTBD (HTML)](https://kazakov-anton.github.io/electricity-dashboard/personas.html) · [`personas.html`](./personas.html) | One dark page: persona cards (primary marked), job hierarchy, JTBD matrix, MVP core; `[?]` and hypothesis markers |
| [`personas.md`](./personas.md) | Persona registry: The Confirmer (primary), The Delegator, The Pay-per-reading customer — behaviour-based, sourced from research.md |
| [`jtbd.md`](./jtbd.md) | Jobs to be done: main job, related jobs, emotional and social jobs, and hypotheses — each with persona and research source |
| [`sitemap.md`](./sitemap.md) | Screen registry: entities (fields, jobs, relationships, statuses) and the draft screen list (group, screen, file, job; main screen `home.html`; orphans marked; states per screen) and the navigation model (global items, click depth to the main job, screen types, toggle) |
| [`research/notes/personas-review.md`](./research/notes/personas-review.md) | Critical review of personas.md and jtbd.md: status of each statement (confirmed / hypothesis / fabricated), highest-risk assumptions, 3 research questions with where to look |
| [`research/screens/`](./research/screens/) | Screen captures of competitors' public pages (`04-*.png`); `own/` is for redacted captures from our own accounts |

## Status

Research stage. A clickable desktop-first prototype (React + TypeScript + Vite, mock data, English and German) comes next.
