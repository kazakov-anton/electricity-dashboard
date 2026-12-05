# 06 — UX patterns for the key task

Based on [`CLAUDE.md`](../../CLAUDE.md) (product brief) and the Step 04/05 findings. Desk research, 5 Dec 2026.

## The key product task

**Key task (one sentence):** A returning residential customer submits a meter reading and immediately sees that it was accepted and how much they owe (or are forecast to owe). (Brief §1: “submit a meter reading → know the amount due.”)

## Five fundamentally different UX patterns

The patterns below are different *interaction models* for the same task (not variations of one form). Each is described by how it works, where it is applied, when it fits, and when it fails.

### Pattern A — Inline home-card action (single-screen, do-it-now)

- **How it works.** The home screen already shows the context (meter, last reading, due window, current amount/forecast). The user enters the reading directly in a card/sheet anchored to that screen, submits, and the same screen updates in place with the submission status and the resulting amount/forecast — no navigation to a separate “flow”.
- **Where it is applied.** zähler. (floating “+” opens a sheet; saving closes it and updates the forecast card + toast) — see [`04-matrix.md`](./04-matrix.md); banking quick-action widgets; energy dashboards that put the next action on the overview.
- **When it is suitable.** A frequent, small, repeat task (1–3 values) for returning users; when the user must see the action and its consequence (“how much?”) together; when the product promise is speed and a single answer.
- **When it fails.** When the task needs many fields or unfamiliar decisions (first-time setup, identity/contract capture); when the input is error-prone and needs a focused, distraction-free space; when multiple meters/zones/edge cases would overload the home screen.

### Pattern B — Guided multi-step wizard (dedicated flow)

- **How it works.** The task is a separate, linear flow broken into steps (select contract/meter → enter reading(s) per zone → plausibility review → confirm → result). Each step validates before advancing; progress is explicit; the result is a dedicated confirmation screen.
- **Where it is applied.** Government/administrative e-services and tax filing; e-commerce checkout; structured supplier web forms (e.g. E.ON / Yello no-login reading forms that collect contract + meter + reading in a defined sequence).
- **When it is suitable.** Complex or rare tasks; multiple dependent inputs (multi-zone meters, several identifiers); first-time or anxious users who benefit from guardrails and one decision per screen; when compliance requires an explicit review/confirm step.
- **When it fails.** For a monthly one-minute routine it is slow and heavy; extra screens add friction for a single number; returning users relearn navigation each time; the “answer” (amount due) ends up stranded on a final screen instead of living on home.

### Pattern C — Scan-first capture (camera/OCR with confirmation)

- **How it works.** The primary input is the physical meter: the user points the camera, OCR extracts the digits (with guides/flash), the user confirms or corrects the recognized value, then submits and sees the result. Manual entry is a fallback, not the default.
- **Where it is applied.** Yello “Zählerstand scannen” (camera recognition, flashlight, manual-keyboard fallback) — [`04-matrix.md`](./04-matrix.md); mobile check deposit in banking apps; barcode/QR scanning.
- **When it is suitable.** When the user is physically at the meter (mobile), the value is long or awkward to type, and transcription errors are common; when camera/OCR quality is good and confirmation is easy.
- **When it fails.** Basements/poor light, dirty or analog/rolled digits, multi-zone meters needing several reads; on desktop (no camera context); when OCR is uncertain and the correction flow is clumsy; for accessibility (vision/motor) unless a first-class manual path exists.

### Pattern D — Conversational / assistant-guided flow

- **How it works.** A chat or voice assistant drives the task as a dialogue (“Which meter?” → “What’s today’s reading?” → validates → “Submitted — your forecast is …”). The system asks questions, the user answers in messages; confirmation and the result arrive as messages.
- **Where it is applied.** WhatsApp/SMS utility and banking bots; in-app support chatbots; voice assistants; IVR/phone confirmation (YASNO documents spoken acceptance on the phone line — [`04-matrix.md`](./04-matrix.md)).
- **When it is suitable.** Users who need hand-holding or have low form literacy; channels the user already uses; very small, linear queries; when a human/agent handoff may follow.
- **When it fails.** When the task requires precise numeric entry, a persistent verifiable status, and an explainable amount breakdown — chat buries numbers, is hard to scan/compare, and makes corrections ambiguous; slow for repeat use; weak for tables/forecasts/history; privacy concerns in shared spaces; conflicts with a calm “one answer” overview.

