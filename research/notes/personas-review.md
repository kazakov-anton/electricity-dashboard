# Personas and JTBD: critical review

**Date:** 11 Dec 2026.
**Reviewed:** [`personas.md`](../../personas.md) and [`jtbd.md`](../../jtbd.md) (versions in commit 892735b, including the JTBD matrix and the persona names).
**Checked against:** [`research/research.md`](../research.md) (version with the Ostrom section of 10 Dec 2026) and the brief ([`CLAUDE.md`](../../CLAUDE.md)). Nothing new was searched.

## Status definitions

| Status | Meaning |
|---|---|
| **Confirmed by research** | research.md states this fact and gives a source (a review, a competitor page, a store listing or a screenshot). The statement claims no more than the source shows. |
| **Hypothesis** | An inference from research facts, or a brief requirement, that no user evidence supports. This includes every jump from "a competitor builds X" to "users need X". It also includes items already marked `[?]`. |
| **Fabricated** | No basis in research.md or in the brief. The statement was made up (sometimes on purpose, as mock data). |

**Three general problems found**
1. **The segmentation mirrors competitor products, not observed people.** The Confirmer = supplier apps (Yello, Rabot), The Delegator = Wechselpilot, The Pay-per-reading customer = Rabot "direkt abrechnen" + YASNO. research.md has no data about real users' behaviour. So each persona's *existence as a segment* is a hypothesis.
2. **"Not addressed by competitors" often means "not seen".** research.md marks the logged-in screens of Yello, Rabot, Wechselpilot, YASNO and Ostrom as **access restricted** (§ Matrix, axis 1 and 3; § Open / unverified). Several "No" verdicts in the JTBD matrix rest on absence of evidence.
3. **The user evidence is thin and used more than once.** All user voice comes from 4 sources: one Yello review fragment (through the aggregator justuseapp), a summary of Rabot App Store reviews, a summary of Wechselpilot Trustpilot reviews, and one Ukrainian news report (informator.ua). The number of complaints is unknown. The store ratings are high (Yello 4.6, Rabot 4.5, Wechselpilot 4.6; § Matrix caveats), so these pains may affect only a small group of users.

---

## 1. Status of each statement

### personas.md

