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

**Main path of the primary persona (The Confirmer), 18 Dec 2026.** The Flow position and States columns are filled in only for the screens of the main flow: the screens of P2 / J0 (main job), P1 / J2 and P3 / J3 in [`flows.md`](flows.md). The main screen is still `home.html`. **States** lists only empty, error, loading and success (success only on an action screen). The base view of a screen is not a state. `–` means no state of that type, with the reason. The full list of states per file stays in *States (not screens)* below. Other branches come in step 08.

| Group | Screen | File | Job | Personas | Flow position (flows.md) | States |
|---|---|---|---|---|---|---|
| **Overview** | **Home — main** (what to do now and how much: reading due window, last reading and its status, what to pay, by when, and its status; the reading panel) | `home.html` | [J0](jtbd.md#main-job) hand over the reading and know at once what I owe; [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) status of the last reading; [E1](jtbd.md#emotional-jobs) | **P**, S1, S2 | **Entry of P2 / J0, P1 / J2 and P3 / J3.** J0: start → the reading panel → result → job closed. J2: shows the last-reading status, then leads to `reading.html`. J3: shows `Rejected` with a short reason, then leads to `reading.html`. **Action screen** (the reading panel). | **Loading:** account data; sending to supplier; calculating consumption and forecast. **Empty:** no contract yet → `contract.html`. **Error:** could not load (Retry); value not plausible → `Needs your check` (fix it or "Yes, this is correct"); not sent → reading stays `Saved` (retry now or later); email or PDF not created → copy the identifiers by hand; `Forecast not updated: reading under check`. **Success:** result on the same screen: status (`Sent to supplier` → `Accepted`, or `Marked as submitted by you`), consumption, next Abschlag, year-end forecast. |
| **Readings** | Reading (one reading: status lifecycle, rejection reason and fix, correction before acceptance, submission confirmation as proof: PDF, pre-filled email, "Mark as submitted") | `reading.html` | [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) accepted, with proof; [J3](jtbd.md#related-jobs-on-the-path-to-the-main-job) understand a refusal; [E1](jtbd.md#emotional-jobs); [E3](jtbd.md#emotional-jobs) honest "submitted by you, not confirmed" | **P**, S1, S2 | **Middle of P1 / J2 and P3 / J3.** J2: from home or from `readings.html` → the proof → job closed. J3: from home → reason and fix → send again → job closed. **Action screen** (correct and send again, send the proof). | **Loading:** creating the PDF; sending again to supplier. **Empty:** – the screen always opens for one existing reading. **Error:** PDF not created → details on screen to copy; email not sent → download the PDF and send it yourself; not sent → saved, retry later; supplier gave no reason → honest notice and an offer to send the proof; second refusal → stop the loop, send the proof and contact the supplier. **Success:** `Accepted` after sending again; proof saved; proof sent to the supplier. |
| **Readings** | Reading history (all readings per meter, each with its status and proof) | `readings.html` | [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) "be able to prove what I sent and when … settle any dispute later" | **P**, S1 | **Second entry of P1 / J2** ("bill ignores my reading"): history → find the reading → `reading.html`. | **Loading:** readings. **Empty:** no readings yet, nothing to prove. **Error:** could not load (Retry); no record for that date → guidance to check the supplier channel. **Success:** – not an action screen; the user only finds a reading here. |
| **Money** | Forecast (year-end refund or back-payment, Abschlag paid so far, recommended Abschlag and the change, calculation breakdown) | `forecast.html` | [J4](jtbd.md#related-jobs-on-the-path-to-the-main-job) does the advance cover real use; [E2](jtbd.md#emotional-jobs) feel in control before the settlement | **P** | **Side step of P2 / J0:** after the result on home, only if the Abschlag is no longer enough ("Open the forecast?"); then back to the job. | **Loading / Empty / Error / Success:** – flows.md draws this screen as one node with no states inside it. Its states (`Not updated: reading under check`, Abschlag change sent) are in the table below; they are drawn in step 08. |
| **Money** | Bill (one monthly bill or yearly settlement: line items, total, due date, payment status, pay panel) | `bill.html` | [J5](jtbd.md#related-jobs-on-the-path-to-the-main-job) pay at once and on time; [J0](jtbd.md#main-job) know what I owe (monthly-bill model); [E4](jtbd.md#emotional-jobs) believe the bill date | S2; **P** (yearly settlement) | **Not in the main flow.** flows.md has no node for this screen (P6, after the core). | **Not filled in now** – no position in the main flow. Step 08. |
| **Contract** | Contract and meter (supplier and connection type, Kundennummer, Vertragskonto, Zählernummer, meter type and zones, tariff, billing model, Abschlag, delivery start, reading window; add a contract, record a meter change) | `contract.html` | [J1](jtbd.md#related-jobs-on-the-path-to-the-main-job) the meter type and zones define a correct reading; [J0](jtbd.md#main-job) billing model and tariff define what I owe; [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) identifiers for the confirmation | **P**, S1, S2 | **Branch of P2 / J0** (empty: no contract yet → add it → back to home) and **branch of P3 / J3** (date outside the contract; meter was replaced → then send again). **Action screen** (save a contract, record a meter change). | **Loading:** – flows.md draws no wait on save (`[?]`). **Empty:** no contract yet → add the first contract. **Error:** field missing or invalid; invalid date. **Success:** contract saved → back to home; meter change recorded → enter the reading for the new meter. |

### Hierarchy

```
home.html                 MAIN — reading panel lives here
├── reading.html          (from the last-reading status on home, or from the history)
├── readings.html
│   └── reading.html
├── forecast.html         Abschlag contract only
├── bill.html             monthly-bill contract, or yearly settlement
└── contract.html
```

### Screens by persona

- **Primary — The Confirmer (P):** `home.html` (main), `reading.html`, `readings.html`, `forecast.html`, `contract.html`; `bill.html` only for the yearly settlement.
- **Secondary — The Delegator (S1):** `home.html`, `reading.html` (the honest "submitted by you" status matters most), `readings.html` (proof), `contract.html`.
- **Secondary — The Pay-per-reading customer (S2):** `home.html`, `reading.html`, `bill.html` (pay after each reading), `contract.html`. No `forecast.html`: a monthly-bill contract has no Abschlag.

### States (not screens)

These are states of the screens above. Wireframes draw them inside the screen file; they do not get their own files.

Rule: "Success" applies only to action screens. `—` means a state category is not applicable (with reason).

| File | States |
|---|---|
| `home.html` | **Action screen (submit reading).** No contract yet (`empty`, leads to `contract.html`) · Reading due / panel open (base) · Plausibility warning `Needs your check` · Sending (`loading` action state) · Send failed / `Saved` not sent (`error`/retry) · Result after sending / accepted (`success`) · `Sent to supplier` (no answer yet) · `Confirmation ready` (not marked submitted) · Nothing due (all done) · Loading · Error. Success: yes (`home-success.html`, result after accepted/send action). |
| `reading.html` | **Detail/action screen (correct, resend, proof actions).** One state per Meter reading status (see Entities): `Saved`, `Sent to supplier`, `Accepted` (base), `Rejected — reason and fix`, `Rejected — no reason from supplier` (honest notice + proof/contact action), `Confirmation ready`, `Marked as submitted by you`; `Under check by supplier` `[?]`. Correcting (before acceptance). Proof/confirmation view (PDF/email). Proof/PDF error (show details to copy). Loading · Error. Success: — (no separate post-action confirmation page; corrected resend goes to Home sending/result, and resulting status is shown on this screen). |
| `readings.html` | **List screen (no submit/pay/save action).** List (base) · Empty (no readings) · Loading · Error. Success: — (not an action screen). |
| `forecast.html` | **Action screen (request Abschlag change).** `Refund expected` (base) · `Back-payment expected` · `Not updated: reading under check` · Abschlag change sent (`success`) · Loading · Error. Empty: — (forecast belongs to an existing Abschlag contract; no-contract case is handled on `home.html`/`contract.html`). |
| `bill.html` | **Action screen (pay bill).** `Due` (base) · `Covered by direct debit` · `Paid` · `Overdue` · Pay panel open (method choice; bank transfer with IBAN, Verwendungszweck, GiroCode) · Payment done (`success`) · Payment failed (`error` state) `[?]` · `Expected (not issued yet)` `[?]` · Loading · Error. Empty: — (bill belongs to an existing contract; no-contract case is handled on `home.html`/`contract.html`). |
| `contract.html` | **Action screen (add/edit/save contract, record meter change).** View (base) · Empty / add first contract (`empty`) · Edit · Record a meter change · Contract `Not started yet` / `Active` / `Ended` · Saved (`success`) · Field/validation error · Error. |

**Pre-product access (outside registry):** sign-in/authentication happens before `home.html`; it is not a product screen in this sitemap.

### Open questions

- **Language switch (H4, hypothesis):** a control in the page header, not a screen.
- **Several homes (H1, post-MVP):** no screen now. The `contract.html` data must allow more than one contract per user (brief §2).


## Navigation

**Draft, 11 Dec 2026.** Uses only the screens in the registry above. No new screens.

### Widths (brief §8)
- **Desktop first, from 1280 px.** Global navigation is a **sidebar** on the left.
- **Mobile, from 360 px.** Global navigation is a **tab bar** at the bottom.
- **Switch point:** sidebar from 1024 px, tab bar below 1024 px. The brief gives only the two design widths (1280, 360); 1024 px is our decision so that tablets in landscape keep the sidebar.
- The product sidebar is product UI. It is not the repository navigator (`_nav/`), which is a project tool.

### 1. Global navigation (3 items)

| Item | Leads to | Job it stands for | Why it is global |
|---|---|---|---|
| **Home** | `home.html` (main) | [J0](jtbd.md#main-job) hand over the reading and know at once what I owe | The monthly routine starts and ends here: the reading panel, the status of the last reading and what to pay are on this screen. |
| **Readings** | `readings.html` → `reading.html` | [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) be sure it was accepted, and be able to prove what I sent and when | Reviews show that people come back to check or prove a reading (research.md § Follow-up F2). That is a repeated task, so it needs a fixed place. |
| **Money** | `forecast.html` (Abschlag contract) or `bill.html` (monthly-bill contract) | [J4](jtbd.md#related-jobs-on-the-path-to-the-main-job) does the advance cover real use · [J5](jtbd.md#related-jobs-on-the-path-to-the-main-job) pay the bill | One item for "what about my money". The target follows the contract's billing model, so each persona sees one money screen, not two. |

**Not in global navigation:**
- `contract.html`: deep (see screen types). Setting up the contract and recording a meter change are rare. It sits in the account area at the bottom of the sidebar and behind the account button in the mobile header.
- No 4th or 5th item. More items would only fill the bar; no other job needs a fixed entry point.

### 2. Depth: clicks from the home screen to the main job

**Main job:** [J0](jtbd.md#main-job) "hand over the reading and know at once what I owe".
**Primary persona and context** ([personas.md](personas.md), The Confirmer): a returning user, submits a reading every month, single-rate meter (mock data, brief §8), Abschlag contract, the Abschlag is paid by direct debit. "Know what I owe" means: the reading status and its effect on the forecast.
**Rule:** the limit is 3 clicks. J0 is frequent (monthly) and short (one number), so the goal is **1 click**. Typing the number is not counted as a click.

| Scenario (The Confirmer) | Steps from `home.html` | Clicks |
|---|---|---|
| **Reading is due, connected supplier, value is plausible** (the usual case) | The reading field is already open on the home card during the due window → type the value → **Send**. The result appears in place: status (`Sent to supplier` → `Accepted`), consumption and the new forecast. | **1** |
| Reading before the due window opens | **Submit reading** (opens the panel) → type → **Send** | 2 |
| Plausibility warning (`Needs your check`) | … → **Send** → **Yes, this is correct** | 2 (3 outside the due window) |
| Non-connected supplier | **Send** → state `Confirmation ready` → **Send the email** (or download the PDF) → **Mark as submitted** | 3 |
| Later: "was it accepted?" ([J2](jtbd.md#related-jobs-on-the-path-to-the-main-job)) | The status is on the home card | 0 (1 to open `reading.html` for proof) |
| "Why this forecast?" ([J4](jtbd.md#related-jobs-on-the-path-to-the-main-job)) | **Money** (or the forecast figure on home) | 1 |

**Result: 1 click** from the home screen to the main job in the usual case. No scenario goes over the limit of 3.

**Trade-offs that this structure accepts:**
- **The reading field is open on home only during the due window.** This gives the 1-click path for the monthly routine. Outside the window the field is closed (2 clicks), so home stays calm (brief §6.4) and nobody submits by accident. Cost: an early reading needs one more click.
- **Non-connected supplier: 3 clicks.** The two extra clicks cannot be removed: Electro Depo cannot deliver the reading itself, and marking it as submitted automatically would be a false status (research.md § Patterns, Pattern E note: "submitted by you, not confirmed by the supplier").
- **Plausibility warning: +1 click.** This is on purpose: the warning stops a wrong value (J1, J3). It appears only when a check fails.
- **No separate reading screen.** A separate form would make J0 at least 2 clicks every month.

**Secondary personas, for comparison:**
- **The Delegator:** same path as The Confirmer (1 click; 3 with a non-connected supplier).
- **The Pay-per-reading customer (2-zone meter, monthly bill):** type 2 values → **Send** = 1 click; the bill appears on home. To pay: **Pay** → choose method → **Confirm** = 3 clicks (0 with direct debit).

### 3. Screen types

| File | Type | Where it appears |
|---|---|---|
| `home.html` | **global** (main) | Sidebar / tab bar "Home"; the first screen after sign-in |
| `readings.html` | **global** | Sidebar / tab bar "Readings" |
| `forecast.html` | **global** for an Abschlag contract | Sidebar / tab bar "Money"; also from the forecast figure on home |
| `bill.html` | **global** for a monthly-bill contract; **contextual** for the yearly settlement | "Money" (monthly bill); from "what to pay" on home or from a settlement notice (Abschlag contract) |
| `reading.html` | **contextual** | From the last-reading status on home, from a row in `readings.html`, or from the result after sending |
| `contract.html` | **deep** | Account area of the sidebar / account button in the mobile header; also from the empty state on home (no contract yet) |

### Toggle (switch between instances)

- **Candidate entity:** **Contract** (with its Meter). Other entities with many instances (Meter reading, Bill) are lists inside a screen, not a context to switch.
- **MVP: no toggle.** Each persona in the mock data has one contract and one meter (brief §8). A 2-zone meter is one meter with two zones, not two meters.
- **When it becomes needed:** when a user has more than one contract or meter. Examples: several homes (H1, post-MVP, brief §5.4), or a second meter for a heat pump (one Yello review mentions a heat-pump tariff, research.md § Follow-up F3). The brief already requires the data model to allow this (§2).
- **Where it will go:**
  - Desktop: at the top of the sidebar, above "Home".
  - Mobile: in the header of the home screen.
  - It sets the context for Home, Readings and Money together. It is hidden while the user has only one contract.

## Tracing

Tracking matrix. Rows = all jobs from `jtbd.md` (main, related, emotional, social), ordered by priority (MVP core first, then table stakes, then supporting emotional jobs, then deferred). Columns = all screens from the screen registry (before orphan resolution). `x` = the screen is actually involved in completing the job.

Priority basis (from `jtbd.md` conclusion): **J2 > J0 > J3** (MVP core gap), **J1/J4** (table stakes), **J5** (Pay-per-reading / due bill), emotional jobs served by these (E1→J2, E3→J2/J3 honesty, E2→J4, E4→J5).

| Priority | Job | `home.html` | `reading.html` | `readings.html` | `forecast.html` | `bill.html` | `bills.html` | `contract.html` | `login.html` |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | **J2** Be sure received/accepted + be able to prove what I sent and when (related, MVP core) | x | x | x |  |  |  | x |  |
| P1 | **E1** Feel sure that the reading is done (emotional, served by J2) | x | x | x |  |  |  |  |  |
| P1 | **E3** Trust the service that acts for me (emotional, served by J2/J3 honesty) | x | x |  |  |  |  |  |  |
| P2 | **J0** Hand over the reading and know at once what I owe (main) | x |  |  | x | x |  | x |  |
| P3 | **J3** Understand a refusal and what to do next (related, MVP core) | x | x |  |  |  |  | x |  |
| P4 | **J1** Record the correct value the first time (related, table stakes) | x |  |  |  |  |  | x |  |
| P5 | **J4** Know if the monthly advance covers real use (related, table stakes) | x |  |  | x |  |  |  |  |
| P5 | **E2** Feel in control of costs before the settlement (emotional, served by J4) | x |  |  | x |  |  |  |  |
| P6 | **J5** Pay the period's bill at once and on time (related) | x |  |  |  | x |  |  |  |
| P6 | **E4** Believe the promised bill date (emotional, served by J5) | x |  |  |  | x |  |  |  |
| Backlog | **H1** Manage a parent's or second home (social, hypothesis) |  |  |  |  |  |  |  |  |
| Backlog | **H2** Show the household that reading/payment is done (social, hypothesis) |  |  |  |  |  |  |  |  |

### Orphan screens (empty columns) — defects

| Screen | Why it exists now | Action | Result |
|---|---|---|---|
| `bills.html` (Bills and payments) | Listed in brief §5.2 as "Payment history and receipts", but no JTBD job asks for a list of past bills/payments (jtbd.md marks this a removal candidate). | **Delete the screen** from the MVP screen registry. | Removed from registry, hierarchy, navigation, states, and matrix. Revisit only if user research confirms a job for payment history/receipts. |
| `login.html` (Sign in) | Technical access before account use; no JTBD job. | **Delete the screen** from the product sitemap (treat as pre-product access outside sitemap). | Removed from registry, hierarchy, navigation, states, and matrix; auth remains an implementation concern, not a product screen. |

### Orphan jobs (empty rows) — defects

| Job | Gap | Action | Result |
|---|---|---|---|
| **H1** Manage a parent's or second home (social, hypothesis) | No screen supports multiple households/contracts. | **Defer to backlog** (post-MVP). | No MVP screen added. Keep data model ready for several contracts/homes per user (brief §2, contract entity note). Revisit when H1 is validated; add a contract-switcher/home context when evidence exists. |
| **H2** Show the household that reading/payment is done (social, hypothesis) | No dedicated sharing screen; proof exists only as the user's own status/confirmation. | **Defer to backlog**; **link to existing screen** for the MVP proof. | No new MVP screen added. MVP uses existing proof on `home.html` (status), `reading.html` (confirmation/status), and `readings.html` (history/proof) for J2; account sharing stays post-MVP (brief §5.4). Revisit when H2 has evidence. |

### Resolution (MVP matrix after actions)

Orphan screens are removed (deleted). Orphan jobs are deferred to backlog (not in MVP scope) and tracked as gaps; H2's nearest existing proof is already covered by J2 screens.

| Priority | Job | `home.html` | `reading.html` | `readings.html` | `forecast.html` | `bill.html` | `contract.html` |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | **J2** Be sure received/accepted + be able to prove what I sent and when (related, MVP core) | x | x | x |  |  | x |
| P1 | **E1** Feel sure that the reading is done (emotional, served by J2) | x | x | x |  |  |  |
| P1 | **E3** Trust the service that acts for me (emotional, served by J2/J3 honesty) | x | x |  |  |  |  |
| P2 | **J0** Hand over the reading and know at once what I owe (main) | x |  |  | x | x | x |
| P3 | **J3** Understand a refusal and what to do next (related, MVP core) | x | x |  |  |  | x |
| P4 | **J1** Record the correct value the first time (related, table stakes) | x |  |  |  |  | x |
| P5 | **J4** Know if the monthly advance covers real use (related, table stakes) | x |  |  | x |  |  |
| P5 | **E2** Feel in control of costs before the settlement (emotional, served by J4) | x |  |  | x |  |  |
| P6 | **J5** Pay the period's bill at once and on time (related) | x |  |  |  | x |  |
| P6 | **E4** Believe the promised bill date (emotional, served by J5) | x |  |  |  | x |  |

- **No empty rows and no empty columns** in the MVP matrix (after resolving defects).
- **MVP screens after resolution:** `home.html`, `reading.html`, `readings.html`, `forecast.html`, `bill.html`, `contract.html`.
- **Deferred jobs (backlog, outside MVP matrix):** H1, H2.
