# Batch 10-ref-c — Reference Library (Tier-1/Tier-3 re-review, 2026-12-05)

### ⚠️ hyperkalemia-management
- Checked: calcium gluconate 1–3 g / CaCl 1 g central; insulin 10 U + 25 g dextrose; albuterol 10–20 mg neb; SZC 10 g TID; patiromer 8.4 g; bicarbonate not routine; furosemide 40–80 mg; BRASH. Doses match the UKKA hyperkalaemia guideline (current July 2026 version) and the Lokelma/Veltassa labels.
- Issue 1: the bicarbonate row and sources attribute the evidence to an "NEJM 2018" trial/meta-analysis. No NEJM 2018 study of bicarbonate in non-acidotic hyperkalemia exists (PubMed search returned none). The closest 2018 trial, BICAR-ICU, was in the Lancet and studied metabolic acidemia, not hyperkalemia. The attribution needs replacing (e.g. UKKA 2023/2026 guideline 16.5: bicarbonate "not used routinely", grade 2C).
- Issue 2: "Repeat [calcium] q30 min if the ECG hasn't improved." The usual teaching is to recheck the ECG and repeat the dose within about 5–10 min if changes persist; q30 min fits the duration of effect, not a non-response. The UKKA text I read gives no interval, so the maintainer should decide.
- Issue 3: the UKKA guideline and the MHRA 2023 National Patient Safety Alert set the dose at 6.8 mmol of calcium (30 mL of 10% gluconate = 3 g, or 10 mL of 10% chloride). The module's lower bound of "1 g" gluconate is the underdose the alert warns against.
- No edit made.
- Sources: UKKA Clinical Practice Guideline, Management of Hyperkalaemia in Adults (updated July 2026); MHRA NatPSA/2023/007/MHRA (calcium gluconate underdosing); PubMed search, no NEJM 2018 match.

### ✏️ icu-workflow
- Checked: REVISE (n=4,821; GI bleed 1.0% vs 3.5%, HR 0.30; 90-day mortality 29.1% vs 30.9%, NS) ✓ against NEJM 2024;391:9-20 (PMID 38875111). NICE-SUGAR (n=6,104; 81–108 harmful; target 140–180) ✓. PREVENT proximal DVT 3.9% vs 4.2% ✓. Enoxaparin 40 mg daily / UFH 5,000 U q8–12h ✓. ABCDEF cohort n=15,226 ✓. I-PASS 23% / 30% ✓. RASS 0 to −1 ✓.
- Fix: combined IPC + pharmacologic prophylaxis vs pharmacologic alone, symptomatic PE "OR 0.39" → "OR 0.46". The current Cochrane review (Kakkos 2022, CD005258.pub4, PMID 35089599) gives OR 0.46 (0.30–0.71). The 0.39 figure is from an older version.
- Note, not load-bearing: "Miscommunication contributes to ~1/3 of serious medical errors" is not sourced.

### ⚠️ lab-interpretation
- Checked: K⁺ ~10 mEq raises serum ~0.1; peripheral ≤ 10 mEq/h, central ≤ 20 mEq/h; Mg 1–2 g over 1–2 h, 2 g over 15 min for torsades — all standard.
- Issue: phosphate "0.08–0.16 mmol/kg (≈ 15–30 mmol)" is internally inconsistent. For 70 kg, 0.08–0.16 mmol/kg is 5.6–11 mmol, and 15–30 mmol corresponds to about 0.2–0.4 mmol/kg. The maintainer needs to decide which figure is intended (published moderate-hypophosphatemia protocols range 0.16–0.32 mmol/kg).
- Issue: this is a Tier-1 module whose only source is "Standard laboratory medicine; LabRef (model, not source)", so no primary source backs the replacement rates and "halve in renal impairment".
- No edit made.

### ⚠️ malignant-hyperthermia
- Checked: dantrolene 2.5 mg/kg rapid IV ✓ (MHAUS); 60 mL sterile water per 20 mg vial and 5 mL per Ryanodex 250 mg ✓; FGF ≥ 10 L/min ✓; avoid CCBs ✓; UO > 1 mL/kg/h ✓; post-crisis 1 mg/kg q4–6h ≥ 24 h ✓ (MHAUS post-event recommendation); trigger/safe lists ✓; recrudescence ~20% ✓.
- Issue 1: "repeat the FULL 2.5 mg/kg q5 min (MHAUS/EMHG 2024)". MHAUS says to repeat "as often as needed until the patient responds" and gives no interval. The EMHG 2024 update (Glahn et al., Br J Anaesth 2025;134:221-223, PMID 39482150) recommends 2–2.5 mg/kg repeated every 10 min. The q5-min interval is not supported by either cited source.
- Issue 2: "up to 20 mg/kg if refractory". MHAUS says only that more than 10 mg/kg may occasionally be needed and to reconsider the diagnosis. EMHG (per a secondary summary) gives about 10 mg/kg, maximum about 1,200 mg in adults. The 20 mg/kg figure is unsourced.
- Issue 3: recrudescence "a median of ~9 h". Burkman et al. (Anesthesiology 2007;106:901-6, PMID 17457120) report a mean of 13 h (SD 13 h). No median of 9 h was found.
- Note: "stop cooling at 38.5 °C" matches EMHG 2024. MHAUS says to stop below 38 °C. Both are defensible, but the source should be stated.
- No edit made.

