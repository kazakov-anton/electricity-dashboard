# 03 — Competitors

Desk research, 4 Dec 2026. Scope from [`CLAUDE.md`](../../CLAUDE.md): an independent personal account for German household electricity customers. Its key task is to submit a meter reading and then know the amount due.

- **HARD:** the same product, for the same audience, in Germany.
- **SOFT:** a different product that solves the same core task.
- **ASPIRATIONAL:** the best solution to the task anywhere, including outside Germany.

Each group had at most five entries in the initial scan; H6 Ostrom was added later (10 Dec 2026) as a requested Germany-market competitor. "Without login" lists only what the sources confirm. Where a source was older, unclear or contradicted another, the entry says so. Everything here is desk research; nothing was tested hands-on with a real account (see "Open questions" at the end).

## Overview

| # | Company | Group | Why it's here (short) | Key thing without login |
|---|---|---|---|---|
| H1 | Rabot Energy (app) | HARD | Digital German supplier where each monthly reading can produce a bill for actual use, and the Abschlag is adjusted in the app | FAQ and reading guide only |
| H2 | Yello App / Mein Yello | HARD | Strongest supplier app for our key task: scan the meter, then get a forecast and a suggested Abschlag | Contact form fallback for readings (contract number) |
| H3 | E.ON (Mein E.ON) | HARD | Market leader, so it sets what users expect | Reading submission form without registration |
| H4 | zähler. (gedachtgemacht) | HARD | Independent, no account, does almost exactly our Abschlag forecast | **Everything** (local-only web app) |
| H5 | AbschlagPilot | HARD | Independent German startup: AI meter photo plus a back-payment early warning | Live demo without sign-up |
| H6 | Ostrom | HARD | Digital German supplier with an English/German app: submit readings, track consumption vs. monthly deposit, adjust deposit, download invoices | Public website, help center, and App Store screenshots; meter-reading form only if no app access (linked in help) |
| S1 | Finanzguru | SOFT | Banking app that finds the electricity contract and Abschlag on its own | Marketing pages only |
| S2 | Wechselpilot | SOFT | Switching service that also collects readings and documents | Savings calculator (postcode, household size) |
| S3 | Tibber (+ Pulse) | SOFT | Answers "why so high?" with live consumption and price data | Marketing and support pages only |
| S4 | Störungsauskunft.de | SOFT | National outage portal, the reference for our post-MVP outage feature | **Everything**: map, postcode pages, planned work, hotline |
| A1 | Octopus Energy (UK) | ASPIRATIONAL | Best-known example of a fast reading → bill loop, with friendly copy | Help guides; readings by email photo |
| A2 | Wise | ASPIRATIONAL | Benchmark for showing every fee upfront and tracking status | Full price calculator with fee breakdown |
| A3 | Monzo | ASPIRATIONAL | Benchmark for "what's due, when, and is it covered?" | Nothing (app only) |
| A4 | YASNO (Ukraine) | ASPIRATIONAL | A supplier app that does the whole job: reading → bill at once → one-click pay, plus outage schedules by address | Reading form by address or account number; voice line with spoken confirmation |
| A5 | monobank: utilities ("Комуналка") (Ukraine) | ASPIRATIONAL | A bank app where the address pre-fills providers and meter fields, and readings and payment happen in one step | Nothing (app only) |

---

## HARD: same product, same audience, Germany

### H1. Rabot Energy: Rabot Energy app
- **Group:** HARD (a supplier app, but it covers both of our billing models in one contract)
- **Why:** A digital German supplier known for dynamic tariffs, with the app as the main channel. Customers without a smart meter submit a **reading once a month** in the app, and **with each reading they can choose to be billed right away** for that month's actual use. If they do nothing, the default is a yearly settlement after 12 full months (*Gutschrift* or *Nachzahlung*). The Abschlag can be changed at any time in the app. With a smart meter, consumption and cost show in 15-minute steps and readings are no longer needed. It is also sold through CHECK24, whose customers sign up to the app with a CHECK24 alias email.
- **What we can learn:**
  - **Both billing models in one contract:** "Bill me now" per reading on top of the yearly settlement default. It's a working version of our Abschlag-vs-monthly-bill split, and it shows the two models can sit side by side for one user.
  - **Form rules said plainly:** "only the digits before the comma", "higher than your last reading", "possible from the second month", plus a **progress bar until the next reading is due**. That progress bar is a calm way to show our due window.
  - **The starting reading comes from the grid operator**, so the user never enters it. We should pre-fill whatever the supplier or Netzbetreiber already knows.
  - **Gaps we can fill:** the sources say nothing about a confirmation after submitting. App Store reviewers say submitted readings stopped showing in the app, and version 6.76.0 (Nov 2026) only now "explains more clearly that your reading is saved". This is exactly the gap our "Was my reading accepted?" status fills. Unusual-usage alerts and detailed charts need a smart meter, so manual-reading customers get the least explanation.
