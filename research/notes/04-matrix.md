# 04 — Competitor matrix

Desk research and public-page captures, 5 Dec 2026. Built on the list in [`03-competitors.md`](./03-competitors.md); no new competitor search was done. Product scope comes from [`CLAUDE.md`](../../CLAUDE.md).

## Which five, and why

| # | Competitor | Group | Why it's in the matrix |
|---|---|---|---|
| H2 | Yello App / Mein Yello | HARD | The benchmark German supplier app for our key task: scan → forecast → suggested Abschlag. |
| H1 | Rabot Energy | HARD | The only one that lets the user pick, at each reading, between a bill now and the yearly settlement. That's our two billing models in one product. |
| H4 | zähler. | HARD | Independent and works with any supplier. Its entire UI is public, so every axis can be checked first-hand rather than from descriptions. |
| S2 | Wechselpilot | SOFT | The only SOFT competitor that actually collects readings from the user, across suppliers. Finanzguru and Tibber take no readings, and Störungsauskunft.de is about outages. |
| A4 | YASNO (Ukraine) | ASPIRATIONAL | The fullest reading → bill → pay loop, with a public no-login reading form. |

Not chosen:
- **E.ON:** its public form follows the same pattern already covered by Yello's and YASNO's no-login forms.
- **Octopus:** the reading → bill loop is better shown by YASNO.
- **Wise, Monzo:** payment benchmarks, not reading flows.
- **Finanzguru, Tibber, Störungsauskunft.de, AbschlagPilot, monobank:** see 03 for each.

**Added after the matrix (10 Dec 2026):** **H6 Ostrom** (HARD) was added to the competitor list in [`03-competitors.md`](./03-competitors.md) and its public mobile app screens were analysed (App Store screenshots + public help/site). It is **not** added as a 6th matrix column to keep the 5-column comparison stable; its evidence is summarised in 03 and in the synthesis. Key observed facts (public): EN/DE app; "Home → Add meter reading" (or fallback web form with confirmation email when no app access); manual readings hidden when smart-meter data is received; plausibility check/manual review for unusual readings; deposit can be adjusted in-app; no public evidence of a named supplier-acceptance lifecycle for in-app readings.

**Own screenshots:** `research/screens/own/` exists but holds only a `.gitkeep` placeholder. There was nothing to check for personal data, and no own-account screenshots are used here.

## Matrix

How to read it: each axis is phrased the way it matters for Electro Depo.
- **"Access restricted"** means the screen sits behind a login and no public source describes it.
- **Screenshot** links point to captures in [`research/screens/`](../screens/).
- All other links are the source for that cell.
- Quotes are verbatim from the product, translated where needed.

