# Personas

**Registry** for persona names (see CLAUDE.md §13). Use these names everywhere: in prompts, screens, mock data and copy.
**Date:** 10 Dec 2026.
**Input:** observations O1–O25 in [`research/notes/people.md`](research/notes/people.md), checked against [`research/research.md`](research/research.md) (version on `main`, commit 15ac8ca). Nothing new was searched.

## How to read this file

- **Segmentation by behaviour.** The personas differ in **how they do the monthly reading and payment routine**, not in age or income. `research.md` has no age, income or household data (people.md, "What we do NOT know").
- **Sources.** Each section names the part of `research.md` it comes from (§ …), the original link or screenshot, and the people.md observation (O…).
- **`[?]` and hypotheses.** `research.md` has no interviews or surveys. When a section has no direct evidence, it shows `[?]` and is written as a **hypothesis** to test.
- **Key aspect for the audience (brief §2):** **"clarity and peace of mind"**. The trust-trigger sections are about this aspect. For the key task (brief §1), the question that matters most is "Was my reading accepted?"
- **Name and age are mock persona profile values** for the prototype (within the brief's 25–65 Germany audience). They are not from research; real demographic data is still `[?]`.

| Persona | Role | Behaviour in one line |
|---|---|---|
| **Lena Fischer (34) — The Confirmer** | **Primary** | Submits the reading in the supplier's app or portal every month, pays a fixed Abschlag, and wants proof that the reading arrived. |
| **Thomas Berger (52) — The Delegator** | Secondary | Gives the meter and supplier routine to a third-party service and expects that service to send readings to the supplier. |
| **Mira Schumann (29) — The Pay-per-reading customer** | Secondary | Gets a bill after each reading and pays it right away. |

---

## Persona 1: Lena Fischer, 34 — The Confirmer (primary)

### Profile
- **Name:** Lena Fischer
- **Age:** 34
- **Role:** Primary persona

### Context
A household customer on an **Abschlag + yearly settlement** contract. She enters the reading herself in a supplier app or web portal (Yello, Rabot Energy) or in an independent tracker (zähler.). The Abschlag is debited automatically. The reading is the only regular action she takes.
- **Sources:**
  - Yello app "Zählerstand mitteilen" and Rabot monthly manual reading: research.md § Matrix, axis 2 "Key task" ([Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/), [Rabot FAQ](https://www.rabot.energy/fragen-antworten/), [04-rabot-faq-zaehlerstand.png](research/screens/04-rabot-faq-zaehlerstand.png)).
  - Abschlag debited in the first week of the month: § Matrix, axis 3 "Amount due" ([Rabot FAQ](https://www.rabot.energy/fragen-antworten/)).
  - Many active users with high ratings (Yello iOS 4.6, 12,360 ratings; Rabot iOS 4.5, 3,638): § Matrix caveats.
  - people.md O1, O6.
- **Hypothesis `[?]`:** How often they submit (monthly, or only when the supplier asks) is not in the data.

### Jobs
1. Submit the reading quickly and correctly.
2. Know that the supplier **received and accepted** it.
3. Know if the Abschlag is still enough, or if a back-payment (Nachzahlung) or refund (Gutschrift) is coming.
- **Sources:**
  - Jobs 1 and 3 match what competitors offer after a reading: "Passt dein Abschlag?" plus a recommended Abschlag (Yello, zähler., Rabot). See § Market pattern 2 ([Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/), [04-zaehler-example-overview.png](research/screens/04-zaehler-example-overview.png), [Rabot FAQ](https://www.rabot.energy/fragen-antworten/)).
  - The Yello listing promises a "Gutschrift oder Nachzahlung" forecast: § Matrix, axis 3 ([Yello App Store](https://apps.apple.com/de/app/yello-app-dein-energie-check/id1019478181)).
  - Job 2 comes from the reviews in § Market pattern 3 ([Yello reviews](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews), [Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)).
  - people.md O11, O12, O13.
- **Note:** Jobs 1 and 3 come from what companies offer, not from users. That users really want them is a **hypothesis**.

### Pain points (current methods: supplier app, web portal, no-login form)
- **The status after submission is unclear.** One Yello review reports "Daten werden verarbeitet" (data being processed) for hours. Yello documents no acceptance message.
  Source: § Matrix, axis 4 "Completion" ([Yello reviews](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews)); people.md O12.
- **Readings disappear.** Rabot reviews say that readings stopped showing in the app. Rabot only made it clearer that "your reading is saved" in version 6.76.0 (Nov 2026).
  Source: § Matrix, axis 4 ([Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)); people.md O13.
- **Implausible readings stop the forecast.** Yello marks the reading "unplausibel" and does not update costs until someone checks it.
  Source: § Matrix, axis 4 ([Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/)); people.md O18.
- **The amount due is not clearly visible.** For Yello and Rabot, "what to pay, by when" cannot be confirmed on the home screen (access restricted). zähler. shows a forecast but no due date or payment status.
  Source: § Matrix, axis 3 ([04-zaehler-example-overview.png](research/screens/04-zaehler-example-overview.png)).
- **The entry point is hard to find.** The Rabot FAQ names two different places for the reading: "Auswertungen" and "Zählerstand mitteilen".
  Source: § Matrix, axis 2 ([Rabot FAQ](https://www.rabot.energy/fragen-antworten/)); people.md O21.

### Trust triggers ("clarity and peace of mind")
- **Reassures:**
  - A clear "saved" message. Rabot made this change after the reviews (6.76.0).
  - A toast that shows the result at once ("Gespeichert. Erwartet: + 122 € Nachzahlung", zähler.).
  - A spoken "ваші показання прийняті" (your readings are accepted) on the YASNO phone line.
  - Sources: § Matrix, axis 4 ([Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB), [04-zaehler-after-save.png](research/screens/04-zaehler-after-save.png), [YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu)); people.md O16, O23.
- **Raises concern:**
  - Open-ended "processing".
  - A reading that disappears from the history.
  - A warning with no next step.
  - Sources: § Market pattern 3, § Conclusions G1, G4; people.md O12, O13.
- **Hypothesis:** That a named status ("Sent → Accepted") reduces checking again comes from research.md § Conclusions G1. It is **not tested**.

### Quote
> "stundenlang 'Daten werden verarbeitet'" ("data being processed" for hours)

Yello app review, quoted in research.md § Matrix, axis 4 and § Market pattern 3 ([source](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews)). It is a fragment of the review as research.md gives it. The full review text is `[?]`.

---

## Persona 2: Thomas Berger, 52 — The Delegator (secondary)

### Profile
- **Name:** Thomas Berger
- **Age:** 52
- **Role:** Secondary persona

### Context
A customer who uses a switching service (Wechselpilot) to handle suppliers for him. The service collects his readings across suppliers and handles supplier emails. He pays the service a fee.
- **Sources:**
  - § Matrix, selection table ("collects readings from the user across suppliers").
  - § Matrix, axis 1 "First screen": supplier emails handled, spam blocked ([portal article](https://wechselpilot.com/magazin/wechselpilot-kundenportal), [press release](https://wechselpilot.com/presse/neues-kundenportal), [04-wechselpilot-home.png](research/screens/04-wechselpilot-home.png)).
  - § Matrix, axis 4: "Servicegebühr-Rechnung" ([Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/)).
  - Trustpilot 4.6 (9,475 reviews): § Matrix caveats.
  - people.md O5, O8.

### Jobs
1. Spend as little time and money as possible on electricity.
2. Submit the reading once, in one place, and not deal with the supplier.
- **Sources:**
  - Job 1: the portal and homepage lead with "Wie viel Geld sparen Sie durch uns?" and time saved. See § Matrix, axis 1 ([portal article](https://wechselpilot.com/magazin/wechselpilot-kundenportal), [04-wechselpilot-home.png](research/screens/04-wechselpilot-home.png)); people.md O10.
  - Job 2: Service → "Zählerstand eintragen". See § Matrix, axis 2 ([Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/), [04-wechselpilot-faq-zaehlerstand.png](research/screens/04-wechselpilot-faq-zaehlerstand.png)).
- **Note:** Both jobs are what the company promises. That users really want them is a **hypothesis**.

### Pain points (current method: third-party web portal, email)
- **They do not know if the reading reaches the supplier.** The FAQ says both "Wir leiten diesen dann an den Versorger weiter" (we forward it to the supplier) and "An den Versorger direkt ist keine Meldung nötig" (no report to the supplier is needed). Trustpilot reviews say that readings were not passed on.
  Source: § Matrix, axis 4 ([Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/), [Trustpilot](https://at.trustpilot.com/review/www.wechselpilot.com?page=10)); people.md O14.
- **A refused reading means extra work.** An implausible value may be refused. Then the user must email a photo.
  Source: § Matrix, axis 2 ([Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/)); people.md O22.
- **The service shows no amount due.** The only money shown is savings. There is no Abschlag, bill, due date or forecast.
  Source: § Matrix, axis 3 ([portal article](https://wechselpilot.com/magazin/wechselpilot-kundenportal)).
- **Strict input rules.** Today's reading only, no leading zeros or decimals, and both values for a dual-tariff meter.
  Source: § Matrix, axis 2 ([04-wechselpilot-faq-zaehlerstand.png](research/screens/04-wechselpilot-faq-zaehlerstand.png)); people.md O17, O19.

### Trust triggers ("clarity and peace of mind")
- **Reassures:**
  - Visible proof that the service works for them: emails handled, spam blocked, money and time saved.
  - Source: § Matrix, axis 1 ([portal article](https://wechselpilot.com/magazin/wechselpilot-kundenportal)).
  - **Hypothesis `[?]`:** That this proof creates trust is the company's assumption. No user data confirms it.
- **Raises concern:**
  - Contradictory statements about forwarding.
  - Readings reported as not passed on.
  - Source: § Matrix, axis 4 ([Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/), [Trustpilot](https://at.trustpilot.com/review/www.wechselpilot.com?page=10)); § Conclusions G3.

### Quote
`[?]`: research.md gives only a summary of the Trustpilot reviews ("readings not passed on"), not a verbatim quote.

---

## Persona 3: Mira Schumann, 29 — The Pay-per-reading customer (secondary)

### Profile
- **Name:** Mira Schumann
- **Age:** 29
- **Role:** Secondary persona

### Context
A customer whose reading produces a bill for the actual consumption of that period. She pays the bill right away. In Germany, Rabot Energy offers this as a choice ("direkt abrechnen") during submission, with a monthly invoice by email. The fullest example of the loop comes from YASNO (Ukraine), where an on-time reading creates a bill at once.
- **Sources:**
  - § Matrix, axis 4 "Completion" ([Rabot FAQ](https://www.rabot.energy/fragen-antworten/), [YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu)).
  - § Differentiation 2.
  - people.md O7, O9.
- **Hypothesis `[?]`:** How many German customers choose a monthly bill rather than an Abschlag is not in the data (people.md, "What we do NOT know"). It is also `[?]` whether German customers act like YASNO customers.

### Jobs
1. Submit the reading inside the allowed time window.
2. See the exact bill for the period.
3. Pay it at once, in one step.
- **Sources:**
  - YASNO window: last 2 days of a month and first 3 of the next. Payment "в один клік" (in one click). See § Matrix, axis 2 and axis 4 ([YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu), [04-yasno-indicators-form.png](research/screens/04-yasno-indicators-form.png)).
  - Rabot "Letzte Rechnung" tile with "den exakten Betrag": § Matrix, axis 1 ([Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)).
  - people.md O9, O20.

### Pain points (current methods: supplier app, no-login form, phone line)
- **The bill comes later than the company says.** YASNO says that the bill is immediate. In Oct 2024, users reported that charges arrived only after the 10th of the month.
  Source: § Matrix, axis 4 ([informator.ua](https://kiev.informator.ua/uk/osobistiy-kabinet-ta-zastosunok-yasno-zlamalisya-kiyani-skarzhatsya-shcho-peredati-pokazniki-nemozhlivo)); people.md O15.
- **The submission window is short.** A reading outside it cannot be submitted.
  Source: § Matrix, axis 2 ([YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu)); people.md O20.
- **Confirmation only by phone.** The explicit "accepted" message exists only on the YASNO phone line, not in the app.
  Source: § Matrix, axis 4 ([YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu)); people.md O23.
- **Identifiers are needed for the no-login route.** The YASNO form needs an address or account number. The Yello form needs Vertragsnummer and Zählernummer.
  Source: § Matrix, axis 2 ([04-yasno-indicators-form.png](research/screens/04-yasno-indicators-form.png), [04-yello-contact-form-reading.png](research/screens/04-yello-contact-form-reading.png)); people.md O4.

### Trust triggers ("clarity and peace of mind")
- **Reassures:**
  - A bill that follows the reading at once.
  - A one-click payment.
  - An explicit "accepted" message.
  - Source: § Matrix, axis 4 ([YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu)).
- **Raises concern:**
  - A gap between the promised timing and the real timing (charges after the 10th).
  - Source: § Matrix, axis 4 ([informator.ua](https://kiev.informator.ua/uk/osobistiy-kabinet-ta-zastosunok-yasno-zlamalisya-kiyani-skarzhatsya-shcho-peredati-pokazniki-nemozhlivo)); § Benchmark, mechanism 2.
- **Hypothesis `[?]`:** All evidence for this persona is from Ukraine, except the Rabot "direkt abrechnen" option. Whether German customers have the same triggers is not tested.

### Quote
`[?]`: research.md reports the YASNO user complaints only as a summary, with no verbatim quote.

---

## Why The Confirmer (Lena Fischer, 34) is the primary persona

1. **It is the persona that does the key task.** The key task is "submit a meter reading → know the amount due" (brief §1). The Confirmer (Lena) enters the reading in the app and waits for the result. The Delegator (Thomas) gives this task to someone else.
2. **It has the strongest direct evidence.** It is the only persona with a verbatim review quote (Yello). Its pain points come from reviews of two German apps (Yello, Rabot), not only from company pages.
3. **It is the main German model.** Abschlag + yearly settlement is "the usual German model" (brief §3). The evidence for The Pay-per-reading customer (Mira) is mostly from Ukraine.
4. **Its main pain is the market gap that we target.** "Was my reading accepted?" is the gap that no competitor closes (research.md § Market pattern 3, § Conclusions G1). Electro Depo's answer is the status lifecycle in brief §5.1.

**How the secondary personas affect the design:**
- **The Delegator (Thomas Berger, 52):** Electro Depo must say honestly who delivers the reading to a non-connected supplier ("submitted by you, not confirmed by the supplier", research.md § Patterns, Pattern E note).
- **The Pay-per-reading customer (Mira Schumann, 29):** The design must support the monthly-bill model in brief §3 (bill per reading, pay at once).

## Open gaps for all personas
- Real age/household/device demographics: `[?]` (mock ages above are prototype profile values only; not used for segmentation).
- Share of each persona in the German market: `[?]`.
- Whether The Confirmer checks again after submitting, and how often: `[?]`.
- Real support reasons and their volume: `[?]` (people.md, "What we do NOT know").
- None of these personas has been validated with interviews or usability tests: `[?]`.
