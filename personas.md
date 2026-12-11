# Personas

**Registry** for persona names (see CLAUDE.md §13). Use these names everywhere: in prompts, screens, mock data and copy.
**Date:** 10 Dec 2026.
**Input:** observations O1–O25 in [`research/notes/people.md`](research/notes/people.md), checked against [`research/research.md`](research/research.md) (version on `main`, commit 15ac8ca). Nothing new was searched.
**Updated:** 11 Dec 2026, after the follow-up research for question Q1 of [`research/notes/personas-review.md`](research/notes/personas-review.md) (research.md § Follow-up research after persona review, parts F1–F3). Each change is marked **Changed 11 Dec 2026**.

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
A household customer on an **Abschlag + yearly settlement** contract. She enters the reading herself in a supplier app or web portal (Yello, Rabot Energy, Ostrom) or in an independent tracker (zähler.). The Abschlag is debited automatically. The reading is the only regular action she takes.
- **Sources:**
  - Yello app "Zählerstand mitteilen" and Rabot monthly manual reading: research.md § Matrix, axis 2 "Key task" ([Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/), [Rabot FAQ](https://www.rabot.energy/fragen-antworten/), [04-rabot-faq-zaehlerstand.png](research/screens/04-rabot-faq-zaehlerstand.png)).
  - Abschlag debited in the first week of the month: § Matrix, axis 3 "Amount due" ([Rabot FAQ](https://www.rabot.energy/fragen-antworten/)).
  - Many active users with high ratings (Yello iOS 4.6, 12,360 ratings; Rabot iOS 4.5, 3,638): § Matrix caveats.
  - people.md O1, O6.
- **Changed 11 Dec 2026:** Reviews confirm that some customers submit every month: "dass ich jeden Monat meinen Zählerstand in der App eingeben kann" (Ostrom), "man kann die Zählerstände monatlich eingeben" (Yello) (research.md § Follow-up research after persona review, F3). How many customers do this, versus only when the supplier asks: `[?]`.

### Jobs
1. Submit the reading quickly and correctly.
2. Know that the supplier **received and accepted** it, and **keep proof** of what was sent and when (**Changed 11 Dec 2026:** proof added, see Pain points).
3. Know if the Abschlag is still enough, or if a back-payment (Nachzahlung) or refund (Gutschrift) is coming.
- **Sources:**
  - Jobs 1 and 3 match what competitors offer after a reading: "Passt dein Abschlag?" plus a recommended Abschlag (Yello, zähler., Rabot). See § Market pattern 2 ([Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/), [04-zaehler-example-overview.png](research/screens/04-zaehler-example-overview.png), [Rabot FAQ](https://www.rabot.energy/fragen-antworten/)).
  - The Yello listing promises a "Gutschrift oder Nachzahlung" forecast: § Matrix, axis 3 ([Yello App Store](https://apps.apple.com/de/app/yello-app-dein-energie-check/id1019478181)).
  - Job 2 comes from the reviews in § Market pattern 3 ([Yello reviews](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews), [Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)).
  - people.md O11, O12, O13.
- **Note (Changed 11 Dec 2026):** Job 3 now has user evidence: an Ostrom customer values that each reading shows "ob ich spare oder zu viel zahle", and a Yello customer complains about a wrong four-digit back-payment warning (research.md § Follow-up research after persona review, F3). Job 1 still comes only from what companies offer, so it is a **hypothesis**.

### Pain points (current methods: supplier app, web portal, no-login form)
- **The status after submission is unclear.** One Yello review reports "Daten werden verarbeitet" (data being processed) for hours. **Changed 11 Dec 2026:** the earlier text said that Yello has no acceptance message. A Yello review shows a check state: "Der Verbrauch muss geprüft werden", then "Nach 1-2 Tagen gilt der Verbrauch als bestätigt". So some confirmation exists, but no review shows a lasting status that the user can show later (research.md § Follow-up research after persona review, F1).
  Source: § Matrix, axis 4 "Completion" ([Yello reviews](https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews)); people.md O12.
- **Readings disappear.** Rabot reviews say that readings stopped showing in the app ("werden die übermittelten Zählerstände nicht mehr angezeigt"). A Yello review says the same: readings "verschwinden teilweise ganz" (research.md § Follow-up research after persona review, F1). Rabot only made it clearer that "your reading is saved" in version 6.76.0 (Nov 2026).
  Source: § Matrix, axis 4 ([Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB)); people.md O13.
- **Readings are flagged or refused, and the reason is not always clear.** Yello marks the reading "unplausibel" and does not update costs until someone checks it.
  Source: § Matrix, axis 4 ([Yello FAQ](https://www.yello.de/service/faq/app-und-kundenportal/)); people.md O18.
  **Changed 11 Dec 2026:** this was a hypothesis (company rule only). Reviews now confirm it: Rabot "Zählerstände melden wird als „unplausibel“ abgelehnt"; Ostrom "nicht Anerkannt, weil er Außerhalb der Vertragsdaten liegen würde"; an Ostrom user misread a refusal as a time-of-day rule (research.md § Follow-up research after persona review, F1).
- **The amount due is not clearly visible.** For Yello and Rabot, "what to pay, by when" cannot be confirmed on the home screen (access restricted). zähler. shows a forecast but no due date or payment status.
  Source: § Matrix, axis 3 ([04-zaehler-example-overview.png](research/screens/04-zaehler-example-overview.png)).
- **The entry point is hard to find.** The Rabot FAQ names two different places for the reading: "Auswertungen" and "Zählerstand mitteilen".
  Source: § Matrix, axis 2 ([Rabot FAQ](https://www.rabot.energy/fragen-antworten/)); people.md O21.
  **Changed 11 Dec 2026:** a user confirms it for the no-app route: "habe ich ein paar Minuten suchen müssen um die Seite von Ostrom zu finden" (research.md § Follow-up research after persona review, F3).
- **No proof of what was submitted (Changed 11 Dec 2026: new).** When the bill ignores a reading, the customer cannot prove the submission. Support asks for a photo instead ("wollte daraufhin von mir ein Foto mit dem Zählerstand von 08.09.2026 haben????", Rabot). Customers make their own proof ("mit Screenshot und Datum, dass es geklappt hat", Yello), submit again ("schon mehr als 20 mal Zählerstand durchgeben", Yello) and escalate to support.
  Source: research.md § Follow-up research after persona review, F2 ([Trustpilot Rabot](https://de.trustpilot.com/review/rabot.energy?search=Z%C3%A4hlerstand), [Trustpilot Yello](https://de.trustpilot.com/review/yello.de?search=Z%C3%A4hlerstand)).

### Trust triggers ("clarity and peace of mind")
- **Reassures:**
  - A clear "saved" message. Rabot made this change in 6.76.0. **Changed 11 Dec 2026:** whether the reviews caused the change is `[?]` (research.md does not say so).
  - A toast that shows the result at once ("Gespeichert. Erwartet: + 122 € Nachzahlung", zähler.).
  - A spoken "ваші показання прийняті" (your readings are accepted) on the YASNO phone line.
  - Sources: § Matrix, axis 4 ([Rabot App Store](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB), [04-zaehler-after-save.png](research/screens/04-zaehler-after-save.png), [YASNO how-to](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu)); people.md O16, O23.
- **Raises concern:**
  - Open-ended "processing".
  - A reading that disappears from the history.
  - A warning with no next step.
  - **(Changed 11 Dec 2026: new)** A supplier that says the reading is missing ("Es wird behauptet sie haben kein Zählerstand obwohl per Mail mitgeteilt", Yello), and no proof to show (research.md § Follow-up research after persona review, F2).
  - Sources: § Market pattern 3, § Conclusions G1, G4; people.md O12, O13.
- **Hypothesis:** That a named status ("Sent → Accepted") reduces checking again comes from research.md § Conclusions G1. It is **not tested**. **Changed 11 Dec 2026:** reviews now show what users do *without* it: they make screenshots, submit again and contact support (research.md § Follow-up research after persona review, F2). The effect of a status on this behaviour is still `[?]`.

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
- **Note (Changed 11 Dec 2026):** Job 2 is now confirmed by user reviews: "Nur den Zählerstand eingeben und nun läuft alles.", "Einmal Zählerstand ablesen und das war's." (Wechselpilot, Trustpilot; research.md § Follow-up research after persona review, F3). Job 1 is still what the company promises, so it is a **hypothesis**.

### Pain points (current method: third-party web portal, email)
- **They do not know if the reading reaches the supplier.** The FAQ says both "Wir leiten diesen dann an den Versorger weiter" (we forward it to the supplier) and "An den Versorger direkt ist keine Meldung nötig" (no report to the supplier is needed). Trustpilot reviews say that readings were not passed on.
  Source: § Matrix, axis 4 ([Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/), [Trustpilot](https://at.trustpilot.com/review/www.wechselpilot.com?page=10)); people.md O14.
  **Changed 11 Dec 2026:** in 2026 replies the company states that readings are relayed to the supplier. Users still report a high estimate after they entered a reading, and having to deal with suppliers themselves without proof ("Wenn du keinen zeitnahen Nachweis hast, stehst du doof da") (research.md § Follow-up research after persona review, F1, F2). The pain stays; the FAQ contradiction is less important.
- **He cannot reach the supplier directly (Changed 11 Dec 2026: new).** "extrem schwer selbst auf den aktuellen Anbieter zuzugreifen, z.B. den Zählerstand direkt an den Anbieter zu melden"; "Jeglicher Kontakt zum eigentlichen Versorger wird abgefangen" (Wechselpilot, Trustpilot; research.md § Follow-up research after persona review, F3).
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
  - **Changed 11 Dec 2026:** reviews confirm two reassuring things: little effort ("Nur den Zählerstand eingeben und nun läuft alles") and reminders ("sogar mit Erinnerung an die Übermittlung des Zählerstand") (research.md § Follow-up research after persona review, F3). That the savings and "emails handled" figures create trust is still `[?]`.
- **Raises concern:**
  - Contradictory statements about forwarding.
  - Readings reported as not passed on.
  - Source: § Matrix, axis 4 ([Wechselpilot FAQ](https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/), [Trustpilot](https://at.trustpilot.com/review/www.wechselpilot.com?page=10)); § Conclusions G3.

### Quote
> "Wenn du keinen zeitnahen Nachweis hast, stehst du doof da" (if you have no timely proof, you look stupid)

Jan, Wechselpilot review on Trustpilot, 12 Feb 2026, 1★ (research.md § Follow-up research after persona review, F2; [source](https://de.trustpilot.com/review/www.wechselpilot.com?search=Z%C3%A4hlerstand)). **Changed 11 Dec 2026:** replaces `[?]`.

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
- **Changed 11 Dec 2026:** German customers with this behaviour exist: "der Verbrauch monatlich abgerechnet, wenn der Zählerstand rechtzeitig übermittelt wird" (Rabot, Trustpilot; research.md § Follow-up research after persona review, F3). How many German customers choose a monthly bill rather than an Abschlag: still `[?]`. Whether they act like YASNO customers: still `[?]`.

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
- **The bill does not follow the reading (Changed 11 Dec 2026: German evidence).** A Rabot customer submitted a reading in the app and asked for a bill on 19 Oct 2026; four weeks later: "Noch immer keine Jahresabrechnung. Keine konkrete Erklärung. Kein verbindlicher Termin." He escalated to complaints and plans the Schlichtungsstelle Energie.
  Source: research.md § Follow-up research after persona review, F2 ([Trustpilot Rabot](https://de.trustpilot.com/review/rabot.energy?search=Z%C3%A4hlerstand)).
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
- **Hypothesis `[?]`:** Most trigger evidence is from Ukraine. **Changed 11 Dec 2026:** German reviews now add one reassuring case ("Am letzten Tag der Vertragslaufzeit den Zählerstand eingegeben, abends kam bereits die Rechnung", Yello) and one concerning case (the Rabot bill that did not come) (research.md § Follow-up research after persona review, F2, F3). Whether German customers in general have the same triggers is not tested.

### Quote
> "der Verbrauch monatlich abgerechnet, wenn der Zählerstand rechtzeitig übermittelt wird" (consumption billed monthly if the reading is submitted on time)

Gerhard Dittrich, Rabot Energy review on Trustpilot, 19 Aug 2026, 5★ (research.md § Follow-up research after persona review, F3; [source](https://de.trustpilot.com/review/rabot.energy?search=Z%C3%A4hlerstand)). **Changed 11 Dec 2026:** replaces `[?]`. The YASNO complaints are still a summary only.

---

## Why The Confirmer (Lena Fischer, 34) is the primary persona

1. **It is the persona that does the key task.** The key task is "submit a meter reading → know the amount due" (brief §1). The Confirmer (Lena) enters the reading in the app and waits for the result. The Delegator (Thomas) gives this task to someone else.
2. **It has the strongest direct evidence.** Its pain points come from reviews of three German apps (Yello, Rabot, Ostrom), not only from company pages. **Changed 11 Dec 2026:** the other two personas now also have a verbatim quote, but The Confirmer still has the most review evidence.
3. **It is the main German model.** Abschlag + yearly settlement is "the usual German model" (brief §3). The evidence for The Pay-per-reading customer (Mira) is mostly from Ukraine, plus a few German Rabot and Yello reviews (Changed 11 Dec 2026).
4. **Its main pain is the market gap that we target.** "Was my reading accepted?" (research.md § Market pattern 3, § Conclusions G1). **Changed 11 Dec 2026:** the gap is narrower than first written. Some competitors show a check or refusal state (Yello, Ostrom). No competitor seen gives a lasting acceptance status **and proof** that the customer can show in a dispute (research.md § Follow-up research after persona review, F1, F2). Electro Depo's answer is the status lifecycle and the proof artifact (brief §5.1; research.md § Benchmark, mechanism 3).

**How the secondary personas affect the design:**
- **The Delegator (Thomas Berger, 52):** Electro Depo must say honestly who delivers the reading to a non-connected supplier ("submitted by you, not confirmed by the supplier", research.md § Patterns, Pattern E note).
- **The Pay-per-reading customer (Mira Schumann, 29):** The design must support the monthly-bill model in brief §3 (bill per reading, pay at once).

## Open gaps for all personas
- Real age/household/device demographics: `[?]` (mock ages above are prototype profile values only; not used for segmentation).
- Share of each persona in the German market: `[?]`.
- Whether The Confirmer checks again after submitting: **Changed 11 Dec 2026:** when confirmation is missing, customers make their own proof, submit again and contact support (research.md § Follow-up research after persona review, F2). How often: still `[?]`.
- Real support reasons: **Changed 11 Dec 2026:** reviews name a reading missing at the supplier, a bill that ignores the reading, a wrong reading that cannot be corrected in the app, and a refused reading (research.md § Follow-up research after persona review, F2). Their volume: still `[?]`.
- None of these personas has been validated with interviews or usability tests: `[?]`.