| Axis (for Electro Depo) | Yello (H2) | Rabot Energy (H1) | zähler. (H4) | Wechselpilot (S2) | YASNO (A4) |
|---|---|---|---|---|---|
| **1. First screen.** What a returning user sees first. Brief §6.1: "One minute, one answer". | **Access restricted** for the live app. Per Yello's FAQ, the "Zuhause" home has a quick-access bar ("Schnellzugriff") containing "Zählerstand mitteilen", and a contract tile with the contract and meter numbers. The web portal has "Zählerstand eingeben" on its start page. The marketing mock-up shows "Top! Gutschrift erwartet!", a usage chart and "Abschlag ändern". It is a marketing image, not a verified screen. ([FAQ App & Portal][y-faq-app], [FAQ Zählerstand][y-faq-z], [screenshot][s-y-app]) | **Access restricted.** Release notes mention a home screen with "helpful functions" (6.74.0, 28 Oct 2026) and a "Letzte Rechnung" (last bill) tile that "zeigt den exakten Betrag" (6.73.0, 22 Oct 2026). Marketing promises live prices, the share of renewables, and usage and cost. ([App Store][r-ios], [app page][r-app], [screenshot][s-r-app]) | **First visit:** "Reicht dein Abschlag?" with "Zähler anlegen" and "Beispiel ansehen". **Returning user** (example data): a header card reads "alles zusammen, erwartet +82 € Nachzahlung · Abschläge 210 € · empfohlen 218 € · + 8 € pro Monat". Below it is one card per meter with a status chip (*knapp*/*reicht*), a big € figure, the range, "Abschlag 85 € → empfohlen 97 €", days left and "zuletzt abgelesen vor 6 Tagen". ([screenshot][s-z-first], [screenshot][s-z-over]) | **Access restricted** for the portal. Per Wechselpilot, the dashboard shows your meters and meter numbers, "Wie viel Geld sparen Sie durch uns?", time saved, supplier emails handled and spam blocked. The public homepage leads with "Der letzte Stromwechsel Ihres Lebens" and a savings calculator. ([portal article][w-portal], [press release][w-press], [screenshot][s-w-home]) | **Access restricted.** A developer reply says the account number is shown on the home page, and support advice mentions an "add home" action. The public reading page opens with an "add your account in the app" banner and a login link for past payments and readings. ([App Store US][ya-ios-us], [informator.ua][ya-inf], [screenshot][s-ya-form]) |
| **2. Key task: "submit a meter reading → know the amount due."** How the reading goes in. | **App:** Zuhause → "Zählerstand mitteilen". The camera recognises the digits automatically, there's a flashlight button, and a keyboard icon switches to manual entry (backdating allowed). Hints include "nur die Zahl vor dem Komma" and checking that it is your own meter. **No login:** a contact form asking for Vertragsnummer, Ablesedatum, Eintarif-/Zweitarifzähler, Zählernummer and Zählerstand, with "Zähler hinzufügen". ([FAQ App & Portal][y-faq-app], [FAQ Zählerstand][y-faq-z], [screenshot][s-y-form]) | Manual readings only without a smart meter: once a month, from the second month, under "Auswertungen". The FAQ elsewhere says "Zählerstand mitteilen", which contradicts this. The starting reading comes from the grid operator. Rules: "höher … als Dein zuletzt gemeldeter Stand", "nur die Ziffern vor dem Komma". A progress bar shows when the next reading is due. With a smart meter, readings are automatic every 15 minutes. ([FAQ][r-faq], [screenshot][s-r-faq]) | A floating "+" opens "Zählerstand erfassen". Fields: Zähler, Datum (today), Zählerstand (autofocused), optional photo "als Beleg", and Notiz. The previous reading is shown while typing ("vorher, 29.11.2026 · 21.166 kWh"). A lower value triggers "Kleiner als der letzte Stand … Tippfehler, oder wurde der Zähler getauscht?" with the button "Zählerwechsel eintragen". A value more than 3× the seasonal norm triggers "Wenn es stimmt, einfach speichern". There are no multi-zone meters and no digit-count check. ([screenshot][s-z-form], [screenshot][s-z-warn], [source L1410–1446][z-src]) | Portal → "Service" → "Zählerstand eintragen" → pick the meter → enter today's reading, with no leading zeros and no decimals. Dual-tariff meters need both values. An implausible value may be refused, and you're then asked to email a photo. Wechselpilot also emails a reading request at the time of a switch. ([FAQ][w-faq], [screenshot][s-w-faq]) | **App:** choose the account → "Показання лічильника" (readings) → "Внести нові показання" (enter new) → whole number → save. **No login** (yasno.ua/indicators): address (town, street, house, flat) *or* account number, then a masked account number and the reading field, then "Надіслати" (send). Recommended window: the last 2 days of the month plus the first 3 of the next. ([how-to][ya-how], [screenshot][s-ya-form]) |
| **3. Is the "amount due" visible at once?** The brief's term for what to pay, by when, and the status (§1, §5.2). | **Not confirmed (access restricted).** The store listing promises a "Gutschrift oder Nachzahlung" (refund or back-payment) forecast and an Abschlag recommendation, and 5.4.0 adds a "change payment" shortcut "only when relevant". No source puts a what-to-pay-by-when status on the home screen. ([App Store][y-ios]) | **Not confirmed (access restricted).** The "Letzte Rechnung" tile shows an exact amount, but its position isn't documented. The Abschlag is visible in the app and the portal and is debited in the first week of the month. ([App Store][r-ios], [FAQ][r-faq]) | **Yes, as a forecast.** The expected back-payment or refund in € and the traffic-light verdict are on the main view without a tap. There is no due date or payment status, because the app handles no payments. ([screenshot][s-z-over], [source L758, L825–893][z-src]) | **No.** The only money shown is your savings. No Abschlag, bill, due date or forecast is described. ([portal article][w-portal], [press release][w-press]) | **Not verifiable (access restricted).** The store says the app helps you find out the amount due. A "Баланс" (balance) item with "Сплатити" (pay) appears only in an unverified search snippet. ([App Store UA][ya-ios]) |
| **4. Completion.** How the user knows it's done. Brief §6.2: "Always confirm". | After saving you "siehst … ob dein Abschlag noch zu deinem aktuellen Verbrauch passt", with a recommended Abschlag you can apply in the app. Implausible readings are flagged "unplausibel" with a reason requested, and costs aren't updated until Yello has checked the reading. No acceptance message is documented. A review mentions "stundenlang ‚Daten werden verarbeitet'". Corrections go through the contact form. ([FAQ App & Portal][y-faq-app], [reviews][y-rev]) | While submitting you can choose "direkt abrechnen" (bill now). Otherwise you get a settlement after 12 full months. The monthly invoice comes by email at month end, and the Abschlag can be changed under "Abschlag anpassen". 6.76.0 (11 Nov 2026) "explains more clearly that your reading is saved". Reviews say submitted readings stopped showing. ([FAQ][r-faq], [App Store][r-ios]) | The sheet closes and a toast says "Gespeichert. Erwartet: + 122 € Nachzahlung". The card updates to "zuletzt abgelesen heute" with the new forecast (135 → 122 € in our test). **Nothing is sent to a supplier** and there's no submission status. ([screenshot][s-z-saved], [source L1494][z-src]) | **Access restricted.** No public source describes a confirmation. The FAQ contradicts itself: "Wir leiten diesen dann an den Versorger weiter" vs. "hauptsächlich für die Servicegebühr-Rechnung … An den Versorger direkt ist keine Meldung nötig". Reviews say readings weren't passed on. ([FAQ][w-faq], [Trustpilot][w-tp]) | **Officially**, an on-time reading creates the bill **immediately**, payable "в один клік" (in one click). **Contradiction:** in Oct 2024, users reported charges arriving only after the 10th. An explicit "ваші показання прийняті" (your readings have been accepted) is documented only for the phone line. ([how-to][ya-how], [informator.ua][ya-inf]) |
| **5. Interface language.** Our UI: English default, German second (brief §8). | App: German and English (App Store). Web: German only, no switch found. ([App Store][y-ios], [screenshot][s-y-faq]) | Website: German, no switch. The App Store lists only "English" while release notes are in German, so the listing looks wrong. Customer service is offered in German and English. ([App Store][r-ios], [app page][r-app]) | German only (`lang="de"`, no i18n layer). ([source L1][z-src], [README][z-readme]) | German only. There's no native app, only the web portal. ([homepage][w-home], [screenshot][s-w-home]) | Ukrainian only: App Store and website, no switch. ([App Store UA][ya-ios], [screenshot][s-ya-form]) |