### ⚠️ maternal-cardiac-arrest
- Checked against the AHA 2025 ACLS Cardiac Arrest in Pregnancy algorithm (cpr.heart.org): continuous LUD when the fundus is at or above the umbilicus ✓; IV above the diaphragm ✓; detach fetal monitors ✓; stop magnesium and give calcium ✓ (no dose in the algorithm); delivery by 5 min if no ROSC ✓; standard ACLS drugs ✓.
- Issue 1: the sources and buildNote name "AHA Obstetric Life Support (OBLS) 2024". OBLS is an independent course and manual (Shields et al., 2024), not an AHA product. The attribution needs correcting.
- Issue 2: "RCD … autotransfusion ~500 mL → > 50% chance of maternal ROSC" is unverified. The commonly cited systematic review (Einav 2012) found perimortem CD beneficial to maternal survival in about 32% of cases. No source for "> 50%" was found.
- Issue 3: POCUS "femur length ≥ 30 mm or BPD ≥ 45 mm ≈ ≥ 20 wk" and "calcium gluconate 1 g" (the AHA 2015 statement gives 10% CaCl 10 mL or gluconate 30 mL for magnesium toxicity in arrest) need a source. Neither is in the AHA 2025 algorithm.
- No edit made.

### ⚠️ neuromuscular-blockade-reversal
- Checked against the Bridion label: 4 mg/kg at PTC 1–2 with no TOF twitch ✓; 16 mg/kg about 3 min after roc 1.2 mg/kg ✓; hormonal contraceptive backup for 7 days ✓. ASA 2023 depth categories, the quantitative TOF ≥ 0.9 requirement, and adductor pollicis monitoring ✓. NMBA intubating doses and durations ✓.
- Issue 1, against the label: the depth table gives "Moderate | TOF count 1–3 | Sugammadex 2 mg/kg". The Bridion label (§2.2) recommends 2 mg/kg only "if spontaneous recovery has reached the reappearance of the second twitch (T2)". At TOF count 1 the label does not support 2 mg/kg. The second table ("moderate (TOF 2+)") is correct. Suggested fix: "TOF count ≥ 2 (T2 reappeared)".
- Issue 2: "Renal failure → the complex accumulates (still generally preferred over cis + neostigmine, per 2024 data)". This contradicts the label (§5.11): "not recommended for use in patients with severe renal impairment, including those requiring dialysis." The "2024 data" is uncited.
- Issue 3: neostigmine "15–40 mcg/kg (max 5 mg)" for a minimal block. The Bloxiverz label (2023, NDA 204078) gives 0.03–0.07 mg/kg (max 0.07 mg/kg or 5 mg, whichever is less), so 15 mcg/kg is off-label. There is literature support for lower doses at minimal depth, so this needs the maintainer's decision and a citation.
- Note: Bridion label median times to TOF 0.9 are about 1.3–2.2 min. The module's "~2–3 min" / "~3–5 min" are slightly conservative, which is acceptable.
- No edit made.

### ⚠️ ovarian-torsion
- Checked: Doppler flow does not exclude torsion ✓; detorse regardless of appearance and remove only a necrotic ovary that falls apart ✓ (ACOG CO 783, Obstet Gynecol 2019;134:e56-e63, PMID 31348225); analgesia doses ✓.
- Issue 1: "Cystectomy | At the time of detorsion | Reduces recurrence". ACOG CO 783 (per summaries of the full text) considers routine cystectomy at detorsion unnecessary because it may add trauma to an edematous ovary. The guidance is to reimage at 6–12 weeks and operate later if the cyst persists.
- Issue 2: the "6–8 hour window" callout and keyword. ACOG states there is no known maximal time after which ischemia is irreversible.
- Issue 3: oophoropexy. ACOG does not recommend it routinely to prevent recurrence, so "consider for the contralateral ovary" needs a source.
- Issue 4: the source is labelled "ACOG 2023", but CO 783 is from 2019.
- No edit made.