- **Without login:** the FAQ and the magazine guide to reading the meter. The app and the Kundenportal need a customer account (the app download is free, but no features for non-customers were found).
- Sources: [Rabot Energy app](https://www.rabot.energy/rabot-app/), [Rabot FAQ](https://www.rabot.energy/fragen-antworten/), [Rabot: Stromzähler ablesen](https://www.rabot.energy/magazin/stromzaehler-ablesen/), [App Store listing and reviews](https://apps.apple.com/de/app/rabot-energy/id1628796714?l=en-GB), [inexogy: Rabot app and smart meter](https://www.inexogy.com/blog/rabot-energy-app/). The FAQ names the reading entry in two places ("Auswertungen" and "Zählerstand mitteilen"), and one answer says changing a dynamic Abschlag needs a smart meter while another says "at any time"; the app may have changed between FAQ updates.

### H2. Yello: Yello App and Mein Yello
- **Group:** HARD (a supplier portal, but it delivers our key task end to end)
- **Why:** This is the benchmark among German supplier apps. **"Zählerstand scannen"** reads the meter from the camera (with a flashlight for dark basements). After each scan it recalculates the forecast, shows the expected **credit or back-payment**, and suggests an **ideal Abschlag** you can apply right away. It also has an opt-in reading reminder.
- **What we can learn:**
  - The full loop (scan → forecast → one-tap Abschlag change) is the core of our flow. We need to match it and make it work with any supplier.
  - Small helpers lower anxiety: "only the digits before the comma", "make sure it's your meter, not your neighbour's". These belong in our reading form as inline hints.
  - A gap we can fill: the FAQ says nothing about a submission confirmation, which is exactly our "Was my reading accepted?" question.
  - Yello asks for a reading only once a year but recommends every 90 days. Our "monthly in one minute" promise needs a reason to come back each month, which is the forecast.
- **Without login:** a contact form for readings that only needs the **contract number**, presented as a fallback. FAQs and reading tips are public. The app and Mein Yello need a myEnergyKey (registration with email and postcode).
- Sources: [Yello: Zählerstand mitteilen](https://www.yello.de/service/faq/zaehlerstand/), [Yello App](https://www.yello.de/yello-app/), [App Store listing](https://apps.apple.com/de/app/yello-app-dein-energie-check/id1019478181).

### H3. E.ON: Mein E.ON
- **Group:** HARD
- **Why:** Germany's largest supplier, so for many users this portal *is* what "submitting a reading" means. Readings go through "Mein E.ON → Mein Zählerstand", and there's also a **public form without registration**.
- **What we can learn:**
  - The no-login form needs **Vertragskontonummer, Zählernummer, Ablesedatum, Zählerstand**. That's the minimum identifier set our "non-connected supplier" confirmation (PDF/email) must include.
  - Vattenfall runs the same pattern (reading via the link in the reading request, with or without registration; reportedly only contract account + postcode needed). A no-login reading path is normal in Germany, so ours must be at least as easy.
- **Without login:** reading submission form (fields above); a phone line is also reported.
- Sources: [E.ON: Zählerstand online](https://www.eon.de/frag-eon/themen/service/fragen/zaehlerstand-online/) (blocked our fetch; details from search snippets), [energiemarie: E.ON Zählerstand](https://energiemarie.de/stromanbieter/eon/zaehlerstand), [Vattenfall: Zählerstand ablesen](https://www.vattenfall.de/magazin-wissen/magazin/zaehlerstand-ablesen), [monsterdealz: Vattenfall Login](https://www.monsterdealz.de/magazin/vattenfall-login).

### H4. zähler. (gedachtgemacht)
- **Group:** HARD
- **Why:** A small open-source web app (AGPL-3.0) that does almost exactly our Abschlag forecast with no account at all. You enter a reading each month, and it projects the year and says whether the Abschlag will cover it.
- **What we can learn (very specific):**
  - **Traffic-light verdict:** *reicht / knapp / reicht nicht* (enough / tight / not enough), at up to 3%, up to 12% and above 12% deviation. This is a simple, calm answer to "will I have to pay more?".
  - **Show a range, not false precision:** the uncertainty is about ±30% early in the year and narrows over time, and the estimate is explicitly flagged as rough below 10% of the year. This fits our "explain every number" principle.
  - **Seasonal weighting** with a household profile for electricity, blended with last year when under 15% of the year has passed.
  - Plausibility checks (drop or jump), optional meter photo and note, mid-year price changes calculated to the day, meter swaps, `.ics` reminders, CSV export for German Excel.
  - Its weaknesses are our opportunity: data lives only in the browser (clearing it loses everything), there's no delivery to suppliers, no payments, and no multi-device use.
- **Without login:** everything, since no account exists. Hosted demo: [zaehler.gedachtgemacht.app](https://zaehler.gedachtgemacht.app).
- Source: [GitHub: gedachtgemacht/zaehler](https://github.com/gedachtgemacht/zaehler).

### H5. AbschlagPilot
- **Group:** HARD (early-stage beta)
- **Why:** An independent German product aimed at the same pain: AI reading of meter photos, then a day-by-day "back-payment watchdog" checking whether the Abschlag covers actual use. It's aimed at households whose old Abschlag no longer fits (balcony solar, heat pump, dynamic tariff).
- **What we can learn:**
  - **Weather-adjusted forecasts** (heating degree days from Open-Meteo) make "why is it higher?" much more convincing.
  - **Trust is fragile:** forum users called it an "over-engineered comparison portal on commission" and criticised data collection. If we ever earn from switching, we must say so openly, and "your data stays yours" must show in the UI.
  - Passkey login, magic links and no tracking cookies are good defaults for a calm, trustworthy product.
- **Without login:** a **live demo without registration**. Full accounts are invite-only during the beta.
- Source: [Akkudoktor forum post, 2 Oct 2026](https://akkudoktor.net/t/eigenentwicklung-abschlagpilot-zaehlerstaende-per-ki-foto-witterungsbereinigte-abschlags-prognose-home-assistant-api/41802). No pricing is published.

### H6. Ostrom: Ostrom app
- **Group:** HARD (a digital German electricity supplier; app-first, English- and German-speaking customers in Germany)
- **Why:** Ostrom is a digital green-electricity supplier in Germany with a monthly-cancellable contract and a strong self-service mobile app (iOS/Android, EN/DE). It is relevant because it targets the same Germany household audience, offers the app in English (rare in this market), and makes the key routine self-serve: submit meter readings, see monthly consumption vs. monthly payments, adjust the monthly deposit, and view/download invoices.
- **What we can learn:**
  - **Reading entry is simple and contextual:** "Home → Add meter reading" in the app; the app asks for the correct date and reminds users that new-contract readings are only possible from the delivery start date. A public fallback form exists when there is no app access, and users get a confirmation email after submitting via that form.
  - **Honest "no action needed" for smart meters:** if Ostrom receives smart-meter data, manual readings are no longer needed and the "Add meter reading" option disappears; Ostrom explains that it receives a monthly reading from the metering point operator automatically.
  - **Plausibility and error handling:** unusually high/low readings trigger an automatic plausibility check/manual review ("You do not need to do anything"). If a user cannot submit, the help explains common reasons (app not up to date, supply not started, plausibility check). Wrong readings are corrected via chat/contact with incorrect/correct value + date.
  - **Deposit control is the "amount due" lever:** users can adjust the monthly deposit in-app (for SimplyFair/SimplyFair12/SimplyFair24/SimplyDynamic Monthly; SimplyDynamic is billed monthly with no deposit). This is a practical answer to "am I paying the right amount?" but it is deposit-centric, not a transparent "accepted by supplier" reading status.
  - **Status transparency gap remains:** public sources confirm submit/view readings and a confirmation email for the no-app form, but no public evidence of a named supplier-acceptance lifecycle for in-app readings (e.g. sent → accepted/rejected). This is the same gap Electro Depo targets.
  - **Bilingual EN/DE is a real differentiator:** Ostrom's product and app are explicitly available in English and German, useful evidence for our EN-default/DE-second decision.
- **Without login:** marketing site and app feature pages (EN/DE), full help center articles, App Store / Play Store listings with public mobile screenshots. Submitting a reading normally requires the app (logged-in); a no-app web form is available via help ("No access to the app? You can also use this form…") and sends a confirmation email.
- Sources: [Ostrom app page](https://www.ostrom.de/en/app), [Ostrom help: What can I do in the Ostrom App?](https://support.ostrom.de/en/articles/15070382-step-by-step-what-can-i-do-in-the-ostrom-app), [How do I submit my meter reading?](https://support.ostrom.de/en/articles/14959199-how-do-i-submit-my-meter-reading), [Why can't I see "Add meter reading"?](https://support.ostrom.de/en/articles/10941174-why-can-t-i-see-the-add-meter-reading-option-in-the-ostrom-app), [I cannot submit my meter reading](https://support.ostrom.de/en/articles/8140458-i-cannot-submit-my-meter-reading-what-should-i-do), [App Store listing](https://apps.apple.com/in/app/ostrom-energy-smart-green/id1566216511), [Play Store listing](https://play.google.com/store/apps/details?hl=en&id=com.ostrommobile).

---

## SOFT: different product, same core task

### S1. Finanzguru
- **Group:** SOFT
- **Why:** A banking/budgeting app. It finds the electricity contract and its monthly Abschlag **from bank transactions alone**, with no manual setup, and keeps them in a contract folder with amount and interval.
- **What we can learn:**
  - **Zero-entry onboarding:** detecting the supplier, Abschlag and payment day from the bank feed (PSD2) could fill most of our setup and payment status.
  - **The trap to avoid:** it judges the price from the Abschlag alone, and users criticise this because the Abschlag says nothing about real cost. Our forecast from readings is exactly what fixes this.
  - The "Vertragswecker" (cancellation-deadline reminder) shows that well-timed reminders are valued.
- **Without login:** marketing and help pages only. All features need an account and linked bank accounts. The basic tier is free; Plus is €2.99/month.
- Sources: [Finanzguru App](https://finanzguru.de/finanzwissen/finanzguru-app), [App Store](https://apps.apple.com/de/app/finanzguru-konten-vertr%C3%A4ge/id1214803607), [finanzwissen.de test](https://finanzwissen.de/erfahrungen/finanzguru).

### S2. Wechselpilot
- **Group:** SOFT
- **Why:** An automatic switching service. Its customer portal also collects **meter readings** (with an automatic email request before a switch) and documents, and shows savings.
- **What we can learn:**
  - Users of independent services expect the service to **pass readings on to suppliers**. A reviewer complained that Wechselpilot didn't, and the company said it was working on it. That supports our hybrid "send directly, or generate a ready-to-send confirmation" model.
  - Document upload with deadlines ("you have only two weeks to object to a price increase") is a pattern for handling price-change letters later.
  - Showing *time* saved, not just money, fits our one-minute goal.
- **Without login:** savings calculator (postcode and household size), magazine and FAQ, contact details. The portal (readings, meters, documents) needs a login.
- Sources: [Wechselpilot customer portal (updated 14 Sep 2026)](https://wechselpilot.com/magazin/wechselpilot-kundenportal), [Trustpilot reviews](https://at.trustpilot.com/review/www.wechselpilot.com?page=10), [Stiftung Warentest on switching services](https://www.test.de/gas-und-strom-wechselservice-test-5447465-0/).

### S3. Tibber (+ Pulse)
- **Group:** SOFT (a dynamic-tariff supplier with a hardware add-on)
- **Why:** It solves "understand my consumption and cost" with live data instead of manual readings. The Pulse reader on a digital meter streams usage to the app every few seconds, and it also works for **non-Tibber customers**. The analysis section shows consumption per day, month and year, estimated cost, and current and past prices.
- **What we can learn:**
  - Combining **price and consumption in one chart** is a strong answer to "why so high?". Price and usage have to be separated, which is our breakdown idea.
  - **State openly where the data comes from:** Tibber notes that live Pulse values can differ from billing readings. We need the same honesty when an estimate and an accepted reading differ.
  - Smart-meter and Pulse users don't need to submit readings, so our product must handle "nothing to do this month" as a calm, valid state.
- **Without login:** marketing and support articles only. Using the app and Pulse requires a Tibber account. No demo mode was found.
- Sources: [Tibber support: consumption](https://support.tibber.com/hc/en-us/articles/48143836792849-Understanding-your-energy-consumption), [ComputerBase Pulse test](https://www.computerbase.de/2022-12/tibber-pulse-test-stromverbrauch-zaehler/), [ZfK on Pulse](https://www.zfk.de/digitalisierung/smart-city-energy/tibber-pulse-stromtracker-preis).

### S4. Störungsauskunft.de
- **Group:** SOFT (a reference for the post-MVP outage feature)
- **Why:** The shared outage portal where German grid operators publish faults. It covers electricity, gas, water and heating, with a national map, postcode search, and pages per postcode. Planned maintenance appears to be listed too, based on a third-party aggregator that uses it as its source.
- **What we can learn:**
  - **Where the information comes from is shown in the icon** (operator-confirmed vs user-reported). This is a simple trust signal we should reuse.
  - Each operator-confirmed outage shows **cause and expected end time**, and every postcode page names the **responsible grid operator and its hotline**. That's the minimum content for our outage card.
  - It's a likely data source or partner for our outage feature, instead of scraping each grid operator.
- **Without login:** everything (map, search, postcode pages, reporting an outage). No app was found.
- Sources: [störungsauskunft.de](https://xn--strungsauskunft-9sb.de/), [PC-WELT article](https://www.pcwelt.de/article/1487211/storungsauskunft-de-wo-warum-und-wie-lange-der-strom-ausfallt.html), [stromausfallheute.com](https://stromausfallheute.com/).

---

## ASPIRATIONAL: best-in-class, any market

### A1. Octopus Energy (UK, Kraken platform)
- **Group:** ASPIRATIONAL
- **Why:** The best-known example of a fast reading → bill loop. You submit a reading through the monthly reminder email, the account, or the app (with camera scan), and a third-party guide reports a **bill within ~48 hours**. The app home screen shows balance, recent usage, tariff and messages. The tone is warm and plain throughout.
- **What we can learn:**
  - **Submit straight from the reminder email:** the fastest path to "done in a minute".
  - **A meter-type picker** ("What type of meter do I have?") before the instructions, which helps with our single-rate vs 2-zone vs 3-zone forms.
  - **Explain the shock bill:** their help content plainly explains why a bill can jump (estimates catching up, or a mistyped reading). Our "why is it higher?" should cover these causes too.
  - Light gamification ("spin a wheel for Octopoints" after each reading) rewards the routine. Use it sparingly given our calm tone.
  - Octopus Germany uses the same platform but is thinner in Germany: Abschlag is set manually, and there's no public calculator or no-login reading.
- **Without login:** all help guides by meter type, and **readings by email** (typed or photo). The online reading page and the usage charts need the account.
- Sources: [Octopus: How do I read my meter?](https://octopus.energy/help-and-faqs/articles/how-do-i-read-my-meter/), [Octopus: Reading your bill](https://octopus.energy/blog/statement-questions/), [App walkthrough (3rd party)](https://switchtooctopus.co.uk/docs/the-octopus-app/app-walkthrough/), [Octopus DE: Abschlag FAQ](https://octopusenergy.de/faq/abschlag/wie-hoch-ist-mein-monatlicher-abschlag).

### A2. Wise
- **Group:** ASPIRATIONAL (payments, outside energy)
- **Why:** The benchmark for **showing every part of the price before you pay** and for **status after paying**. The calculator shows "You send / Recipient gets", the fee split into parts, the rate and the expected arrival time. After sending, a tracker shows where the money is.
- **What we can learn:**
  - A **breakdown before you commit** (Grundpreis + Arbeitspreis × kWh + days = amount) is how we "explain every number".
  - **Step-by-step payment status** ("initiated → with the bank → received by the supplier") answers "Did my payment go through?" the same way we answer "Was my reading accepted?".
  - It's honest about uncertainty ("we can't guarantee the rate in volatile periods"), which fits our forecast ranges.
- **Without login:** the full price calculator with fee breakdown and delivery estimate. Tracking needs an account.
- Sources: [Wise large amounts / fee comparison](https://wise.com/us/large-amounts/), [Wise send money online](https://wise.com/au/send-money/send-money-online).

### A3. Monzo
- **Group:** ASPIRATIONAL (banking, outside energy)
- **Why:** The benchmark for answering "what's due, when, and is it covered?" calmly. Tomorrow's Direct Debits appear at the top of the feed (including Monday bills seen at the weekend). A **Bills Pot** sets money aside and pays bills automatically, there are alerts when a Direct Debit goes up or down, and a failed payment shows a **visible automatic retry** (2 pm) plus a manual retry.
- **What we can learn:**
  - **Upcoming payment at the top** of the home screen, with "covered by direct debit on the 3rd" as a calm status.
  - **Tell the user when the Abschlag changes**, which maps to a Direct Debit amount change.
  - **Failure is a state with a next step** (retry shown, user can act) and never a dead end, which matches our "forgiving" principle.
  - A Bills Calendar (by date) exists, but it's documented only on Monzo's Ireland help pages, so the UK rollout is unclear.
- **Without login:** nothing. It's an app-only bank, with public help pages and blog only.
- Sources: [Monzo: managing bills](https://monzo.com/blog/2018/08/08/making-bills-easier-to-manage), [Bills Pots](https://monzo.com/blog/2019/09/26/introducing-salary-sorter-and-bills-pots), [Bills Calendar (IE)](https://monzo.com/ie/help/managing-money/help-add-bills).

### A4. YASNO (Ukraine, DTEK group supplier)
- **Group:** ASPIRATIONAL
- **Why:** The closest real-world match to our whole MVP plus outages, used by millions of households. In the YASNO Mobile app and web account you submit a reading, **the bill is generated at once**, and you pay **in one click** (card, Apple Pay / Google Pay). There's consumption and payment history, **several personal accounts in one login**, and **outage schedules by address with push notifications**. The fixed submission window is the last 2 days of the month plus the first 3 of the next.
- **What we can learn:**
  - **Reading → bill → pay in one flow, with no waiting.** It's the clearest proof that our 60-second goal is realistic.
  - **Every reading shows where it came from:** the history shows whether the reading came from the customer or from the grid operator. This directly answers "was my reading accepted / which number is the bill based on?".
  - **Consumption is calculated the moment you enter the reading**, so the user sees the kWh before saving and spots a typo themselves.
  - **The confirmation is spoken aloud even on the phone line** ("readings accepted"). Every channel ends in an explicit status, which is our "always confirm" principle.
  - **The no-login form by address shows a masked account number** ("is this your account?") before you enter the reading. It's a neat privacy-safe confirmation of identity.
  - **Multi-account and outages by address** are both in our post-MVP plan, and YASNO shows they belong in the same app as billing. Third-party tools built on its outage data (Telegram bots, widgets, Home Assistant) show what people want: alerts only when the schedule changes, a 2-day timeline, and "minutes until the next outage".
  - **Channel risk:** YASNO stopped accepting readings through banking apps (around 2025). Third-party channels can lose access, which is why our hybrid model needs a fallback for each supplier.
- **Without login:** the reading form at `yasno.ua/indicators` (by address or account number), the phone line (IVR) with spoken confirmation, and chat bots (Viber/Telegram, account number). The account, app, payments and history need a login. Outage schedules are published openly on the website, and push alerts need the app.
- Sources: [YASNO: how to submit readings](https://yasno.ua/news/yak_peredavaty_pokazannya_za_elektroenerghiyu), [YASNO Mobile: top functions](https://www.kyiv.yasno.com.ua/news/all_news/mobile_functions), [YASNO: outage notifications in the app](https://yasno.com.ua/news/b2c_news/notifications-of-actual-power-outages-are-available-in-yasno-mobile), [Banking apps no longer accept readings (studlib)](https://studlib.org.ua/zhyttya/bankivski-servisy-bilshe-ne-pryjmayut-pokaznyky-lichylnykiv-u-yasno-poyasnyly-kyyanam-yak-diyaty/), [yasno-outage-bot](https://github.com/Avidei/yasno-outage-bot), [dazhboh widget](https://github.com/chuuuk/dazhboh).

### A5. monobank: utilities section ("Комунальні послуги", known as "Комуналка") (Ukraine)
- **Group:** ASPIRATIONAL (a bank app, outside energy)
- **Why:** Ukraine's best-known app-only bank turns paying all home utilities into a single screen. You enter an **address once**, and the providers and **meter fields fill in automatically**. You tick the providers, enter readings where needed, and pay in one step. Receipts appear in the app once the provider issues the bill, and payments show in the normal transaction feed. You can add **other addresses** (e.g. a parent's flat).
- **What we can learn:**
  - **The address is the starting point:** one input reveals all your providers and meters. For us, the address (plus supplier and meter number) should drive setup instead of a long form.
  - **Readings and payment in one action** for the user, even though they're separate operations behind the scenes. It's the most compact version of our key task.
  - **Several addresses in one account** is a proven pattern for people who look after a parent's home or a holiday home (our post-MVP multi-account).
  - **Optional means optional:** older reviews complained the app forced meter readings before paying gas, though the step could be skipped when setting up the template. Our reading step must never block payment.
  - **The dependency risk:** YASNO, Kyiv's largest electricity supplier, stopped accepting readings through banking apps (around 2025), so bank apps may still take payments but no longer readings for some suppliers. An independent app's reading channel is only as reliable as the supplier's cooperation. This supports our hybrid "direct, or ready-to-send confirmation" model.
- **Without login:** nothing. It's an app-only bank and the utilities section needs an account. Even the official feature description is thin; details come from guides and reviews.
- Sources: [rates.fm: paying utilities via monobank](https://rates.fm/ua-uk/banks/oplata-komunalnih-poslug-cherez-monobank/), [minfin.com.ua review (≈2020)](https://minfin.com.ua/ua/company/monobank/review/183897/), [Banking apps no longer accept YASNO readings (studlib)](https://studlib.org.ua/zhyttya/bankivski-servisy-bilshe-ne-pryjmayut-pokaznyky-lichylnykiv-u-yasno-poyasnyly-kyyanam-yak-diyaty/), [Wikipedia: monobank](https://en.wikipedia.org/wiki/Monobank).

---

## Takeaways for Electro Depo

1. **"Was my reading accepted?" is an open gap in Germany.** No German competitor we looked at makes acceptance by the supplier visible. Our status `Sent → Accepted / Rejected + fix` is a real advantage (Yello, Wechselpilot). YASNO shows how it looks done well: an immediate bill, the source shown for each reading, and a spoken confirmation even on the phone.
2. **The forecast is the reason to come back each month.** Scan → forecast → suggested Abschlag (Yello, zähler.) is now expected. We add: it works with any supplier, shows a range instead of false precision, and gives a traffic-light verdict (zähler.).
3. **Explain changes in euros by cause:** kWh, price, days and weather/season, with price and usage separated (Tibber).
4. **A no-login path is normal in Germany** (E.ON, Vattenfall, Yello). Our confirmation for non-connected suppliers must include Vertragskonto, Zählernummer, date and reading.
5. **Payment status works like a bank's:** what's due, when, how it's covered, alerts when amounts change, and failures with a retry (Monzo, Wise).
6. **Trust is our position.** Independent tools are suspected of earning from switching (AbschlagPilot, Finanzguru). Be open about how we make money, use privacy-first defaults, and keep switching optional.
7. **Low-effort reading capture:** camera scan with hints (Yello), submitting from the reminder (Octopus), a fixed monthly window and consumption shown before saving (YASNO), and the address pre-filling providers and meters (monobank).
8. **Third-party reading channels can be cut off.** YASNO stopped accepting readings through banking apps. An independent app needs a fallback for each supplier, which our ready-to-send confirmation provides.

## Open questions / next research steps

- Test hands-on with real or demo accounts: the Yello and Rabot Energy apps, and the zähler. and AbschlagPilot demos. Capture screens into `research/screens/`.
- Confirm whether any German supplier shows an explicit "reading accepted" status (the FAQs don't mention one).
- Check whether Störungsauskunft.de offers an API or data partnership for planned outages.
- Check the business model and pricing of AbschlagPilot (are forecasts tied to switching offers?).