| # | Section | Statement | Status | Basis / comment |
|---|---|---|---|---|
| P1 | All personas | Names, ages and genders: Lena Fischer (34, she), Thomas Berger (52, he), Mira Schumann (29, she) | **Fabricated** | The file says so ("mock persona profile values"). The pronouns in the text also come only from the invented names. |
| P2 | How to read | People are segmented into these 3 behaviour groups | **Hypothesis** | The groups are derived from 3 types of competitor product, not from observed users (general problem 1). |
| P3 | Confirmer, Context | Is on an Abschlag + yearly settlement contract | **Hypothesis** | That this is the usual German model is a brief statement (§3). research.md shows the model at Yello, Rabot and zähler., but has no data on users. |
| P4 | Confirmer, Context | Enters the reading in a supplier app or portal (Yello, Rabot) or in zähler. | **Confirmed by research** | The channels exist (§ Matrix, axis 2). Note: zähler. has no user data, and its screenshots use demo data (§ Matrix caveats). |
| P5 | Confirmer, Context | The Abschlag is debited automatically; the reading is her only regular action | **Hypothesis** | Rabot debits in the 1st week (§ Matrix, axis 3). "Only regular action" has no source. |
| P6 | Confirmer, Context | "Many active users with high ratings" | **Hypothesis** | The ratings are confirmed (§ Matrix caveats). That those users behave like The Confirmer is an inference. |
| P7 | Confirmer, Jobs 1 and 3 | Submit quickly and correctly; know if the Abschlag is enough | **Hypothesis** | Company view only (§ Market pattern 2). The file says this itself. |
| P8 | Confirmer, Job 2 | Know that the supplier received and accepted the reading | **Confirmed by research** | Yello review fragment, Rabot and Wechselpilot review summaries (§ Matrix, axis 4; § Market pattern 3). Weak: few sources, count unknown. |
| P9 | Confirmer, Pain | Status after submission is unclear ("Daten werden verarbeitet" for hours) | **Confirmed by research** | Yello review (§ Matrix, axis 4). |
| P10 | Confirmer, Pain | Readings disappear (Rabot) | **Confirmed by research** | Rabot App Store reviews (§ Matrix, axis 4). |
| P11 | Confirmer, Pain | Implausible readings stop the forecast | **Hypothesis** | The Yello rule is a fact (§ Matrix, axis 4). That users feel it as a pain has no source. |
| P12 | Confirmer, Pain | The amount due is not clearly visible | **Hypothesis** | research.md says "not confirmed (access restricted)" (§ Matrix, axis 3). Not seen ≠ not visible. |
| P13 | Confirmer, Pain | The entry point is hard to find (Rabot FAQ names 2 places) | **Hypothesis** | The FAQ contradiction is a fact (§ Matrix, axis 2). No user reports that they could not find it. |
| P14 | Confirmer, Trust | Reassures: a clear "saved" message; Rabot made it "after the reviews" | **Hypothesis** | Rabot 6.76.0 is a fact (§ Matrix, axis 4). research.md does not say the change came because of the reviews, and no user says the message reassures. |
| P15 | Confirmer, Trust | Reassures: a toast with the result at once (zähler.); a spoken "accepted" (YASNO) | **Hypothesis** | Both features exist (§ Matrix, axis 4). Their effect on users is not measured. |
| P16 | Confirmer, Trust | Raises concern: open-ended "processing", a reading that disappears | **Confirmed by research** | Same reviews as P9–P10. |
| P17 | Confirmer, Trust | Raises concern: a warning with no next step | **Hypothesis** | From § Conclusions G4, which is itself a hypothesis. |
| P18 | Confirmer, Quote | "stundenlang 'Daten werden verarbeitet'" | **Confirmed by research** | Verbatim fragment in § Matrix, axis 4. The full review is `[?]`, and it comes from an aggregator. |
| P19 | Delegator, Context | Uses Wechselpilot, which collects readings across suppliers and handles supplier emails | **Confirmed by research** | Company view (§ Matrix selection table, axis 1). |
| P20 | Delegator, Context | Pays the service a fee | **Confirmed by research** | "Servicegebühr-Rechnung" (§ Matrix, axis 4). |
| P21 | Delegator, Jobs | Spend little time and money; submit once, in one place | **Hypothesis** | Company promises (§ Matrix, axis 1–2). The file says this itself. |
| P22 | Delegator, Pain | Does not know if the reading reaches the supplier | **Confirmed by research** | FAQ contradiction + Trustpilot summary (§ Matrix, axis 4). |
| P23 | Delegator, Pain | A refused reading means extra work (email a photo) | **Hypothesis** | The rule is a fact (§ Matrix, axis 2). No user reports it as a pain. |
| P24 | Delegator, Pain | The service shows no amount due | **Hypothesis** | The fact is confirmed (§ Matrix, axis 3). That he misses it is not. **Conflict:** the JTBD matrix gives `[?]` for The Delegator on J0 and J4, so the two files disagree. |
| P25 | Delegator, Pain | Strict input rules | **Hypothesis** | The rules are facts (§ Matrix, axis 2). No user evidence of pain. |
| P26 | Delegator, Trust | Reassures: proof that the service works for him | **Hypothesis** | Already marked `[?]` in the file. |
| P27 | Delegator, Trust | Raises concern: contradictory forwarding statements; readings not passed on | **Confirmed by research** | § Matrix, axis 4; § Conclusions G3. |
| P28 | Delegator, Quote | `[?]` | **Hypothesis** (gap) | Correctly marked. |
| P29 | Pay-per-reading, Context | In Germany, Rabot offers "direkt abrechnen" with a monthly invoice by email | **Confirmed by research** | § Matrix, axis 4. |
| P30 | Pay-per-reading, Context | A German customer group that is billed per reading and pays at once exists | **Hypothesis** | The behaviour is seen only at YASNO (Ukraine). The file marks this `[?]`. |
| P31 | Pay-per-reading, Jobs | Submit in the window; see the exact bill; pay at once | **Hypothesis** | YASNO and Rabot company view (§ Matrix, axis 1, 2, 4). |
| P32 | Pay-per-reading, Pain | The bill comes later than promised | **Confirmed by research** (Ukraine only) | informator.ua, Oct 2024 (§ Matrix, axis 4). This is a news report, not a review. Transfer to Germany is a hypothesis. |
| P33 | Pay-per-reading, Pain | The submission window is short; confirmation only by phone; identifiers needed | **Hypothesis** | All 3 are facts about YASNO and Yello (§ Matrix, axis 2 and 4). None is reported as a pain by users. |
| P34 | Pay-per-reading, Trust | Reassures: a bill at once, one-click payment, explicit "accepted" | **Hypothesis** | Company view (§ Matrix, axis 4). |
| P35 | Pay-per-reading, Trust | Raises concern: promised vs real timing | **Confirmed by research** (Ukraine only) | Same as P32. |
| P36 | Pay-per-reading, Quote | `[?]` | **Hypothesis** (gap) | Correctly marked. |
| P37 | Primary, reason 1 | The Confirmer does the key task itself | **Hypothesis** | It follows from the persona definition (P2), which is a hypothesis. |
| P38 | Primary, reason 2 | Strongest direct evidence; the only verbatim quote | **Confirmed by research** | True compared with the other 2 personas, but the evidence is still thin (general problem 3). |
| P39 | Primary, reason 3 | Abschlag + yearly settlement is the usual German model | **Hypothesis** | Brief §3 only. research.md has no market-share data. |
| P40 | Primary, reason 4 | "Was my reading accepted?" is a gap that no competitor closes | **Hypothesis** | § Market pattern 3 says "nobody shows clearly", but on public data only; logged-in screens were not seen. YASNO (phone) and Ostrom (email, no-app form) do confirm in some channels (§ Matrix, axis 4; § Ostrom, axis 4). |
| P41 | Secondary effect | The Delegator → honest "submitted by you, not confirmed" wording | **Hypothesis** | From § Patterns, Pattern E note and § Conclusions G3 (both hypotheses). |
| P42 | Open gaps | Demographics, market share, re-checking, support reasons, validation are `[?]` | **Confirmed by research** (as gaps) | research.md has no user research. Correctly marked. |