### ✅ padis-bundle
- Checked against the SCCM 2025 focused update (Lewis et al., Crit Care Med 2025;53:e711-e727, PMID 39982143): dexmedetomidine over propofol for sedation (conditional) ✓; anxiety added as a new domain, with no recommendation possible on benzodiazepines ✓. RASS descriptors ✓. CPOT < 3 / NRS < 4 ✓. Infusion ranges standard. PRIS > 4 mg/kg/h > 48 h ✓.
- Note: the 2025 update also conditionally recommends melatonin for sleep and enhanced mobilization. Neither is mentioned; this is an omission, not an error.

### ✅ peripheral-iv-vasopressors
- Every figure checked against ZhangJian et al., JAMA Netw Open 2026;9(3):e260710 (PMID 41838001, abstract and PMC full text): 49 studies and 33,060 catheters; per-agent pooled minor-AE rates and CIs; overall 2.3% (735/31,212); midline 30 VTE, 1.4%; short PIV 1 necrosis in 29,596; CVC avoidance 59.7% (38 studies), midline 83.8% vs short PIV 58.1%; retrospective / prospective / RCT 1.5% / 4.5% / 11.1%; 63% retrospective; 61% unclear or high risk of bias. All ✓. The SSC 2021 peripheral-start suggestion ✓.
- Note: "≈ 22 VTE per 1,000 catheter-days" for midlines is an unsourced secondary figure and not load-bearing.

### ✏️ physiologically-difficult-airway
- Checked: INTUBE n=2,964, 197 sites, 29 countries; CV instability 42.6%; SpO2 < 80% 9.3%; arrest 3.1% ✓ (JAMA 2021;325:1164, PMID 33755076). CV-instability definition ✓. The adjusted OR 2.47 (1.72–3.55) for ICU death ✓ comes from the INTUBE secondary analysis (AJRCCM 2022;206:449, PMID 35536310). PREOXI 9.1% vs 18.5%, n=1,301 ✓. RSI trial: n=2,365, 14 sites, CV collapse 22.1% vs 17.0%, mortality NS ✓ (NEJM 2025/2026;394:1608-1620, online 9 Dec 2025, PMID 41369227). Companion meta-analysis RR 1.29 (1.07–1.57) ✓ (Greer et al., CCM 2025;53:e374, PMID 39570063).
- Fix 1: the PREOXI citation in sources, "Casey JD et al. NEJM 2024;390:1949-1961" → "Gibbs KW et al. NEJM 2024;390:2165-2177" (PMID 38869091).
- Fix 2: "PREPARE II (2022, JAMA, n=337)" → "n=1,065". n=337 was PrePARE I. PREPARE II randomized 1,067 and analysed 1,065 (PMID 35707974).
- Not independently verified (non-dosing; no abstract available): the NEAR shock-index means 0.97 vs 0.83 (the April 2021 NEAR abstract, PMID 33684505, does not report SI); Farmery/Roe and Benumof desaturation and succinylcholine recovery times (Benumof 1997, PMID 9357902, has no abstract).

### ✏️ pid-tubo-ovarian-abscess
- Checked against the CDC STI Treatment Guidelines 2021 (PID page, last updated 2023): minimum criteria ✓; outpatient ceftriaxone 500 mg IM + doxycycline + metronidazole × 14 d ✓; 72 h reassessment ✓; hospitalization criteria ✓; clindamycin 900 mg q8h ✓.
- Fix 1, summary: "All regimens now include metronidazole" was false (the cefoxitin, cefotetan, ampicillin-sulbactam and clindamycin/gentamicin regimens do not). Reworded: CDC added metronidazole to the ceftriaxone-based regimens, and cefoxitin/cefotetan already cover anaerobes.
- Fix 2, clinicalTakeaway: "Include metronidazole in every regimen" changed to anaerobic coverage per CDC (metronidazole with ceftriaxone regimens; metronidazole or clindamycin with oral doxycycline for TOA).
- Fix 3, inpatient row: added CDC's first-listed regimen (ceftriaxone 1 g IV q24h + doxycycline + metronidazole) beside cefoxitin, with cefotetan as an alternative.
- Fix 4, step-down: "doxycycline 100 mg PO BID to complete 14 days" became doxycycline + metronidazole 500 mg BID (TOA: metronidazole or clindamycin 450 mg QID with doxycycline), per CDC.
- Fix 5: gentamicin "1.5 mg/kg q8h (or 5 mg/kg q24h)" became "2 mg/kg load, then 1.5 mg/kg q8h (or 3–5 mg/kg q24h)", per CDC.
- Note: the supportive criterion "WBC > 10k" is not a CDC criterion (CDC lists WBCs on saline microscopy), and "TOA drainage ≥ 8 cm" is from the literature, not CDC. Neither is load-bearing.