### Pattern E — Handoff / confirmation-package flow (generate-and-forward)

- **How it works.** The user enters the reading; the system validates it and produces a ready-to-send artifact for a third party (prefilled email, PDF confirmation, copied reference/GiroCode). The user forwards it and manually marks it as sent. Status tracks the handoff (“prepared / submitted by you”) rather than supplier acceptance.
- **Where it is applied.** Non-connected-supplier flows in our domain (Wechselpilot’s forwarding model; E.ON/Vattenfall no-login/confirmation patterns) — [`03-competitors.md`](./03-competitors.md), [`04-matrix.md`](./04-matrix.md); bank transfer by EPC QR/GiroCode; “download and send the form” government services.
- **When it is suitable.** When no end-to-end API/connection exists, so the system cannot complete delivery itself; when the user needs a portable proof/audit artifact; as a fallback that still makes the next step effortless.
- **When it fails.** As the primary path when direct submission is possible — it adds friction, depends on user follow-through, cannot produce a real “accepted by supplier” status, and breaks the one-minute routine. It also risks false confidence unless the status honestly states “submitted by you, not confirmed by supplier”.

## Recommendation for Electro Depo (from the brief)

### Best fit: Pattern A — Inline home-card action (single-screen)

This is the primary pattern for the key task, with the home screen as the place where the reading is entered and the result (status + amount due/forecast) is shown.

**Three reasons (grounded in `CLAUDE.md`):**

1. **It delivers “one minute, one answer” on the home screen.** §6.1 requires the home screen to answer “What do I need to do now, and how much?” without scrolling, and §1/§9 define success as submitting a reading and seeing the amount due in ≤ 60 s for a returning user. An inline action keeps entry, status, and amount in one place — exactly the zähler. evidence that the forecast on the first screen works (§5.3, Step 04).
2. **It makes “Always confirm” and “Explain every number” immediate and persistent.** §6.2 requires every action to end in an explicit, persistent status (no silent states); §5.1 requires showing status + consumption + effect on amount/forecast right after submitting; §6.3 requires every amount to be expandable to its calculation. An in-place result card can show the named status and the updated, explainable amount/forecast the moment the reading is saved/sent.
3. **It fits the real usage and data shape.** The audience (§2) wants clarity/peace of mind (not energy expertise), the task is a small monthly routine (1 value for single-rate, 2–3 for HT/NT zones, §4), and the MVP is desktop-first for returning users (§8). An inline card/sheet handles 1–3 fields with plausibility checks (§4) without the overhead of a wizard, while leaving room for the due window and the amount-due answer.

### Secondary option: Pattern C — Scan-first capture, as an optional input mode (contingent)

Use scan/OCR as a **secondary input mode inside Pattern A** (not a separate flow), contingent on: the user is on a mobile device at the physical meter (post-MVP/mobile adaptation, §5.4/§8); the meter is legible and single- or clearly zoned; and the recognized value is always shown for explicit confirmation/correction before submit (per §4 plausibility/“Yes, this is correct” and §6.6 forgiving). On desktop-first MVP, manual entry remains primary; the camera is an accelerator, never the only path.

*Note:* Pattern E (handoff/confirmation package) is **not optional** — it is mandated by the brief for non-connected suppliers (§5.1 hybrid delivery: PDF + pre-filled email + “Mark as submitted”). It should appear as the non-connected completion branch of Pattern A, with honest status wording (“submitted by you, not confirmed by the supplier”) per the Step 05 benchmark.

### Unsuitable as the primary pattern: Pattern D — Conversational / assistant-guided flow

Conversational UI is unsuitable as the primary way to do this task because it conflicts with the brief’s core promises: it hides the “one answer” (what to do now, how much, by when) off the home screen (§6.1), makes a persistent, glanceable status and an explainable amount/forecast breakdown hard to present and compare (§5.1, §5.2, §6.2, §6.3), slows a numeric monthly routine below the one-minute goal (§1, §9), and raises ambiguity around precise readings and irreversible confirmations. It may at most supplement help/copy, but the task itself needs a visible, numeric, confirmable surface.
