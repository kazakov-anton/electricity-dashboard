# Sitemap

**Registry** for screen names and screen files (see CLAUDE.md §13). Wireframes use only the files listed in **Screens**; they do not add new ones. The **Entities** section is the inventory the screens are built on.
**Date:** 11 Dec 2026.
**Input:** [`jtbd.md`](jtbd.md) (jobs J0–J5, E1–E4, hypotheses H1–H5), [`personas.md`](personas.md), [`research/research.md`](research/research.md) (including § Follow-up research after persona review), and the brief ([`CLAUDE.md`](CLAUDE.md)).

## Entities

**What counts as an entity:** the main object a person works with to complete a job. Each name comes from a job statement in `jtbd.md` or from an object that people work with in competitor products (research.md).
**Rules used:**
- An entity is in the main list only if a job in the main list of `jtbd.md` (J0–J5, E1–E4) needs it.
- An entity that only hypotheses H1–H5 need, or that no job needs, is under **Under consideration**.
- `[?]` = our assumption. No research source or brief section supports it.
- Values that only *describe* an object (for example the meter type) are fields, not statuses. When an entity has no lifecycle, the Statuses column says so.

**Job links:** [J0](jtbd.md#main-job) · [J1–J5](jtbd.md#related-jobs-on-the-path-to-the-main-job) · [E1–E4](jtbd.md#emotional-jobs) · [H1–H5](jtbd.md#hypotheses-no-source-in-researchmd-not-in-the-main-list)

### Main list

| Entity | Fields and parts | Job that creates it | Relationships | Statuses | Source |
|---|---|---|---|---|---|
| **Meter reading** (*Zählerstand*) | One value per zone (1, 2 or 3), reading date, the previous reading, consumption since the previous reading (kWh), optional photo of the meter, plausibility warning (lower than the last reading, unusual jump, wrong number of digits) with the user's "Yes, this is correct" answer, rejection reason and fix (if rejected), submission time, delivery channel (direct to a connected supplier / confirmation for a non-connected supplier) | [J0](jtbd.md#main-job) hand over the reading; [J1](jtbd.md#related-jobs-on-the-path-to-the-main-job) record the correct value. Its status serves [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job), [J3](jtbd.md#related-jobs-on-the-path-to-the-main-job) and [E1](jtbd.md#emotional-jobs). | **Belongs to** a Meter (and, through it, a Contract). **Has** one Submission confirmation. **Covers** one period of consumption. **Updates** the Forecast (Abschlag contract) or **produces** a Bill (monthly-bill contract). | **Before sending:** `Needs your check` (plausibility warning). **Connected supplier:** `Saved` → `Sent to supplier` → `Accepted` or `Rejected — reason and fix`. **Non-connected supplier:** `Saved` → `Confirmation ready` → `Marked as submitted by you (not confirmed by the supplier)`. **Under consideration:** `Under check by supplier` `[?]` (Yello shows "muss geprüft werden" → "bestätigt" after 1–2 days; whether a supplier API reports this state is unknown). `Corrected` `[?]` (a reading replaced before it is accepted, brief §6.6). | Brief §4, §5.1, §6.6; research.md § Benchmark mechanism 1 and 3, § Patterns (Pattern E note), § Matrix axis 2 and 4, § Follow-up F1 |
| **Submission confirmation** (proof of the reading) | Reading values per zone, reading date, submission date and time, Zählernummer, Kundennummer, Vertragskonto, supplier, delivery channel, supplier reference (connected) `[?]`; for a non-connected supplier: PDF and pre-filled email | [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) be sure the supplier accepted it **and be able to prove what I sent and when**; [E1](jtbd.md#emotional-jobs) | **Belongs to** one Meter reading. **Uses** the identifiers of the Meter and the Contract. | No statuses of its own. It shows the status of its Meter reading. | Brief §5.1; research.md § Benchmark mechanism 3, § Conclusions G3, § Follow-up F2 (users make their own screenshots and photos as proof) |
| **Meter** (*Zähler*) | Zählernummer, meter type (single-rate / 2-zone HT/NT / 3-zone), zones and their labels, number of digits, last reading per zone, Marktlokations-ID (optional) | [J1](jtbd.md#related-jobs-on-the-path-to-the-main-job) record the correct value (the form, zones and plausibility checks come from the meter) | **Belongs to** a Contract. **Has** many Meter readings. | `Active`, `Replaced` (meter change). | Brief §3, §4; research.md § Matrix axis 2 (zähler. "Zählerwechsel eintragen"; Wechselpilot: both values on a dual-tariff meter) |
| **Contract** (*Vertrag*) | Supplier, Kundennummer, Vertragskonto, billing model (Abschlag + yearly settlement / monthly actual bill), tariff: Grundpreis (€/month) and Arbeitspreis (ct/kWh) per zone, Abschlag amount (Abschlag model), billing year start and end, delivery start date, reading due window (for example "Due 20–25 Dec") | [J0](jtbd.md#main-job) know what I owe (the amount depends on the billing model and the tariff); [J4](jtbd.md#related-jobs-on-the-path-to-the-main-job) know if the advance covers real use | **Belongs to** the user (and, later, a Home — see Under consideration). **Has** one or more Meters, Abschlag payments or Bills, and one Forecast (Abschlag model). **Is with** one Supplier. | `Not started yet` (before the delivery start), `Active`, `Ended`. | Brief §3, §5.1, §5.2; research.md § Ostrom axis 2 (readings only from the delivery start), § Follow-up F1 (Ostrom refusal "außerhalb der Vertragsdaten"), § Follow-up F2 (end of supply) |
| **Supplier** (*Versorger*) | Name, connection type (connected through the simulated API / non-connected), contact address for confirmations, payment details (IBAN) | [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) the supplier is who receives and accepts the reading; [E3](jtbd.md#emotional-jobs) | **Has** many Contracts. **Receives** Meter readings (connected) or Submission confirmations (non-connected). | No statuses. The connection type (connected / non-connected) is a fixed property, not a status. | Brief §5.1, §5.2; research.md § Differentiation 3 |
| **Abschlag** (monthly advance payment) | Amount, debit or due date, payment method (for example SEPA direct debit), payment status | [J4](jtbd.md#related-jobs-on-the-path-to-the-main-job) know if the advance covers real use; [J0](jtbd.md#main-job) know what I owe (Abschlag model) | **Belongs to** a Contract (Abschlag model). **Is counted in** the Forecast. **Can be paid by** a Payment. | `Due`, `Covered by direct debit ("will be debited on …")`, `Paid`, `Overdue`. | Brief §3, §5.2; research.md § Matrix axis 3 (Rabot: Abschlag debited in the first week of the month) |
| **Forecast** (year-end settlement forecast) | Expected result in € (refund *Guthaben* or back-payment *Nachzahlung*), Abschlag paid so far, recommended Abschlag, end of the billing year, the readings it is based on, calculation breakdown ("explain every number") | [J4](jtbd.md#related-jobs-on-the-path-to-the-main-job) know if the advance covers real use; [E2](jtbd.md#emotional-jobs) feel in control before the settlement | **Belongs to** a Contract (Abschlag model). **Is updated by** each accepted Meter reading. **Uses** the Abschlag payments and the tariff. | `Refund expected`, `Back-payment expected` (zähler. traffic light: *reicht* / *knapp*); `Not updated: reading under check` (Yello does not update costs until an implausible reading is checked). | Brief §3, §5.2, §6.3; research.md § Market pattern 2, § Matrix axis 3 and 4, § Follow-up F3 (Yello "Unschlüssige Prognose") |
| **Bill** (*Rechnung*: monthly actual bill or yearly settlement) | Type (monthly bill / yearly settlement), period, consumption per zone (kWh), line items (Grundpreis × months or days, Arbeitspreis × kWh per zone), total including VAT, due date, payment status, the readings it is based on | [J5](jtbd.md#related-jobs-on-the-path-to-the-main-job) pay the period's bill; [J0](jtbd.md#main-job) know at once what I owe (monthly-bill model); [E4](jtbd.md#emotional-jobs) believe the promised bill date | **Belongs to** a Contract. **Is based on** one or more Meter readings. **Can be paid by** a Payment. | `Due`, `Covered by direct debit ("will be debited on …")`, `Paid`, `Overdue`. **Under consideration:** `Expected (not issued yet)` `[?]` (reviews show bills that come late or do not come after a reading: YASNO, Rabot). | Brief §3, §5.2; research.md § Matrix axis 4, § Differentiation 2, § Follow-up F2 |
| **Payment** | Amount, method (SEPA direct debit, bank / open banking, card, PayPal, Apple Pay / Google Pay, bank transfer with IBAN, *Verwendungszweck* and GiroCode), date, reference | [J5](jtbd.md#related-jobs-on-the-path-to-the-main-job) pay at once and on time | **Pays** a Bill or an Abschlag. **Goes to** the Supplier's IBAN. | `[?]`: the brief defines statuses for the amount due (Bill, Abschlag), not for the payment itself. Possible values (`Started`, `Completed`, `Failed`) are an assumption. | Brief §5.2; research.md § Matrix axis 4 (YASNO "в один клік") |

### Under consideration

These objects have **no job in the main list** of `jtbd.md`. They stay out of the main list until a job with a source needs them.

| Entity | Fields and parts | Why it is here | Relationships | Statuses |
|---|---|---|---|---|
| **Home** (delivery point) `[?]` | Address, Marktlokations-ID, name ("Parents' flat") | Only [H1](jtbd.md#hypotheses-no-source-in-researchmd-not-in-the-main-list) (hypothesis). The brief requires the data model to allow several homes per user (§2), so Contract may later belong to a Home. | **Would have** Contracts and Meters. | No statuses `[?]` |
| **Household member / shared access** `[?]` | Person, access rights | Only [H1](jtbd.md#hypotheses-no-source-in-researchmd-not-in-the-main-list) and H2 (H2 has no source at all). Post-MVP (brief §5.4). | **Would have access to** a Home. | `[?]` |
| **Reminder** (reading window is open) | Due window, channel, time | Only [H5](jtbd.md#hypotheses-no-source-in-researchmd-not-in-the-main-list). One Wechselpilot review praises reminders (research.md § Follow-up F3), but that is not a job yet. The due window itself is a field of Contract. | **Would belong to** a Contract. | `[?]` |
| **Consumption history** (by month and year, comparison with last year) | Periods, kWh, € per month | Only [H3](jtbd.md#hypotheses-no-source-in-researchmd-not-in-the-main-list). In the main list, consumption is a field of Meter reading and Bill. | **Would be built from** Meter readings. | No statuses |
| **Change explanation** ("Why is it higher?") | Causes: more kWh, price change, more days, seasonal effect | Only [H3](jtbd.md#hypotheses-no-source-in-researchmd-not-in-the-main-list); a brief goal (§1, §9) without research evidence. | **Would explain** a Bill or the Forecast. | No statuses |
| **Support request** `[?]` | Topic, reading or bill, messages | No job. Reviews show that users contact support when a reading is missing or refused (research.md § Follow-up F2), but the brief has no support function. | **Would refer to** a Meter reading or a Bill. | `[?]` |
| **Payment receipt** | Payment, date, amount | No job asks for proof of payment (jtbd.md, candidate for removal). | **Would belong to** a Payment. | No statuses |
| **Tip** | Text, topic | No job (jtbd.md, candidate for removal). | — | No statuses |
| **Scheduled outage** | Address, time window, grid operator | No job; post-MVP (brief §5.4). | **Would belong to** a Home. | `[?]` |

### Notes for the next steps

- **Statuses to reuse:** the Meter reading statuses are the core of J2, J3 and E1 (the MVP core in `jtbd.md`). Bill and Abschlag share one set of payment statuses (brief §5.2).
- **Open questions:** whether connected suppliers report `Under check by supplier`, and the Payment statuses. Both are `[?]`.

## Screens

**Draft, 11 Dec 2026.** Derived from what people want to do (the jobs in `jtbd.md`) and from the entities above, **not** from the structure of competitor products in `research.md`.

**Decisions**
- **No role selection at sign-in and no sections by company department.** All three personas are households that do the same routine; the difference is the contract's billing model, which changes the *content* of a screen, not the screen set.
- **Submitting a reading is not a separate screen.** It is a panel on the main screen (research.md § Patterns, Pattern A: enter the reading in place, the same screen shows the result). The result after sending is a **state** of the main screen.
- **Paying is not a separate screen.** It is a panel on `bill.html`; "Payment done" is a state of that screen.
- **Depth is minimal:** one level of screens, plus one detail screen (`reading.html`). More levels come in Step 03.
- **Personas:** **P** = The Confirmer (primary). **S1** = The Delegator, **S2** = The Pay-per-reading customer (secondary). See [`personas.md`](personas.md).

### Screen registry

| Group | Screen | File | Job | Personas |
|---|---|---|---|---|
| **Overview** | **Home — main** (what to do now and how much: reading due window, last reading and its status, what to pay, by when, and its status; the reading panel) | `home.html` | [J0](jtbd.md#main-job) hand over the reading and know at once what I owe; [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) status of the last reading; [E1](jtbd.md#emotional-jobs) | **P**, S1, S2 |
| **Readings** | Reading (one reading: status lifecycle, rejection reason and fix, correction before acceptance, submission confirmation as proof: PDF, pre-filled email, "Mark as submitted") | `reading.html` | [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) accepted, with proof; [J3](jtbd.md#related-jobs-on-the-path-to-the-main-job) understand a refusal; [E1](jtbd.md#emotional-jobs); [E3](jtbd.md#emotional-jobs) honest "submitted by you, not confirmed" | **P**, S1, S2 |
| **Readings** | Reading history (all readings per meter, each with its status and proof) | `readings.html` | [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) "be able to prove what I sent and when … settle any dispute later" | **P**, S1 |
| **Money** | Forecast (year-end refund or back-payment, Abschlag paid so far, recommended Abschlag and the change, calculation breakdown) | `forecast.html` | [J4](jtbd.md#related-jobs-on-the-path-to-the-main-job) does the advance cover real use; [E2](jtbd.md#emotional-jobs) feel in control before the settlement | **P** |
| **Money** | Bill (one monthly bill or yearly settlement: line items, total, due date, payment status, pay panel) | `bill.html` | [J5](jtbd.md#related-jobs-on-the-path-to-the-main-job) pay at once and on time; [J0](jtbd.md#main-job) know what I owe (monthly-bill model); [E4](jtbd.md#emotional-jobs) believe the bill date | S2; **P** (yearly settlement) |
| **Money** | Bills and payments (list of past bills, Abschlag payments and payments) | `bills.html` | **[ORPHAN]** — no job asks for a list of past bills or payments; payment history and receipts are a removal candidate in jtbd.md | — |
| **Contract** | Contract and meter (supplier and connection type, Kundennummer, Vertragskonto, Zählernummer, meter type and zones, tariff, billing model, Abschlag, delivery start, reading window; add a contract, record a meter change) | `contract.html` | [J1](jtbd.md#related-jobs-on-the-path-to-the-main-job) the meter type and zones define a correct reading; [J0](jtbd.md#main-job) billing model and tariff define what I owe; [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) identifiers for the confirmation | **P**, S1, S2 |
| **Access** | Sign in | `login.html` | **[ORPHAN]** — no job; needed only to reach the account | — |

### Hierarchy

```
login.html                [ORPHAN]
home.html                 MAIN — reading panel lives here
├── reading.html          (from the last-reading status on home, or from the history)
├── readings.html
│   └── reading.html
├── forecast.html         Abschlag contract only
├── bill.html             monthly-bill contract, or yearly settlement
├── bills.html            [ORPHAN]
└── contract.html
```

### Screens by persona

- **Primary — The Confirmer (P):** `home.html` (main), `reading.html`, `readings.html`, `forecast.html`, `contract.html`; `bill.html` only for the yearly settlement.
- **Secondary — The Delegator (S1):** `home.html`, `reading.html` (the honest "submitted by you" status matters most), `readings.html` (proof), `contract.html`.
- **Secondary — The Pay-per-reading customer (S2):** `home.html`, `reading.html`, `bill.html` (pay after each reading), `contract.html`. No `forecast.html`: a monthly-bill contract has no Abschlag.

### States (not screens)

These are states of the screens above. Wireframes draw them inside the screen file; they do not get their own files.

| File | States |
|---|---|
| `home.html` | No contract yet (empty → leads to `contract.html`) · Reading due · Reading panel open · Plausibility warning `Needs your check` · Sending · Result after sending (status, consumption, effect on the amount due or forecast) · Nothing due (all done) · Loading · Error |
| `reading.html` | One state per Meter reading status (see Entities): `Saved`, `Sent to supplier`, `Accepted`, `Rejected — reason and fix`, `Confirmation ready`, `Marked as submitted by you`; `Under check by supplier` `[?]`; Correcting (before acceptance) · Loading · Error |
| `readings.html` | Empty (no readings) · List · Loading · Error |
| `forecast.html` | `Refund expected` · `Back-payment expected` · `Not updated: reading under check` · Abschlag change sent (success) · Loading · Error |
| `bill.html` | `Due` · `Covered by direct debit` · `Paid` · `Overdue` · Pay panel open (method choice; bank transfer with IBAN, Verwendungszweck, GiroCode) · Payment done (success) · Payment failed `[?]` · `Expected (not issued yet)` `[?]` · Loading · Error |
| `contract.html` | Empty (add the first contract) · View · Edit · Record a meter change · Contract `Not started yet` / `Active` / `Ended` · Saved (success) · Error |
| `login.html` | Default · Wrong credentials (error) · Loading |

### Open questions

- **`bills.html` [ORPHAN]:** remove, or find a job for it. S2 pays a bill after each reading, but no source shows that people look back at past bills.
- **`login.html` [ORPHAN]:** a technical need, not a job. Keep it as a technical screen, or treat sign-in as outside the product sitemap.
- **Language switch (H4, hypothesis):** a control in the page header, not a screen.
- **Several homes (H1, post-MVP):** no screen now. The `contract.html` data must allow more than one contract per user (brief §2).

