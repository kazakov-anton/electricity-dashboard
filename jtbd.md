# Jobs to be done

**Date:** 10 Dec 2026.
**Input:** [`personas.md`](personas.md) and [`research/research.md`](research/research.md) (version on `main`, including the Ostrom section of 10 Dec 2026). Nothing new was searched.
**Format:** "When [situation], I want to [motivation], so that [outcome]."

**How to read the sources**
- Each job names its persona (from the registry in `personas.md`) and the part of `research.md` it comes from (§ …), with the original link.
- **Evidence type:**
  - **Review** = users say it. This is the strongest evidence.
  - **Company view** = a competitor's page builds for it or promises it. This shows what companies expect, not what users said.
- Jobs with no source in `research.md` are only in **Hypotheses**, at the end.

---

## Main job

**J0. When my monthly meter reading is due, I want to hand over the reading and know at once what I owe, so that this month's electricity is settled and I can stop thinking about it.**

- **Persona:** The Confirmer (primary). Also The Pay-per-reading customer.
- **Derived from:**
  - All five competitors in research.md § Matrix are built around the same two steps: submit a reading (axis 2 "Key task"), then see a money result (axis 3 "Amount due", axis 4 "Completion"). This is **company view**.
  - The same sections show the steps do not connect clearly yet. "Amount due" is not confirmed on the first screen for Yello, Rabot or YASNO (access restricted). zähler. shows a forecast but no due date (§ Matrix, axis 3; [04-zaehler-example-overview.png](research/screens/04-zaehler-example-overview.png)).
  - § Market pattern 2: a reading leads to a verdict on the monthly advance ([Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/), [Rabot FAQ](https://www.rabot.energy/fragen-antworten/)).
  - YASNO: an on-time reading creates a bill at once, which the customer pays "в один клік" (in one click) (§ Matrix, axis 4; [YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu)).
  - The reviews in J2 show why "know at once" matters.

## Related jobs on the path to the main job

**J1. When I read the numbers on my meter, I want to record the correct value the first time, so that my bill is based on what I really used and I do not have to correct it later.**
- **Persona:** The Confirmer, The Delegator.
- **Derived from (company view):**
  - Yello, Rabot and Wechselpilot all give the same hints: only the digits before the comma, no leading zeros, higher than last time. Both values are needed on a two-rate meter (§ Matrix, axis 2; § Market pattern 1; [04-yello-contact-form-reading.png](research/screens/04-yello-contact-form-reading.png), [04-rabot-faq-zaehlerstand.png](research/screens/04-rabot-faq-zaehlerstand.png), [04-wechselpilot-faq-zaehlerstand.png](research/screens/04-wechselpilot-faq-zaehlerstand.png)).
  - zähler. warns about a value lower than the last one ([04-zaehler-plausibility-warning.png](research/screens/04-zaehler-plausibility-warning.png)).
  - Ostrom: wrong readings are corrected later through contact, with the wrong value, the correct value and the date (§ Ostrom, axis 4).

**J2. When I have handed over my reading, I want to be sure that my supplier received and accepted it, so that I can close the task without checking again.**
- **Persona:** The Confirmer, The Delegator.
- **Derived from (review):**
  - Yello: "stundenlang 'Daten werden verarbeitet'" (data being processed for hours) ([reviews](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews)).
  - Rabot: readings stopped showing ([App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)).
  - Wechselpilot: readings were not passed on ([Trustpilot](https://at.trustpilot.com/review/www.wechselpilot.com?page=10)).
  - All three: § Matrix, axis 4; § Market pattern 3; § Conclusions G1.
- **Company view:**
  - Rabot made it clearer that the reading "is saved" (6.76.0).
  - YASNO confirms "ваші показання прийняті" (your readings are accepted) on the phone line.
  - Ostrom confirms readings sent without the app by email (§ Ostrom, axis 4).

**J3. When my reading is refused or looks wrong, I want to understand why and what to do next, so that I can still finish this month's task.**
- **Persona:** The Confirmer, The Delegator.
- **Derived from (company view):**
  - Wechselpilot can refuse an implausible value. Then the user must email a photo (§ Matrix, axis 2; [Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/)).
  - Yello marks the reading "unplausibel" and does not update costs until it is checked (§ Matrix, axis 4; [Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/)).
  - zähler. offers "Zählerwechsel eintragen" (record a meter change) when a value is lower than the last one (§ Matrix, axis 2).
  - Ostrom tells the user "no action needed" during a manual check (§ Ostrom, axis 4).
  - Related: § Conclusions G4.

**J4. When I pay the same advance every month, I want to know if it covers what I really use, so that the year-end settlement brings no surprise.**
- **Persona:** The Confirmer.
- **Derived from (company view):**
  - "Passt dein Abschlag?" (does your advance fit?) plus a recommended amount (Yello, zähler., Rabot) (§ Market pattern 2).
  - The Yello listing promises a "Gutschrift oder Nachzahlung" (refund or back-payment) forecast (§ Matrix, axis 3; [Yello App Store](https://apps.apple.com/de/app/yello-app-dein-energie-check/id1019478181)).
  - zähler. asks "Reicht dein Abschlag?" (is your advance enough?) and shows "erwartet +82 € Nachzahlung" (expected back-payment) (§ Matrix, axis 1; [04-zaehler-first-screen.png](research/screens/04-zaehler-first-screen.png), [04-zaehler-example-overview.png](research/screens/04-zaehler-example-overview.png)).
  - Ostrom puts consumption next to the monthly advance (§ Ostrom, axis 3).

**J5. When the bill for my period is ready, I want to pay it at once and on time, so that nothing about this month is left open.**
- **Persona:** The Pay-per-reading customer.
- **Derived from:**
  - Company view: YASNO payment "в один клік" (in one click) right after an on-time reading. The YASNO reading window is the last 2 days of the month and the first 3 days of the next (§ Matrix, axis 2 and 4; [YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu), [04-yasno-indicators-form.png](research/screens/04-yasno-indicators-form.png)).
  - Company view: Rabot "direkt abrechnen" (bill now), with a monthly invoice by email (§ Matrix, axis 4; [Rabot FAQ](https://www.rabot.energy/fragen-antworten/)).
  - Review: YASNO users complained that charges came only after the 10th of the month (§ Matrix, axis 4; [informator.ua](https://kiev.informator.ua/uk/osobistiy-kabinet-ta-zastosunok-yasno-zlamalisya-kiyani-skarzhatsya-shcho-peredati-pokazniki-nemozhlivo)).
  - The evidence is mostly from Ukraine. See personas.md, The Pay-per-reading customer, Context.

---

## Emotional jobs

**E1. When I have handed over my reading, I want to feel sure that it is done, so that I stop worrying about it.**
- **Persona:** The Confirmer.
- **Derived from (review):** Yello "stundenlang 'Daten werden verarbeitet'"; Rabot readings that disappeared, after which Rabot made the "saved" message clearer (§ Matrix, axis 4; § Market pattern 3; [Yello reviews](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews), [Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)).

**E2. When I think about the year-end settlement, I want to feel in control of my costs, so that a back-payment does not shock me.**
- **Persona:** The Confirmer.
- **Derived from (company view):** marketing that appeals to this feeling: Yello "Top! Gutschrift erwartet!" (refund expected!), the Yello listing "Gutschrift oder Nachzahlung", and zähler. "Reicht dein Abschlag?" (§ Matrix, axis 1 and 3; [04-yello-app-page.png](research/screens/04-yello-app-page.png), [04-zaehler-first-screen.png](research/screens/04-zaehler-first-screen.png)). No review confirms this fear.

**E3. When someone else handles my supplier for me, I want to feel that they really act for me, so that I can trust them with the task.**
- **Persona:** The Delegator.
- **Derived from:**
  - Company view: Wechselpilot shows supplier emails handled, spam blocked, money and time saved (§ Matrix, axis 1; [portal article](https://wechselpilot.com/magazin/wechselpilot-kundenportal), [04-wechselpilot-home.png](research/screens/04-wechselpilot-home.png)).
  - Review: readings not passed on, which breaks this trust ([Trustpilot](https://at.trustpilot.com/review/www.wechselpilot.com?page=10)).

**E4. When I am told when a bill will come, I want to be able to believe it, so that I can plan my money without doubt.**
- **Persona:** The Pay-per-reading customer.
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
- **Persona:** The Confirmer.
- **Why it is a hypothesis:** It is a goal in the brief (CLAUDE.md §1, "Why is the amount this high?"). research.md has no review or competitor evidence for this need.

**H4. When I deal with my electricity contract in Germany, I want to understand everything in a language I read well, so that I do not miss anything important.**
- **Persona:** `[?]`.
- **Why it is a hypothesis:** The evidence is weak and indirect. Rabot service in DE/EN, the Ostrom app in EN/DE and the Yello app in EN are all company view (§ Matrix, axis 5; § Ostrom, axis 5). research.md itself marks the user need as **data unverified** (§ Conclusions G5).

**H5. When my reading window is short, I want to know in good time that it is open, so that I do not miss it.**
- **Persona:** The Pay-per-reading customer.
- **Why it is a hypothesis:** The YASNO window (last 2 + first 3 days) is a fact (§ Matrix, axis 2). There is no evidence that users miss it (people.md: "How often they miss the reading window: `[?]`").

---

## Wording check

All job statements describe the user's progress, not product features.
- **Checked for these feature words, and not found in any job statement:** app, portal, form, button, tile, status, notification, reminder, dashboard, toast, PDF, email, chart, forecast card, scan.
- **Words kept on purpose:** "reading", "advance", "bill" and "settlement". They name the user's real-world situation (the meter, the contract, the money), not something on a screen.
- **Where feature names are allowed:** Feature names and screenshots appear only in the "Derived from" lines, as evidence.