### ✅ postpartum-hemorrhage
- Checked against ACOG PB 183 (2017, reaffirmed; no replacement ACOG guideline found): definition ≥ 1,000 mL or hypovolemia within 24 h ✓; oxytocin infusion / 10 U IM ✓; methylergonovine 0.2 mg IM q2–4h, avoid in hypertension ✓; carboprost 0.25 mg IM q15 min, max 8 doses, avoid in asthma ✓; misoprostol 600–1,000 mcg ✓. WOMAN trial TXA 1 g IV over 10 min within 3 h, second dose at 30 min ✓.
- Note (guideline change): the WHO/FIGO/ICM consolidated PPH guideline (Oct 2025) introduced earlier diagnostic criteria (≥ 300 mL with abnormal vital signs, or ≥ 500 mL) and the MOTIVE bundle. The module cites "FIGO PPH guidance" but uses the US ACOG threshold. That is acceptable for US practice, but the maintainer may want a line on the 2025 global definition.

### ✏️ preeclampsia-eclampsia-hellp
- Checked: diagnostic and severe-feature criteria ✓ (ACOG PB 222). Labetalol 20 → 40 → 80 mg, max 300 mg ✓; hydralazine 5–10 mg, repeat at 20 min ✓; nifedipine IR 10 → 20 → 20 mg (cumulative 50) ✓. Magnesium 4–6 g load, 1–2 g/h, 4–7 mEq/L ✓; calcium gluconate 1 g antidote ✓; continue 24 h postpartum ✓. HELLP: deliver at ≥ 34 wk ✓.
- Fix 1, BP target: "140–155 / 90–105" → "140–150 / 90–100" in summary, clinicalTakeaway and the target line. ACOG CO 767 (Obstet Gynecol 2019): the goal is "a range of 140–150/90–100 mm Hg".
- Fix 2, treatment window: "within 15–60 minutes" → "as soon as possible within 30–60 minutes" in summary, clinicalTakeaway, heading and keyword. ACOG CO 767 abstract (PMID 30575639): "as soon as possible within 30–60 minutes of confirmed severe hypertension".
- Fix 3, sources: "AHA OBLS 2024" → "Obstetric Life Support (OBLS) manual, Shields et al. 2024". OBLS is not an AHA product.
- Note, not edited: "respiratory depression ~12–15 mEq/L" is probably a mg/dL figure. Common tables give about 11–13 mEq/L (13–15.6 mg/dL) for respiratory paralysis. The Tennessee criteria specify AST ≥ 70 U/L, while the module uses ACOG's "> 2× ULN".

### ✏️ pressor-inotrope-reference
- Checked: all five rate examples recalculated ✓ (NE/epi 5.25, vasopressin 9, dopamine 5.25, dobutamine 4.2 mL/h). Methylene blue 1–2 mg/kg ✓; hydroxocobalamin 5 g over 15 min ✓; levosimendan 0.05–0.2 ✓; epi IM 0.3–0.5 mg ✓.
- Fix 1, isoproterenol: "2–10 mcg/kg/min" → "2–10 mcg/min". It is dosed per minute, not per kilogram (Isuprel label, shock: 0.5–5 mcg/min). The per-kg unit was about a 70-fold overdose.
- Fix 2, angiotensin II: "20–200 ng/kg/min" → "20–80 ng/kg/min" (two places), and "CVC required" → "CVC recommended (label)". Giapreza label: start 20, do not exceed 80 ng/kg/min in the first 3 h, maintenance ≤ 40; a central line is recommended.
- Fix 3, terlipressin: "0.5–2 mg q4–6h IV" became the FDA HRS dosing, 0.85 mg q6h increasing to 1.7 mg q6h from day 4 if the SCr fall is < 30%, with the non-US 0.5–2 mg q4–6h kept as a note. "CVC required" → "Peripheral or central line (Terlivaz label)".
- Fix 4, vasopressin: "(max 0.06 sepsis)" → "(sepsis: limited label data > 0.07)". The Vasostrict label has no fixed maximum and says "limited data for doses above 0.07 units/minute".
- Fix 5, SSC: "Grade 1B" → "strong recommendation" (summary and table). SSC 2021 does not use the 1B grading.
- Fix 6, epinephrine PIV row: "< 1% AE (7/643)" → "pooled minor AE 0.0% (95% CI 0–24.6%; 643 catheters)". 7/643 is 1.1%, and the paper reports the pooled 0.0% (0.0–24.6%). The Zhang source string was also corrected to ZhangJian S-J et al., 9(3):e260710, 49 studies and 33,060 catheters.
- Not verified: the other raw AE counts (612/23,118, 50/1,756, 7/375, 2/440) are not in the paper's main text (probably eTable 5). The pooled percentages beside them match. Milrinone's lower bound of 0.125 is below the label's 0.375 (renal-adjusted rates go down to 0.2) and is an off-label low end; noted, not edited.

---
Counts: 3 pass · 5 corrected · 6 flagged (14 modules)
