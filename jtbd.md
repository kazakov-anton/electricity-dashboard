# Jobs to be done

**Date:** 10 Dec 2026.
**Input:** [`personas.md`](personas.md) and [`research/research.md`](research/research.md) (version on `main`, including the Ostrom section of 10 Dec 2026). Nothing new was searched.
**Format:** "When [situation], I want to [motivation], so that [outcome]."
**Updated:** 11 Dec 2026, after the follow-up research for question Q1 of [`research/notes/personas-review.md`](research/notes/personas-review.md) (research.md § Follow-up research after persona review). Each change is marked **Changed 11 Dec 2026**.

**How to read the sources**
- Each job names its persona (from the registry in `personas.md`) and the part of `research.md` it comes from (§ …), with the original link.
- **Evidence type:**
  - **Review** = users say it. This is the strongest evidence.
  - **Company view** = a competitor's page builds for it or promises it. This shows what companies expect, not what users said.
- Jobs with no source in `research.md` are only in **Hypotheses**, at the end.

---

## Main job

**J0. When my monthly meter reading is due, I want to hand over the reading and know at once what I owe, so that this month's electricity is settled and I can stop thinking about it.**

- **Persona:** Lena Fischer (34) — The Confirmer (primary). Also Mira Schumann (29) — The Pay-per-reading customer.
- **Derived from:**
  - All five competitors in research.md § Matrix are built around the same two steps: submit a reading (axis 2 "Key task"), then see a money result (axis 3 "Amount due", axis 4 "Completion"). This is **company view**.
  - The same sections show the steps do not connect clearly yet. "Amount due" is not confirmed on the first screen for Yello, Rabot or YASNO (access restricted). zähler. shows a forecast but no due date (§ Matrix, axis 3; [04-zaehler-example-overview.png](research/screens/04-zaehler-example-overview.png)).
  - § Market pattern 2: a reading leads to a verdict on the monthly advance ([Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/), [Rabot FAQ](https://www.rabot.energy/fragen-antworten/)).
  - YASNO: an on-time reading creates a bill at once, which the customer pays "в один клік" (in one click) (§ Matrix, axis 4; [YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu)).
  - The reviews in J2 show why "know at once" matters.
  - **Changed 11 Dec 2026 (review):** Confirmer customers speak about this job directly. Positive: "dass ich jeden Monat meinen Zählerstand in der App eingeben kann und sofort sehe, ob ich spare oder zu viel zahle" (Ostrom). Negative: "Keine Jahresrechnung obwohl der Zählerstand schon übermittelt worden ist." (Ostrom) (research.md § Follow-up research after persona review, F2, F3).

## Related jobs on the path to the main job

**J1. When I read the numbers on my meter, I want to record the correct value the first time, so that my bill is based on what I really used and I do not have to correct it later.**
- **Persona:** Lena Fischer (34) — The Confirmer; Thomas Berger (52) — The Delegator.
- **Derived from (company view):**
  - Yello, Rabot and Wechselpilot all give the same hints: only the digits before the comma, no leading zeros, higher than last time. Both values are needed on a two-rate meter (§ Matrix, axis 2; § Market pattern 1; [04-yello-contact-form-reading.png](research/screens/04-yello-contact-form-reading.png), [04-rabot-faq-zaehlerstand.png](research/screens/04-rabot-faq-zaehlerstand.png), [04-wechselpilot-faq-zaehlerstand.png](research/screens/04-wechselpilot-faq-zaehlerstand.png)).
  - zähler. warns about a value lower than the last one ([04-zaehler-plausibility-warning.png](research/screens/04-zaehler-plausibility-warning.png)).
  - Ostrom: wrong readings are corrected later through contact, with the wrong value, the correct value and the date (§ Ostrom, axis 4).

**J2. When I have handed over my reading, I want to be sure that my supplier received and accepted it, and to be able to prove what I sent and when, so that I can close the task without checking again and settle any dispute later.**
- **Changed 11 Dec 2026:** the proof part is new. Reviews show that the costliest failure is a customer who cannot prove a submission ("wollte daraufhin von mir ein Foto mit dem Zählerstand von 08.09.2026 haben????", Rabot; "Wenn du keinen zeitnahen Nachweis hast, stehst du doof da", Wechselpilot) (research.md § Follow-up research after persona review, F2).
- **Persona:** Lena Fischer (34) — The Confirmer; Thomas Berger (52) — The Delegator.
- **Derived from (review):**
  - Yello: "stundenlang 'Daten werden verarbeitet'" (data being processed for hours) ([reviews](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews)).
  - Rabot: readings stopped showing ([App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)).
  - Wechselpilot: readings were not passed on ([Trustpilot](https://at.trustpilot.com/review/www.wechselpilot.com?page=10)).
  - All three: § Matrix, axis 4; § Market pattern 3; § Conclusions G1.
- **Company view:**
  - Rabot made it clearer that the reading "is saved" (6.76.0).
  - YASNO confirms "ваші показання прийняті" (your readings are accepted) on the phone line.
  - Ostrom confirms readings sent without the app by email (§ Ostrom, axis 4).
  - **Changed 11 Dec 2026:** Yello has a check state ("muss geprüft werden" → "Nach 1-2 Tagen gilt der Verbrauch als bestätigt"); Ostrom refuses some readings with a reason; Wechselpilot says in 2026 replies that it relays readings (research.md § Follow-up research after persona review, F1).
- **Changed 11 Dec 2026 (review):** what customers do without confirmation: make screenshots, submit again ("schon mehr als 20 mal", Yello) and escalate to support (research.md § Follow-up research after persona review, F2).

**J3. When my reading is refused or looks wrong, I want to understand why and what to do next, so that I can still finish this month's task.**
- **Persona:** Lena Fischer (34) — The Confirmer; Thomas Berger (52) — The Delegator.
- **Derived from (company view):**
  - Wechselpilot can refuse an implausible value. Then the user must email a photo (§ Matrix, axis 2; [Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/)).
  - Yello marks the reading "unplausibel" and does not update costs until it is checked (§ Matrix, axis 4; [Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/)).
  - zähler. offers "Zählerwechsel eintragen" (record a meter change) when a value is lower than the last one (§ Matrix, axis 2).
  - Ostrom tells the user "no action needed" during a manual check (§ Ostrom, axis 4).
  - Related: § Conclusions G4.
- **Changed 11 Dec 2026 (review):** "Zählerstände melden wird als „unplausibel“ abgelehnt." (Rabot); "Die App verweigert ständig die Zählerstand Angabe. Und verlangt ein Foto als Beweis." (Yello); an Ostrom customer misread a refusal as a time-of-day rule (research.md § Follow-up research after persona review, F1).

**J4. When I pay the same advance every month, I want to know if it covers what I really use, so that the year-end settlement brings no surprise.**
- **Persona:** Lena Fischer (34) — The Confirmer.
- **Derived from (company view):**
  - "Passt dein Abschlag?" (does your advance fit?) plus a recommended amount (Yello, zähler., Rabot) (§ Market pattern 2).
  - The Yello listing promises a "Gutschrift oder Nachzahlung" (refund or back-payment) forecast (§ Matrix, axis 3; [Yello App Store](https://apps.apple.com/de/app/yello-app-dein-energie-check/id1019478181)).
  - zähler. asks "Reicht dein Abschlag?" (is your advance enough?) and shows "erwartet +82 € Nachzahlung" (expected back-payment) (§ Matrix, axis 1; [04-zaehler-first-screen.png](research/screens/04-zaehler-first-screen.png), [04-zaehler-example-overview.png](research/screens/04-zaehler-example-overview.png)).
  - Ostrom puts consumption next to the monthly advance (§ Ostrom, axis 3).
- **Changed 11 Dec 2026 (review):** "sofort sehe, ob ich spare oder zu viel zahle" (Ostrom, 5★); a Yello customer complains that the app warns of a four-digit back-payment that does not fit his heat-pump tariff ("Unschlüssige Prognose") (research.md § Follow-up research after persona review, F3).

**J5. When the bill for my period is ready, I want to pay it at once and on time, so that nothing about this month is left open.**
- **Persona:** Mira Schumann (29) — The Pay-per-reading customer.
- **Derived from:**
  - Company view: YASNO payment "в один клік" (in one click) right after an on-time reading. The YASNO reading window is the last 2 days of the month and the first 3 days of the next (§ Matrix, axis 2 and 4; [YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu), [04-yasno-indicators-form.png](research/screens/04-yasno-indicators-form.png)).
  - Company view: Rabot "direkt abrechnen" (bill now), with a monthly invoice by email (§ Matrix, axis 4; [Rabot FAQ](https://www.rabot.energy/fragen-antworten/)).
  - Review: YASNO users complained that charges came only after the 10th of the month (§ Matrix, axis 4; [informator.ua](https://kiev.informator.ua/uk/osobistiy-kabinet-ta-zastosunok-yasno-zlamalisya-kiyani-skarzhatsya-shcho-peredati-pokazniki-nemozhlivo)).
  - The evidence is mostly from Ukraine. See personas.md, The Pay-per-reading customer, Context.
  - **Changed 11 Dec 2026 (review, Germany):** "der Verbrauch monatlich abgerechnet, wenn der Zählerstand rechtzeitig übermittelt wird" (Rabot, 5★). A Rabot customer asked for a bill with his reading and still had none four weeks later ("Noch immer keine Jahresabrechnung") (research.md § Follow-up research after persona review, F2, F3).

---

## Emotional jobs

**E1. When I have handed over my reading, I want to feel sure that it is done, so that I stop worrying about it.**
- **Persona:** Lena Fischer (34) — The Confirmer.
- **Changed 11 Dec 2026:** customers who make a screenshot "dass es geklappt hat" (Yello) show this need (research.md § Follow-up research after persona review, F2).
- **Derived from (review):** Yello "stundenlang 'Daten werden verarbeitet'"; Rabot readings that disappeared, after which Rabot made the "saved" message clearer (§ Matrix, axis 4; § Market pattern 3; [Yello reviews](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews), [Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)).

**E2. When I think about the year-end settlement, I want to feel in control of my costs, so that a back-payment does not shock me.**
- **Persona:** Lena Fischer (34) — The Confirmer.
- **Derived from (company view):** marketing that appeals to this feeling: Yello "Top! Gutschrift erwartet!" (refund expected!), the Yello listing "Gutschrift oder Nachzahlung", and zähler. "Reicht dein Abschlag?" (§ Matrix, axis 1 and 3; [04-yello-app-page.png](research/screens/04-yello-app-page.png), [04-zaehler-first-screen.png](research/screens/04-zaehler-first-screen.png)). No review confirms this fear.

**E3. When someone else handles my supplier for me, I want to feel that they really act for me, so that I can trust them with the task.**
- **Persona:** Thomas Berger (52) — The Delegator.
- **Derived from:**
  - Company view: Wechselpilot shows supplier emails handled, spam blocked, money and time saved (§ Matrix, axis 1; [portal article](https://wechselpilot.com/magazin/wechselpilot-kundenportal), [04-wechselpilot-home.png](research/screens/04-wechselpilot-home.png)).
  - Review: readings not passed on, which breaks this trust ([Trustpilot](https://at.trustpilot.com/review/www.wechselpilot.com?page=10)).
  - **Changed 11 Dec 2026 (review):** "Jeglicher Kontakt zum eigentlichen Versorger wird abgefangen"; positive: "Nur den Zählerstand eingeben und nun läuft alles." (research.md § Follow-up research after persona review, F3).

**E4. When I am told when a bill will come, I want to be able to believe it, so that I can plan my money without doubt.**
- **Persona:** Mira Schumann (29) — The Pay-per-reading customer.
- **Derived from (review):** YASNO says the bill is immediate, but users reported charges only after the 10th (§ Matrix, axis 4; [informator.ua](https://kiev.informator.ua/uk/osobistiy-kabinet-ta-zastosunok-yasno-zlamalisya-kiyani-skarzhatsya-shcho-peredati-pokazniki-nemozhlivo)).

## Social jobs

`[?]`: `research.md` has no data about how other people affect this task (a partner, family, a landlord or parents). All social jobs are in **Hypotheses**.

---

## Hypotheses (no source in research.md, not in the main list)

**H1. (social) When I manage the electricity of my parents or a second home, I want to see each household's state as clearly as my own, so that nobody I care for gets an unexpected bill.**
- **Persona:** `[?]`. No persona has this behaviour yet.
- **Why it is a hypothesis:** Only the brief mentions this (CLAUDE.md §2: "Some manage accounts for their parents or a holiday home"). research.md has no evidence for it.

**H2. (social) When I share a household, I want to show the others that the reading and payment are done, so that nobody has to ask or check again.**
- **Persona:** `[?]`.
- **Why it is a hypothesis:** No source.

**H3. When the amount is higher than I expected, I want to understand why, so that I know whether I used more or the price changed.**
- **Persona:** Lena Fischer (34) — The Confirmer.
- **Why it is a hypothesis:** It is a goal in the brief (CLAUDE.md §1, "Why is the amount this high?"). research.md has no review or competitor evidence for this need.

**H4. When I deal with my electricity contract in Germany, I want to understand everything in a language I read well, so that I do not miss anything important.**
- **Persona:** `[?]`.
- **Why it is a hypothesis:** The evidence is weak and indirect. Rabot service in DE/EN, the Ostrom app in EN/DE and the Yello app in EN are all company view (§ Matrix, axis 5; § Ostrom, axis 5). research.md itself marks the user need as **data unverified** (§ Conclusions G5).

**H5. When my reading window is short, I want to know in good time that it is open, so that I do not miss it.**
- **Persona:** Mira Schumann (29) — The Pay-per-reading customer.
- **Why it is a hypothesis:** The YASNO window (last 2 + first 3 days) is a fact (§ Matrix, axis 2). There is no evidence that users miss it (people.md: "How often they miss the reading window: `[?]`").

---

## Wording check

All job statements describe the user's progress, not product features.
- **Checked for these feature words, and not found in any job statement:** app, portal, form, button, tile, status, notification, reminder, dashboard, toast, PDF, email, chart, forecast card, scan.
- **Words kept on purpose:** "reading", "advance", "bill" and "settlement". They name the user's real-world situation (the meter, the contract, the money), not something on a screen.
- **Where feature names are allowed:** Feature names and screenshots appear only in the "Derived from" lines, as evidence.

---

## JTBD matrix

**Importance scale (per persona)**
- **3**: Reviews from users of this persona's channel show harm when the job fails.
- **2**: Competitors that serve this persona's behaviour build for the job (company view). No review.
- **1**: A source shows that the job is only a small part of this persona's routine.
- **`[?]`**: No source for this persona. No averages and no guesses are used.

**Persona channels used as evidence** (from `personas.md`):
- **The Confirmer** = Yello, Rabot Energy (Abschlag), Ostrom, zähler. (**Changed 11 Dec 2026:** Ostrom added.)
- **The Delegator** = Wechselpilot.
- **The Pay-per-reading customer** = YASNO, Rabot "direkt abrechnen".

**Columns:**
- **FUNCTION** = the Electro Depo function from the brief (CLAUDE.md) that addresses the job.
- **COMPETITORS** = what research.md says about the competitors (Yello, Rabot, zähler., Wechselpilot, YASNO, Ostrom).

| Job | The Confirmer (primary) | The Delegator | The Pay-per-reading customer | FUNCTION (brief) | COMPETITORS |
|---|---|---|---|---|---|
| **J0** Hand over the reading and know at once what I owe | **3**: Ostrom "Keine Jahresrechnung obwohl der Zählerstand schon übermittelt"; "sofort sehe, ob ich spare" (Follow-up F2, F3). *Changed 11 Dec 2026: earlier score used J2's evidence.* | `[?]`: Wechselpilot shows no amount due (§ Matrix, axis 3); no source on whether he needs it | **3**: YASNO users complained that charges came after the 10th (§ Matrix, axis 4, [informator.ua](https://kiev.informator.ua/uk/osobistiy-kabinet-ta-zastosunok-yasno-zlamalisya-kiyani-skarzhatsya-shcho-peredati-pokazniki-nemozhlivo)) | "Submit reading" on home with due window; result right after submit: status, consumption, effect on amount due or forecast (§5.1); one answer on top: what, by when, status (§5.2) | **Partly.** Reading → forecast verdict (Yello, zähler., Rabot; § Market pattern 2). YASNO reading → bill → pay. "What to pay by when" on first screen is not confirmed for any German supplier (§ Matrix, axis 3; § Ostrom, axis 3). |
| **J1** Record the correct value the first time | **2**: Yello, Rabot hints; zähler. warnings (§ Matrix, axis 2; § Market pattern 1) | **2**: Wechselpilot input rules (no leading zeros or decimals, both values on dual tariff) (§ Matrix, axis 2) | **2**: YASNO asks for a whole number (§ Matrix, axis 2) | Reading form adapted to the meter (one input per zone, last reading shown); plausibility checks with "Yes, this is correct" (§4) | **Yes.** The same hints and warnings everywhere (§ Market pattern 1). |
| **J2** Be sure that the supplier received and accepted the reading, and be able to prove it | **3**: Yello and Rabot reviews (§ Matrix, axis 4; § Market pattern 3); no proof in disputes, resubmits (Follow-up F2) | **3**: Trustpilot: readings not passed on (§ Matrix, axis 4); "keinen zeitnahen Nachweis" (Follow-up F2) | **2**: YASNO says "accepted" only on its phone line (§ Matrix, axis 4) | Connected: `Sent → Accepted / Rejected`. Non-connected: confirmation PDF and email + "Mark as submitted". Reading history with status (§5.1) | **Partly** (*Changed 11 Dec 2026, was No*). Yello check state → "bestätigt" after 1–2 days; Ostrom email for the no-app form and in-app refusals with a reason; Wechselpilot says it relays (Follow-up F1). **No** lasting acceptance status or proof seen at any competitor (Follow-up F1, F2). |
| **J3** Understand a refusal and what to do next | **3** (*Changed 11 Dec 2026, was 2*): Rabot "unplausibel abgelehnt", Yello "verweigert … verlangt ein Foto", Ostrom refusal misunderstood (Follow-up F1) | **2**: Wechselpilot may refuse; the user must email a photo (§ Matrix, axis 2) | `[?]`: no source on YASNO refusals | "Rejected, here's why and how to fix it" (§5.1); correct before acceptance, retry (§6.6); optional meter photo as proof (§4) | **Partly.** Warnings exist, but recovery is inconsistent (§ Conclusions G4). Ostrom: "no action needed"; corrections through chat (§ Ostrom, axis 4). |
| **J4** Know if the monthly advance covers real use | **3** (*Changed 11 Dec 2026, was 2*): Yello "Unschlüssige Prognose" (wrong back-payment warning); Ostrom "sofort sehe, ob ich spare" (Follow-up F3) | `[?]`: Wechselpilot shows no Abschlag or forecast (§ Matrix, axis 3); no source on his need | **1**: YASNO bills each reading, with no advance (§ Matrix, axis 4); Ostrom SimplyDynamic has no deposit (§ Ostrom, axis 3) | Live year-end forecast (refund or back-payment) + suggestion to adjust the Abschlag (§3, §5.2) | **Yes.** Forecast-and-adjust is the market standard (§ Market pattern 2; § Ostrom, axis 3). |
| **J5** Pay the period's bill at once and on time | **1**: The Abschlag is debited automatically in the first week (§ Matrix, axis 3, [Rabot FAQ](https://www.rabot.energy/fragen-antworten/)) | `[?]`: pays a service fee (§ Matrix, axis 4); no source on how | **3**: YASNO "в один клік" (in one click) + the late-charge complaint (§ Matrix, axis 4); Germany: Rabot bill not issued after a reading (Follow-up F2) | Amount due with status (paid / due / overdue / direct debit); payment methods; payment history and receipts (§5.2) | **Partly.** YASNO: yes. Rabot: invoice by email. German "pay by when" on home is not confirmed (§ Matrix, axis 3 and 4). |
| **E1** Feel sure that the reading is done | **3**: Yello and Rabot reviews; Rabot changed its "saved" message (§ Matrix, axis 4) | `[?]`: his trust is covered by E3 | `[?]` | Same as J2: persistent, named status (§5.1, §6.2) | **Partly** (*Changed 11 Dec 2026, was No*): check or refusal states exist (Yello, Ostrom), but no lasting status (Follow-up F1). |
| **E2** Feel in control of costs before the settlement | **2**: Yello "Top! Gutschrift erwartet!", zähler. "Reicht dein Abschlag?" (§ Matrix, axis 1 and 3) | `[?]` | **1**: no yearly settlement when each reading is billed (§ Matrix, axis 4) | Forecast + "explain every number" (§5.2, §6.3) | **Yes**, as a forecast (Yello, zähler., Rabot; § Market pattern 2). |
| **E3** Trust the service that acts for me | `[?]` | **3**: Trustpilot: readings not passed on; the FAQ contradicts itself (§ Matrix, axis 4); contact with the supplier "wird abgefangen" (Follow-up F3) | `[?]` | Honest wording for non-connected suppliers: "submitted by you, not confirmed by the supplier" (§5.1; § Patterns, Pattern E note) | **Partly.** Wechselpilot shows emails handled and savings, but forwarding is unclear (§ Matrix, axis 1 and 4). |
| **E4** Believe the promised bill date | `[?]` | `[?]` | **3**: YASNO timing contradiction (§ Matrix, axis 4) | Due date + status; "will be debited on …" for SEPA (§5.2) | **No** at YASNO (a contradiction). `[?]` for the others. |
| *H1 (hyp.)* Manage a parent's or second home | `[?]` | `[?]` | `[?]` | Several homes per user, account sharing (post-MVP, §5.4) | Partly: YASNO support mentions "add home" (§ Matrix, axis 1). |
| *H2 (hyp.)* Show the household that it is done | `[?]` | `[?]` | `[?]` | Account sharing (post-MVP, §5.4) | `[?]` |
| *H3 (hyp.)* Understand why the amount is higher | `[?]` | `[?]` | `[?]` | "Why is it higher?" explanation; consumption by month and year; comparison with last year (§5.3) | `[?]`: no evidence in research.md |
| *H4 (hyp.)* Use a language I read well | `[?]` | `[?]` | `[?]` | EN default, DE second (§8) | Partly: Yello app EN, Rabot service DE/EN, Ostrom EN/DE (§ Matrix, axis 5; § Ostrom, axis 5) |
| *H5 (hyp.)* Know in time that the reading window is open | `[?]` | `[?]` | `[?]` | Due window on home: "Due 20–25 Dec" (§5.1) | YASNO publishes a fixed window (§ Matrix, axis 2); no reminder documented. |

## Conclusion

### 3 jobs for the MVP core
The rule: importance **3** for The Confirmer, and competitors do **not** address the job.

**Changed 11 Dec 2026.** The follow-up research (research.md § Follow-up research after persona review) changed the result:
- J2 and E1 are now **Partly** addressed: Yello and Ostrom show a check or refusal state (F1). So **no Confirmer job now fully meets the "not addressed" rule.**
- What no competitor covers is narrower: a **lasting acceptance status plus proof** of what was sent and when (F1, F2). J2 now includes this proof part.
- E1 is removed from the core list: it uses the same evidence and the same function as J2, so it is not an independent job (see personas-review.md, T24). It is served through J2.
- J3 rose to Confirmer 3 (reviews of refused readings).

The core is now the 3 Confirmer jobs with importance 3 where the **unaddressed part** is largest:

1. **J2: Be sure that the supplier received and accepted the reading, and be able to prove it.** Confirmer 3, Delegator 3 (reviews). Competitors: **Partly**: a check state exists, but no lasting status and no proof (F1, F2). This is still the clearest gap. It also serves E1.
2. **J0: Hand over the reading and know at once what I owe.** Confirmer 3 (own reviews now, F2, F3). Competitors: **Partly**: the forecast exists, but no German competitor is confirmed to show "what to pay, by when, and status" right after the reading (§ Matrix, axis 3).
3. **J3: Understand a refusal and what to do next.** Confirmer 3 (reviews, F1). Competitors: **Partly**: refusals exist (Rabot "unplausibel", Ostrom "nicht anerkannt"), but the reason or the next step is missing or misunderstood. An "accepted" status needs an honest "rejected, fix it" partner.

**Not in the core, but needed:**
- **J1** (Confirmer 2, competitors **Yes**) and **J4** (Confirmer 3 since 11 Dec 2026, competitors **Yes**) are table stakes. The market already does them, so they are not differentiators. J4 reviews show that a wrong forecast hurts, so the forecast must be explainable (brief §6.3).

### Candidate functions for removal
These brief functions address **no job in the main list** (J0–J5, E1–E4). They address only hypotheses or nothing. **"Candidate" means: remove or postpone until a source supports them.** It is not a final decision. Some of them are explicit requirements in the brief, so the PM must decide.

| Function (brief) | Why it is a candidate | Note |
|---|---|---|
| Gentle, optional tips (§5.3) | No job, not even a hypothesis. | |
| Consumption by month and year, comparison with last year, cost per month (§5.3) | Only H3 (hypothesis). | |
| "Why is it higher?" explanation (§5.3) | Only H3 (hypothesis). No review or competitor evidence in research.md. | **Conflict:** the brief sets it as a goal (§1) and a success criterion (§9). Validate H3 before you remove it. |
| The full range of payment methods: card, PayPal, Apple Pay / Google Pay, open banking (§5.2) | J5 needs one fast way to pay. No source shows a need for many methods. The Confirmer pays by direct debit. | Candidate for **reduction**, not full removal. |
| Payment history and receipts (§5.2) | No job asks for proof of payment. J2 asks for proof of the **reading**, not of the payment. | Weak candidate. Check with users. |
| Scheduled power outages (post-MVP, §5.4) | No job. | Already post-MVP. |
| Native mobile apps (post-MVP, §5.4) | No job. Device use is `[?]` (people.md). | Already post-MVP. |
| Several homes, account sharing (post-MVP, §5.4) | Only H1 and H2 (hypotheses). | Keep the data model ready (brief §2). Do not build it yet. |
