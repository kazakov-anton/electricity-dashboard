# User flows

Interactive diagrams: [`ia.html#flows`](ia.html#flows) (covers all three flows; happy path in green, click a step to focus incoming/outgoing connections). Those diagrams are a **simplified overview** of 6–9 steps each, hand-built SVG on the diagram-design dark skin (tokens matched to the dark IA page), limited to one screen so the main answer is visible at a glance. The Mermaid blocks below stay the **detailed source**: they keep every branch and every loading, empty and error state, so update both when a flow changes.

**Date:** 13 Dec 2026.
**Input:** [`jtbd.md`](jtbd.md) (jobs), [`personas.md`](personas.md) (primary persona and context), [`sitemap.md`](sitemap.md) (screen names, files, states, navigation).
**Rule:** every screen node uses a screen name and file from the [screen registry](sitemap.md#screen-registry). No new screens were needed for these flows.

**Priority order (from `jtbd.md` / tracing matrix):** P1 J2/E1/E3 (proof + trust), P2 J0 (main routine), P3 J3 (rejection recovery), P4 J1, P5 J4/E2, P6 J5/E4. Flows below cover the MVP core first.

**How to read the diagrams**

| Shape | Meaning |
|---|---|
| `[Screen — file.html]` rectangle | A screen from sitemap.md |
| `(Step)` rounded box | An action or a system step on the current screen |
| `{Question?}` diamond | A decision point, with `yes` / `no` (or named) branches |
| `([End])` stadium | The end of the flow: job closed |

Colours mark the state of a node: **loading** (blue), **empty** (grey), **error** (red), **success** (green). The **happy path** (main success scenario) is drawn in green in the interactive version; dotted arrows are fallback/retry edges.

**Context of the primary persona** ([personas.md](personas.md), The Confirmer): a returning, signed-in user who submits a reading every month, single-rate meter, Abschlag contract paid by direct debit (mock data, brief §8). The supplier can be connected or non-connected (brief §5.1). Sign-in is pre-product access (outside sitemap).

---

## P2 / J0 — Hand over the reading and know at once what I owe

[J0 in jtbd.md](jtbd.md#main-job) · Persona: The Confirmer (primary) · From the home screen to the moment the job is closed.

```mermaid
flowchart TD
    S([Monthly reading is due, signed in]) --> H["Home — main — home.html"]
    H --> H0("Loading account data"):::loading
    H0 --> H1{"Data loaded?"}
    H1 -->|no| H2("Error: could not load. Retry"):::error
    H2 -.-> H0
    H1 -->|yes| C{"Contract set up?"}
    C -->|no| C1("Empty: no contract yet"):::empty
    C1 --> CT["Contract and meter — contract.html"]
    CT --> CT1("Add supplier, identifiers, meter, tariff")
    CT1 --> CT2{"Contract saved?"}
    CT2 -->|no| CT3("Error: field missing or invalid"):::error
    CT3 -.-> CT1
    CT2 -->|yes| H
    C -->|yes| W{"Due window open?"}
    W -->|yes| F("Reading field is open on the home card")
    W -->|no| W1("Click: Submit reading")
    W1 --> F
    F --> T("Type the value")
    T --> P{"Plausible value?"}
    P -->|no| P1("Warning: Needs your check")
    P1 --> P2{"Is the value correct?"}
    P2 -->|no, fix it| T
    P2 -->|yes| SND
    P -->|yes| SND("Click: Send")
    SND --> K{"Supplier connected?"}

    K -->|yes| K1("Loading: sending to supplier"):::loading
    K1 --> K2{"Supplier service reachable?"}
    K2 -->|no| K3("Error: not sent. Reading is Saved, retry later"):::error
    K3 --> K4{"Try again now?"}
    K4 -.->|yes| K1
    K4 -.->|no, later| SAVED("Saved on home. Retry when ready")
    SAVED --> H
    K2 -->|yes| K5("Status: Sent to supplier")

    K -->|no| N1("Status: Confirmation ready")
    N1 --> N2("Send the pre-filled email or download the PDF")
    N2 --> N3{"Email or PDF created?"}
    N3 -->|no| N4("Error: copy the identifiers by hand"):::error
    N4 --> N5
    N3 -->|yes| N5{"User marks as submitted?"}
    N5 -->|no, later| READY("Stays Confirmation ready on home")
    READY --> H
    N5 -->|yes| N6("Status: Marked as submitted by you, not confirmed by the supplier")

    K5 --> R0
    N6 --> R0("Loading: calculating consumption and forecast"):::loading
    R0 --> R1{"Forecast calculated?"}
    R1 -->|no| R2("Forecast not updated: reading under check"):::error
    R2 --> R3
    R1 -->|yes| R3("Result on home: status, consumption, next Abschlag, year-end forecast")
    R3 --> R4{"Abschlag still enough?"}
    R4 -->|no| R5("Suggestion: adjust the Abschlag")
    R5 --> R6{"Open the forecast?"}
    R6 -->|yes| FC["Forecast — forecast.html"]
    FC --> R7
    R6 -->|no| R7
    R4 -->|yes| R7{"Supplier answer?"}
    R7 -->|Accepted| OK(["Job closed: Accepted, amount known"]):::success
    R7 -->|Rejected| J3(["Continue in flow J3"])
    R7 -->|no answer yet| WT("Status stays Sent, with expected time")
    R7 -->|non-connected| OK2(["Job closed: submitted by you, amount known"]):::success
    WT --> WT1{"Answer within expected time?"}
    WT1 -.->|yes| R7
    WT1 -->|no| J2(["Continue in flow J2"])

    classDef loading fill:#1b2233,stroke:#34466a,color:#a9c4f0
    classDef empty fill:#262a25,stroke:#4a4f48,color:#c9cdc6
    classDef error fill:#2a1d1b,stroke:#6a3a32,color:#f0b4a6
    classDef success fill:#1a2a1f,stroke:#36503d,color:#b9dbbf
    classDef happy fill:#1a2a1f,stroke:#4caf7a,color:#d6f0de,stroke-width:2px
    class H,H0,H1,C,W,F,T,P,SND,K,K1,K2,K5,R0,R1,R3,R4,R7,OK happy
    linkStyle 1,2,5,13,14,17,18,23,24,25,26,32,42,44,47,48,54,55 stroke:#4caf7a,stroke-width:2.5px
```

**Branches and states**
- **Precondition:** user is signed in (sign-in is pre-product access, outside sitemap).
- **Loading (home):** the home screen loads the account data. If this fails, an error with **Retry** appears on home.
- **Empty (no contract yet):** home shows the empty state and leads to **Contract and meter** (`contract.html`). The user adds the supplier, identifiers, meter and tariff. A missing or invalid field shows an error on that screen. After saving, the user goes back to home.
- **Due window:** while the window is open, the reading field is already open on the home card (1 click: **Send**). Before the window opens, the user first clicks **Submit reading** (2 clicks).
- **Wrong input:** an implausible value (lower than last time, a big jump, wrong number of digits) shows the warning `Needs your check`. The user corrects the value or confirms "Yes, this is correct".
- **Connected supplier:** loading while sending. If the supplier service does not answer, the reading stays `Saved` and an error says "not sent, retry later". The user can retry now or return to home and retry later (no dead end).
- **Non-connected supplier:** the status is `Confirmation ready`. The user sends the pre-filled email or downloads the PDF. If the file cannot be created, the user copies the identifiers by hand. If the user does not mark it now, it stays `Confirmation ready` on home and can be completed later (no dead end).
- **Loading (result):** consumption and forecast are calculated. If the reading is under check, the result says `Forecast not updated: reading under check`.
- **Result:** home shows the status, consumption, next Abschlag and the year-end forecast. If the Abschlag is no longer enough, a suggestion to adjust it appears; the user can open **Forecast** (`forecast.html`).
- **Success:** `Accepted` (connected) or `Marked as submitted by you` (non-connected), and the amount is known. The job is closed.
- **Not closed yet:** `Rejected` continues in flow J3. No answer within the expected time continues in flow J2.

---

## Why these related jobs

| Job | Why it is in this file |
|---|---|
| [J2](jtbd.md#related-jobs-on-the-path-to-the-main-job) — be sure the reading was accepted, and be able to prove it | **Highest risk.** It is MVP core #1 and the most reported failure in reviews: "processing" for hours, readings that disappear, and customers who cannot prove a submission in a dispute (research.md § Follow-up F1, F2). Confirmer 3, Delegator 3. |
| [J3](jtbd.md#related-jobs-on-the-path-to-the-main-job) — understand a refusal and what to do next | **High risk and core.** MVP core #3. Reviews show refusals with no reason or a reason the user misreads (Rabot "unplausibel", Ostrom "nicht anerkannt") (F1). A refusal without a fix is the main blocked branch of J0, so J3 gives the reason and next action. |

**Not chosen:** J1 (a correct value) is covered inside J0 by the plausibility branch. J4 (does the advance cover) is table stakes, and its path is one click to `forecast.html`. J5 (pay) matters for the secondary persona, and The Confirmer pays by direct debit (0 clicks).

---

## P1 / J2 — Be sure the supplier received and accepted the reading, and be able to prove it

[J2 in jtbd.md](jtbd.md#related-jobs-on-the-path-to-the-main-job) · Persona: The Confirmer (primary); also The Delegator. Two entry points: checking the status after sending, and proving a reading later when a bill ignores it.

```mermaid
flowchart TD
    S([Need to know or prove a reading]) --> E{"Why now?"}
    E -->|check the status| H["Home — main — home.html"]
    E -->|bill ignores my reading| RH["Reading history — readings.html"]

    H --> H1{"Last reading status?"}
    H1 -->|Accepted| RD
    H1 -->|Marked as submitted by you| RD
    H1 -->|Rejected| J3(["Continue in flow J3"])
    H1 -->|Sent to supplier| W{"Past the expected time?"}
    W -->|no| W1("Status: Sent, answer expected by date")
    W1 --> X1(["Closed for now: user knows when to look again"]):::success
    W -->|yes| W2("Notice: no answer yet, what you can do")
    W2 --> RD

    RH --> RH0("Loading readings"):::loading
    RH0 --> RH1{"Readings loaded?"}
    RH1 -->|no| RH2("Error: could not load. Retry"):::error
    RH2 -.-> RH0
    RH1 -->|yes| RH3{"Any readings for this meter?"}
    RH3 -->|no| RH4(["Empty: no readings yet. Nothing to prove"]):::empty
    RH3 -->|yes| RH5{"Reading for that date found?"}
    RH5 -->|no| NF("No record in Electro Depo: show guidance to check supplier channel"):::error
    NF --> RH
    RH5 -->|yes| RD["Reading — reading.html"]

    RD --> P1("Open the submission confirmation")
    P1 --> P2("Loading: creating the PDF"):::loading
    P2 --> P3{"PDF created?"}
    P3 -->|no| P4("Error: show the details on screen to copy"):::error
    P4 --> P5
    P3 -->|yes| P5("Proof: values, reading date, time sent, meter and contract numbers, status")
    P5 --> D{"Status is Accepted?"}
    D -->|yes| OK(["Job closed: accepted, proof saved"]):::success
    D -->|no| D1{"Send proof to the supplier?"}
    D1 -->|yes| D2("Pre-filled email with the proof")
    D2 --> D3{"Email sent?"}
    D3 -->|no| D4("Error: download the PDF and send it yourself"):::error
    D4 --> OK2
    D3 -->|yes| OK2(["Job closed: proof sent, wait for the supplier"]):::success
    D1 -->|no| KEEP("Keep proof saved in Electro Depo; return to Reading")
    KEEP --> RD

    classDef loading fill:#1b2233,stroke:#34466a,color:#a9c4f0
    classDef empty fill:#262a25,stroke:#4a4f48,color:#c9cdc6
    classDef error fill:#2a1d1b,stroke:#6a3a32,color:#f0b4a6
    classDef success fill:#1a2a1f,stroke:#36503d,color:#b9dbbf
    classDef happy fill:#1a2a1f,stroke:#4caf7a,color:#d6f0de,stroke-width:2px
    class H,H1,RD,P1,P2,P3,P5,D,OK happy
    linkStyle 3,4,22,23,24,27,28,29 stroke:#4caf7a,stroke-width:2.5px
```

**Branches and states**
- **Check the status (from home):** the home card shows the status of the last reading.
  - `Accepted` or `Marked as submitted by you`: the user opens **Reading** (`reading.html`) for the proof.
  - `Rejected`: continues in flow J3.
  - `Sent to supplier`, still inside the expected time: home shows when an answer is expected. The user can stop checking until then (success for now).
  - `Sent to supplier`, past the expected time: home shows a calm notice with what the user can do, and leads to **Reading**.
- **Prove a reading later (from the history):** the user opens **Reading history** (`readings.html`).
  - **Loading**, then **error with Retry** if the list does not load.
  - **Empty:** no readings yet, so there is nothing to prove.
  - **No record found:** the reading is not in Electro Depo (for example, sent through another channel). Show guidance and let the user go back to history/home.
- **Proof on Reading:** the submission confirmation is created as a PDF (loading). If the PDF fails, the details are shown on screen to copy. The proof contains the values, the reading date, the time sent, the meter and contract numbers, and the status.
- **Success:** the reading is `Accepted` and the proof is saved; or the proof is sent to the supplier by the pre-filled email (if the email fails, the user downloads the PDF and sends it).
- **No supplier confirmation:** the proof stays saved in Electro Depo; the user can come back later from Reading to send it.

---

## P3 / J3 — Understand a refusal and what to do next

[J3 in jtbd.md](jtbd.md#related-jobs-on-the-path-to-the-main-job) · Persona: The Confirmer (primary); also The Delegator. Starts when a reading is `Rejected` (from flow J0 or J2).

```mermaid
flowchart TD
    S([Reading is Rejected]) --> H["Home — main — home.html"]
    H --> H1("Home card: Rejected, with a short reason")
    H1 --> RD["Reading — reading.html"]
    RD --> R0{"Did the supplier give a reason?"}
    R0 -->|no| N1("Notice: the supplier gave no reason")
    N1 --> N2("Offer: send the proof and contact the supplier")
    N2 --> N3("Keep status visible; user can return when supplier responds")
    N3 --> H
    R0 -->|yes| R1{"Which reason?"}

    R1 -->|implausible value| V1("Show the value, the last reading and the check that failed")
    V1 --> V2{"Was the value wrong?"}
    V2 -->|yes| V3("Correct the value")
    V2 -->|no| V4("Confirm the value, optional meter photo")
    V3 --> SND
    V4 --> SND

    R1 -->|date outside the contract| D1["Contract and meter — contract.html"]
    D1 --> D2("Check the delivery start and end dates")
    D2 --> D3{"Dates correct?"}
    D3 -->|no| D4("Fix the contract dates")
    D4 --> D5{"Saved?"}
    D5 -->|no| D6("Error: invalid date"):::error
    D6 --> D4
    D5 -->|yes| D7
    D3 -->|yes| D7("Change the reading date")
    D7 --> SND

    R1 -->|meter was replaced| M1["Contract and meter — contract.html"]
    M1 --> M2("Record the meter change: new Zählernummer, start reading")
    M2 --> M3("Enter the reading for the new meter")
    M3 --> SND

    SND("Send again") --> L("Loading: sending to supplier"):::loading
    L --> L1{"Supplier service reachable?"}
    L1 -->|no| L2("Error: not sent, saved, retry later"):::error
    L2 -.-> SND
    L1 -->|yes| A{"Supplier answer?"}
    A -->|Accepted| OK(["Job closed: Accepted"]):::success
    A -->|Rejected again| A1{"Second refusal?"}
    A1 -->|no| RD
    A1 -->|yes| A2("Stop the loop: send the proof and contact the supplier")
    A2 --> A3("Status stays Rejected with proof/sent record")
    A3 --> RD

    classDef loading fill:#1b2233,stroke:#34466a,color:#a9c4f0
    classDef error fill:#2a1d1b,stroke:#6a3a32,color:#f0b4a6
    classDef success fill:#1a2a1f,stroke:#36503d,color:#b9dbbf
    classDef happy fill:#1a2a1f,stroke:#4caf7a,color:#d6f0de,stroke-width:2px
    class S,H,H1,RD,R0,R1,V1,V2,V3,SND,L,L1,A,OK happy
    linkStyle 0,1,2,3,8,9,10,11,13,29,30,33,34 stroke:#4caf7a,stroke-width:2.5px
```

**Branches and states**
- **Entry:** the home card shows `Rejected` with a short reason. The user opens **Reading** (`reading.html`), which shows the full reason and the fix.
- **No reason from the supplier:** the screen says so honestly and offers to send the proof and contact the supplier. The status remains visible on home/reading so the user can return when the supplier responds (no dead end).
- **Implausible value:** the screen shows the value, the last reading and the check that failed. The user corrects the value, or confirms it (optionally with a meter photo), and sends again.
- **Date outside the contract** (the Ostrom case in research.md § Follow-up F1): the user opens **Contract and meter** (`contract.html`), checks the delivery dates, fixes them if needed (an invalid date shows an error), or changes the reading date, then sends again.
- **Meter was replaced:** the user records the meter change on **Contract and meter** (new Zählernummer and start reading), enters the reading for the new meter and sends again.
- **Send again:** loading while sending. If the supplier service does not answer, the reading is saved and an error says "retry later".
- **Success:** the supplier answers `Accepted`. The job is closed.
- **Second refusal:** the app stops the loop, keeps proof/status visible, and offers to send proof and contact the supplier. Resolution may happen outside the app, but the user can return to Reading/Home with context preserved.

---

## P5 / J4 — Know if the monthly advance covers real use

[J4 in jtbd.md](jtbd.md#related-jobs-on-the-path-to-the-main-job) · Persona: The Confirmer (primary, Abschlag contract). From home or Money to a clear forecast and an optional Abschlag adjustment.

**Where the user arrives from:** `home.html` (forecast figure / "See forecast details"), or global nav **Money** (`forecast.html` for an Abschlag contract).

```mermaid
flowchart TD
    S([User wants to know if the Abschlag is enough]) --> H["Home — main — home.html"]
    H --> F0["Forecast — forecast.html"]
    M[Money nav] --> F0
    F0 --> L("Loading forecast"):::loading
    L --> L1{"Forecast loaded?"}
    L1 -->|no| E("Error: could not load forecast. Retry"):::error
    E --> L
    L1 -->|yes| ST{"Result?"}
    ST -->|Refund expected| R1("Refund expected: amount, breakdown, reason")
    ST -->|Back-payment expected| R2("Back-payment expected: amount, breakdown, reason")
    ST -->|Reading under check| R3("Forecast not updated: reading under check"):::error
    R3 --> RD["Reading — reading.html"]
    RD --> F0
    R1 --> A{"Adjust Abschlag?"}
    R2 --> A
    A -->|no| END(["Job closed: user knows the forecast"]):::success
    A -->|yes| SND("Send change request")
    SND --> S1{"Request saved?"}
    S1 -->|no| E2("Error: could not send request. Retry"):::error
    E2 --> SND
    S1 -->|yes| OK(["Abschlag change sent (success)"]):::success
    OK --> H

    classDef loading fill:#1b2233,stroke:#34466a,color:#a9c4f0
    classDef error fill:#2a1d1b,stroke:#6a3a32,color:#f0b4a6
    classDef success fill:#1a2a1f,stroke:#36503d,color:#b9dbbf
```

**Where they go next:** back to `home.html`, or to `reading.html` if the forecast is not updated because a reading is under check.

---

## P6 / J5 — Pay the period's bill at once and on time

[J5 in jtbd.md](jtbd.md#related-jobs-on-the-path-to-the-main-job) · Persona: The Pay-per-reading customer (monthly-bill contract); also The Confirmer for a yearly settlement. From home/Money to a paid bill.

**Where the user arrives from:** `home.html` ("what to pay" / bill link), or global nav **Money** (`bill.html` for a monthly-bill contract or yearly settlement).

```mermaid
flowchart TD
    S([Bill is due or user wants to pay]) --> H["Home — main — home.html"]
    M[Money nav] --> B["Bill — bill.html"]
    H --> B
    B --> L("Loading bill"):::loading
    L --> L1{"Bill loaded?"}
    L1 -->|no| E("Error: could not load bill. Retry"):::error
    E --> L
    L1 -->|yes| ST{"Bill status?"}
    ST -->|Expected, not issued yet| EX("Expected: bill not issued yet"):::empty
    EX --> RD["Reading — reading.html"]
    RD --> B
    ST -->|Covered by direct debit| DD("Covered by direct debit: no action needed")
    DD --> OK0(["Job closed: will be debited"]):::success
    ST -->|Paid| PD("Paid: receipt/status shown")
    PD --> OKP(["Job closed: already paid"]):::success
    ST -->|Due / Overdue| PAY("Open pay panel")
    PAY --> MTH{"Payment method?"}
    MTH -->|Bank transfer / SEPA / card / wallet| CONF("Confirm payment")
    CONF --> RES{"Payment completed?"}
    RES -->|no| FAIL("Payment failed: retry or choose another method"):::error
    FAIL --> PAY
    RES -->|yes| DONE("Payment done (success)"):::success
    DONE --> H
    DONE --> B2["Bill — bill.html (paid)"]

    classDef loading fill:#1b2233,stroke:#34466a,color:#a9c4f0
    classDef empty fill:#262a25,stroke:#4a4f48,color:#c9cdc6
    classDef error fill:#2a1d1b,stroke:#6a3a32,color:#f0b4a6
    classDef success fill:#1a2a1f,stroke:#36503d,color:#b9dbbf
```

**Where they go next:** back to `home.html`, or stay on `bill.html` (paid/covered). If the bill is only expected, the user can go to `reading.html` to check the reading that the bill depends on.

---

## Screens used

| Screen (sitemap.md) | File | Flows |
|---|---|---|
| Home — main | `home.html` | J0, J2, J3, J4, J5 |
| Reading | `reading.html` | J2, J3, J4, J5 |
| Reading history | `readings.html` | J2 |
| Forecast | `forecast.html` | J0, J4 |
| Bill | `bill.html` | J5 |
| Contract and meter | `contract.html` | J0, J3 |

No new screen was added to sitemap.md. Sign-in is pre-product access (outside sitemap).