## Three common market patterns

1. **The reading form is the same everywhere, and it's small.** Meter, date, one whole number, with the same hints: "digits before the comma", "no leading zeros", "higher than last time" (Yello, Rabot, Wechselpilot, zähler.). Plausibility checks warn and let the user continue rather than block (Yello "unplausibel", zähler.'s "einfach speichern"). Our form isn't where we stand out; the result is.
2. **A reading leads to a verdict on the Abschlag, not to a confirmed bill.** "Passt dein Abschlag?" plus a recommended amount you can change in one tap (Yello, zähler., Rabot). Users now expect forecast-and-adjust as standard.
3. **Nobody shows clearly that the supplier accepted the reading.** Yello shows "Daten werden verarbeitet" for hours, Rabot only clarified "saved" in Nov 2026, Wechselpilot's forwarding is contradictory, and zähler. sends nothing. YASNO confirms out loud only on its phone line. Our `Sent → Accepted / Rejected + fix` status fills an open gap.

## Three key differences

1. **Where the money sits.** zähler. puts the forecast € on the first screen. The supplier apps (Yello, Rabot) show it after a reading or in a tile whose position isn't documented. Wechselpilot shows only savings. YASNO issues a real bill straight away. Only zähler. answers "how much?" with no tap, and it can't say "by when".
2. **What a reading produces.** A forecast toward the yearly settlement (Yello, zähler.). A user choice between "bill now" and the yearly settlement (Rabot). Always an immediate bill (YASNO). Electro Depo's per-contract model sits across all three.
3. **Who carries the reading to the supplier.** Suppliers own the channel (Yello, Rabot, YASNO). The independent services either don't deliver at all (zähler.) or deliver unclearly (Wechselpilot). No one combines "independent" with "delivered, with status", which is exactly our hybrid model (direct for connected suppliers, ready-to-send confirmation for the rest).

## Three open questions for the PM

1. **What leads the home screen for Abschlag contracts: "next Abschlag on 1 Jan" or "forecast: +122 € back-payment"?** The brief asks for "what to pay, by when, and the status". zähler. shows the forecast is the number people care about, yet that's not what they pay this month. We need one answer to put at the top and one supporting figure.
2. **What may we call "accepted" for non-connected suppliers?** "Mark as submitted" is the user's own claim, and the supplier stays silent. Do we show a softer state such as "Submitted by you, not yet confirmed by the supplier", and for how long before nudging? Also, what processing time do we simulate for connected suppliers? Yello's real-world wait is hours.
3. **Who is the English-default UI for?** All five competitors are single-language for their home market, and only Yello's app also lists English. English-first is a differentiator for expats in Germany, but the audience in the brief (25–65 owners and tenants) is mostly German-speaking. Should German be the default on first visit based on browser locale, with English as a choice?