### jtbd.md

| # | Item | Statement | Status | Basis / comment |
|---|---|---|---|---|
| T1 | J0 | Hand over the reading and know at once what I owe | **Hypothesis** | The 2-step flow exists at all competitors (company view). No user said "I want to know at once what I owe". |
| T2 | J1 | Record the correct value the first time | **Hypothesis** | Company view (§ Market pattern 1). Strong market signal, but no user voice. |
| T3 | J2 | Be sure that the supplier received and accepted the reading | **Confirmed by research** | Reviews (§ Matrix, axis 4; § Market pattern 3). Weak base (general problem 3). |
| T4 | J3 | Understand a refusal and what to do next | **Hypothesis** | Company view; § Conclusions G4 is a hypothesis. |
| T5 | J4 | Know if the monthly advance covers real use | **Hypothesis** | Company view (§ Market pattern 2). |
| T6 | J5 | Pay the period's bill at once and on time | **Hypothesis** | Company view + a Ukrainian news report. No German evidence. |
| T7 | E1 | Feel sure that the reading is done | **Confirmed by research** | Same reviews as J2. It is the same evidence as T3, not a second, independent source. |
| T8 | E2 | Feel in control of costs before the settlement | **Hypothesis** | Marketing only. The file says "No review confirms this fear". |
| T9 | E3 | Trust the service that acts for me | **Confirmed by research** | Trustpilot summary "readings not passed on" (§ Matrix, axis 4). Weak base. |
| T10 | E4 | Believe the promised bill date | **Confirmed by research** (Ukraine only) | informator.ua (§ Matrix, axis 4). |
| T11 | Social jobs | `[?]` | **Hypothesis** (gap) | Correctly marked. |
| T12 | H1 | Manage parents' or a second home | **Hypothesis** | Brief §2 only. |
| T13 | H2 | Show the household that it is done | **Fabricated** | No source in research.md or in the brief. It is honestly listed under Hypotheses, but nothing supports it. |
| T14 | H3 | Understand why the amount is higher | **Hypothesis** | Brief §1 and §9 only. |
| T15 | H4 | Use a language I read well | **Hypothesis** | research.md marks G5 **data unverified**. |
| T16 | H5 | Know in time that the reading window is open | **Hypothesis** | The YASNO window is a fact; the need is not. |
| T17 | Matrix, scale | Scores 3 / 2 / 1 / `[?]` per persona | **Hypothesis** | The scale is our own method. It measures the type of evidence, not the importance for users. |
| T18 | Matrix, J0 × Confirmer = 3 | Supported by the Yello and Rabot reviews | **Hypothesis** | Those reviews are about the reading status (J2), not about "what I owe". The score 3 borrows J2's evidence. With only company view, J0 is a 2. |
| T19 | Matrix, J0 × Pay-per-reading = 3 | YASNO late charges | **Confirmed by research** (Ukraine only) | informator.ua. |
| T20 | Matrix, J2 COMPETITORS = "No" | No competitor shows supplier acceptance | **Hypothesis** | Public data only. YASNO confirms on the phone line; Ostrom confirms the no-app form by email. "Partly / not seen" is more accurate. |
| T21 | Matrix, E1 COMPETITORS = "No" | — | **Hypothesis** | Same reason as T20. |
| T22 | Matrix, J1 and J4 COMPETITORS = "Yes" | The market already does them | **Confirmed by research** | § Market pattern 1 and 2. |
| T23 | Matrix, J5 × Confirmer = 1 | The Abschlag is debited automatically | **Hypothesis** | A Rabot fact (§ Matrix, axis 3), generalized to all Confirmers. |
| T24 | Conclusion, MVP core | J2, E1, J0 | **Hypothesis** | J2 and E1 share one evidence base and one function, so the core really holds 2 independent jobs. J0 does not meet the "not addressed" rule (the file says this). The "not addressed" part rests on T20. |
| T25 | Conclusion, removal | Tips, charts, "Why is it higher?", payment methods, receipts | **Hypothesis** | Correctly called "candidates". The reason "The Confirmer pays by direct debit" is a generalization from Rabot (T23). |

**Count:** personas.md — 15 confirmed, 26 hypotheses, 1 fabricated (P1). jtbd.md — 6 confirmed (5 of them weak or Ukraine only), 18 hypotheses, 1 fabricated (H2).

---

## 2. Highest-risk assumptions

These statements drive design decisions, but their status is `[?]`, hypothesis or fabricated. They are ordered by how much of the design depends on them.

| # | Assumption | Status | Design decision that depends on it | Refs |
|---|---|---|---|---|
| R1 | No competitor confirms supplier acceptance, so this is our differentiator | Hypothesis | The whole status lifecycle (`Sent → Accepted / Rejected`) as the MVP core and the main market story | P40, T20, T21, T24 |
| R2 | A named, persistent status makes users stop checking again | Hypothesis (G1) | The status on the home card, the result screen and the history; the "≤ 60 s, no open question" success criterion | P14, P15; personas "Open gaps" |
| R3 | Users want to know what they owe **right after** the reading (J0), and know which figure should lead for Abschlag contracts | Hypothesis (score inflated by J2 evidence) | The home-card layout (Pattern A) and the result screen content; research.md says "which figure leads … needs validation" (G2) | T1, T18, P12 |
| R4 | The 3 behaviour segments exist in Germany, with The Confirmer as the main one | Hypothesis | Persona priority; the mock data (single-rate Abschlag apartment vs 2-zone monthly bill); what is built first | P2, P3, P30, P37, P39 |
| R5 | For non-connected suppliers, users will send the prepared PDF or email themselves and accept "submitted by you, not confirmed" | Hypothesis (G3) | The whole non-connected branch (Pattern E). The Delegator's job is "not deal with the supplier", which conflicts with "send it yourself" | P21, P41 |
| R6 | "Why is it higher?" is a real need (H3) | Hypothesis, brief only | A brief goal (§1) and success criterion (§9), but a removal candidate in jtbd.md | T14, T25 |
| R7 | The Confirmer pays by direct debit, so payment needs are small | Hypothesis | Reducing the payment methods and dropping receipts | T23, T25 |
| R8 | English as the default language serves the audience (H4) | Hypothesis, **data unverified** | The i18n default (brief §8) | T15 |
| R9 | Rejections need a concrete fix path (J3) | Hypothesis | The "Rejected — here's why and how to fix it" flow | T4, P17 |
| R10 | Names, ages, genders of the personas | Fabricated | Mock data and copy examples. Low risk if they stay mock values and are never cited as evidence | P1 |