## Caveats

- Everything is desk research plus public pages. No logged-in screen was seen, and logged-in cells rely on the company's own descriptions, store listings and reviews.
- The zähler. screenshots use its built-in example data, and the test reading was entered only in that local demo.
- Store ratings seen 5 Dec 2026, for context: Yello iOS 4.6 (12,360). Rabot iOS 4.5 (3,638). Wechselpilot Trustpilot 4.6 (9,475). YASNO iOS UA 4.9 (27k).
- For YASNO, two claims in 03 (consumption shown before saving, reading source shown in history) could not be re-verified this time. Their source page returned HTTP 503.

## Screenshots (research/screens/, captured 5 Dec 2026, 1280 px)

| File | What it shows |
|---|---|
| `04-yello-app-page.png` | Yello app marketing page with the app mock-up |
| `04-yello-faq-zaehlerstand.png` | Yello "Zählerstand" help: app, Mein Yello, contact form |
| `04-yello-contact-form-reading.png` | Yello no-login reading form (Vertragsnummer, meter type, meter number, reading) |
| `04-rabot-app-page.png` | Rabot Energy app marketing page |
| `04-rabot-faq-zaehlerstand.png` | Rabot FAQ "Wie kann ich meinen Zählerstand mitteilen?" |
| `04-zaehler-first-screen.png` | zähler. first visit, empty state |
| `04-zaehler-example-overview.png` | zähler. main view with example data |
| `04-zaehler-reading-form.png` | zähler. "Zählerstand erfassen" sheet |
| `04-zaehler-plausibility-warning.png` | zähler. warning for a reading lower than the last one |
| `04-zaehler-after-save.png` | zähler. after saving: updated forecast and toast |
| `04-wechselpilot-home.png` | Wechselpilot public homepage |
| `04-wechselpilot-faq-zaehlerstand.png` | Wechselpilot FAQ "Wie übermittle ich meine Zählerstände richtig?" |
| `04-yasno-indicators-form.png` | YASNO public reading form (address or account number) |

<!-- Sources -->
[y-faq-app]: https://www.yello.de/service/faq/app-und-kundenportal/
[y-faq-z]: https://www.yello.de/service/faq/zaehlerstand/
[y-ios]: https://apps.apple.com/de/app/yello-app-dein-energie-check/id1019478181
[y-rev]: https://justuseapp.com/de/app/1019478181/yello-app-dein-energie-check/reviews
[r-app]: https://www.rabot.energy/rabot-app/
[r-faq]: https://www.rabot.energy/fragen-antworten/
[r-ios]: https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB
[z-src]: https://github.com/gedachtgemacht/zaehler/blob/main/index.html
[z-readme]: https://github.com/gedachtgemacht/zaehler#readme
[w-portal]: https://wechselpilot.com/magazin/wechselpilot-kundenportal
[w-press]: https://wechselpilot.com/presse/neues-kundenportal
[w-faq]: https://www.wechselpilot.com/faq/wie-uebermittle-ich-meine-zaehlerstaende-richtig/
[w-tp]: https://at.trustpilot.com/review/www.wechselpilot.com?page=10
[w-home]: https://wechselpilot.com/
[ya-how]: https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu
[ya-ios]: https://apps.apple.com/ua/app/yasno-mobile/id6446357858
[ya-ios-us]: https://apps.apple.com/us/app/yasno-mobile/id6446357858
[ya-inf]: https://kiev.informator.ua/uk/osobistiy-kabinet-ta-zastosunok-yasno-zlamalisya-kiyani-skarzhatsya-shcho-peredati-pokazniki-nemozhlivo
[s-y-app]: ../screens/04-yello-app-page.png
[s-y-faq]: ../screens/04-yello-faq-zaehlerstand.png
[s-y-form]: ../screens/04-yello-contact-form-reading.png
[s-r-app]: ../screens/04-rabot-app-page.png
[s-r-faq]: ../screens/04-rabot-faq-zaehlerstand.png
[s-z-first]: ../screens/04-zaehler-first-screen.png
[s-z-over]: ../screens/04-zaehler-example-overview.png
[s-z-form]: ../screens/04-zaehler-reading-form.png
[s-z-warn]: ../screens/04-zaehler-plausibility-warning.png
[s-z-saved]: ../screens/04-zaehler-after-save.png
[s-w-home]: ../screens/04-wechselpilot-home.png
[s-w-faq]: ../screens/04-wechselpilot-faq-zaehlerstand.png
[s-ya-form]: ../screens/04-yasno-indicators-form.png