---

## 3. Targeted questions for the most critical gaps

### Q1. After German customers submit a reading, what confirmation do they get today, and what do they do when there is none (check again, call or write to support, submit again)?
Closes: R1, R2 (and gives real data for J2/E1).

**Where to look**
- **App Store and Google Play reviews** of Yello, Rabot Energy, Ostrom, E.ON, Vattenfall and EnBW. Search the reviews for "Zählerstand", "nicht übermittelt", "nicht angekommen", "Bestätigung", "verarbeitet". Count the complaints, and note the dates and app versions.
- **Trustpilot** pages of the same suppliers and of Wechselpilot (same search terms).
- **Competitor help pages:** Ostrom, Rabot and Yello FAQ entries such as "Ich kann meinen Zählerstand nicht übermitteln" or "Wurde mein Zählerstand übernommen?". The existence of such an entry is a sign of support volume.
- **Forums:** gutefrage.net, Reddit r/germany and r/Finanzen, finanzfrage.net (threads like "Zählerstand übermittelt, keine Bestätigung").
- **research.md:** § Matrix, axis 4 and § Ostrom, axis 4 already list what each competitor confirms; start there. The own-account captures (§ Screens, E.ON "Zählerstand" tab) can show what one real logged-in confirmation looks like.

### Q2. When Abschlag customers submit a reading, what do they want to know next: the next Abschlag, the year-end refund or back-payment, or nothing about money?
Closes: R3, and partly R4 and R7.

**Where to look**
- **App Store and Google Play reviews** of Yello, Rabot, Ostrom and zähler.: search for "Abschlag", "Prognose", "Nachzahlung", "Gutschrift", "Rechnung". Note whether people praise or ask for the forecast after the reading.
- **Forums:** gutefrage.net, Reddit r/Finanzen ("Abschlag erhöhen?", "Nachzahlung Strom"), Verbraucherzentrale comment sections about the Jahresabrechnung.
- **Comments on competitor pages:** zähler. GitHub issues (the project is public, § Matrix axis 1 source), Yello and Rabot Facebook or Instagram comment threads about the app.
- **research.md:** § Matrix, axis 3 and § Conclusions G2 hold what is known now; the own-account E.ON and Rabot dashboard captures show what one real home screen puts first.

### Q3. When the bill or the year-end settlement is higher than expected, what do customers do to understand why, and where do they get stuck?
Closes: R6 (the "Why is it higher?" conflict between the brief and jtbd.md).

**Where to look**
- **Forums:** gutefrage.net and Reddit r/germany, r/Finanzen ("Stromrechnung zu hoch", "Nachzahlung warum"). Note which cause people suspect (more kWh, a price change, more days, a wrong reading) and if they find the answer.
- **App Store and Google Play reviews** of Yello, Rabot, Ostrom, E.ON: search for "zu hoch", "Nachzahlung", "nicht nachvollziehbar", "Rechnung verstehen".
- **Competitor help pages and Verbraucherzentrale articles** on understanding the Jahresabrechnung. Their existence and comment sections show how common the question is.
- **research.md:** has no evidence for this need now (jtbd.md, H3). This question fills a gap; it does not re-check data we already have.
