# Batch 01-calc-a: Tier-1 re-review (2026-12-05)

Scope: 20 calculator modules (anesthesia/airway/OR, cardiovascular, GI/renal/metabolic).
Prior log: docs/TIER1_VERIFICATION.md (Sept 2026). `node tools/validate.mjs` after edits: 0 errors.

### ✏️ apfel-ponv
- Checked: 4 factors at 1 point each (female, non-smoker, PONV/motion-sickness history, postoperative opioids). Risk bands of about 10/20/40/60/80% match Apfel 1999 (10/21/39/61/79%).
- Issue: the prophylaxis dispositions predate the 2020 consensus. The Fourth Consensus Guidelines recommend 2 antiemetics for 1-2 risk factors and 3-4 for more than 2. Score 1 (~20%) had no disposition, and score 3 said "≥ 2-3 interventions".
- Fix: score 1 now has the disposition "2 prophylactic interventions". Score 3 changed from "≥ 2-3 interventions + TIVA / opioid-sparing" to "3-4 interventions, incl. TIVA / opioid-sparing". Score 4 ("Multimodal prophylaxis + TIVA") is left as it was.
- Sources: Apfel CC et al. Anesthesiology 1999;91:693-700 (PMID 10485781). Gan TJ et al. Anesth Analg 2020;131:411-448 (PMID 32467512). The 2 / 3-4 split was read from secondary restatements: OpenAnesthesia (https://www.openanesthesia.org/keywords/postoperative-nausea-and-vomiting-in-adults/), and the 2021 Anesth Analg letter at PMC7785708, which tabulates the consensus as 20/40% → 2 antiemetics and 60/80% → 3-4.

### ✅ asa-physical-status
- Checked: ASA I-VI definitions and examples (30 < BMI < 40 for II; BMI ≥ 40, ESRD on dialysis and MI/CVA/TIA > 3 months for III; < 3 months, sepsis, DIC and ESRD not on dialysis for IV; V and VI wording; the "E" modifier) all match the ASA statement.
- Sources: ASA Statement on the ASA Physical Status Classification System (https://asahq.org/resources/clinical-information/asa-physical-status-classification-system).

### ✅ cormack-lehane
- Checked: grades 1, 2a, 2b, 3 and 4 with the Yentis and Lee 2a/2b split. Unchanged since the Sept verification, and no newer standard replaces it.
- Sources: Cormack & Lehane, Anaesthesia 1984;39:1105-11. Yentis & Lee, Anaesthesia 1998;53:1041-4.

### ⚠️ lemon-airway
- Checked: the module scores L as 0/1, E (3-3-2) as 0-3, M (Mallampati ≥ III) as 0/1, O as 0/1 and N as 0/1, for a maximum of 7.
- Issue: Reed 2005, the module's only source, scored each of the 4 Look features separately (1 point each). Secondary summaries disagree on whether Mallampati was in the score: NEJM Journal Watch reports a 10-point maximum, while WikEM's table has no Mallampati and a maximum of 9. Full text is not available in PMC. The module's "Obstruction or obesity" item is the later Walls/Manual wording; Reed's item was obstruction only. The Sept log gave the wrong PMID (15662058); the correct one is 15662057.
- Needs the maintainer: either restructure Look as a 0-4 item to match Reed, or relabel the score as a pragmatic adaptation that is not Reed's score.
- Sources: Reed MJ et al. Emerg Med J 2005;22:99-102 (PMID 15662057). https://clinician.nejm.org/airway-assessment-using-lemon-score-predicts-difficult-ed-intubation-EM200502160000001. https://wikem.org/wiki/EBQ:ED_Airway_Assessment_Score_Predicting_Difficult_Intubation.

### ⚠️ macocha-score
- Checked: the weights are confirmed against the De Jong 2013 worksheet (Mallampati III/IV 5, OSA 2, C-spine 1, mouth < 3 cm 1, coma 1, SpO2 < 80% 1, non-anesthesiologist 1; maximum 12). Validation figures confirmed: sensitivity 73%, specificity 89%, NPV 98%, PPV 36%.
- Issue 1: the low-band detail says "29% of ICU difficult airways in the ID-ACCT cohort were not identifiable in advance". That is inverted. ID-ACCT found that 28.7% of patients with a known difficult airway were clearly identifiable, so about 71% were not, and only 13.6% of patients with a predicted difficult airway were identifiable. The study also measures bedside identification and flagging, not prediction failure.
- Issue 2: the source "De Jong A et al. … external validation and refinement. Intensive Care Med 2018" was not found on PubMed.
- Needs the maintainer: no edit made because the module is flagged. Suggested wording is in the JSON flag_reason.
- Sources: De Jong A et al. Am J Respir Crit Care Med 2013;187:832-9 (PMID 23348979; PMC3642422). McClelland TJ et al. Br J Anaesth 2026;136:705-715 (PMID 41421867).

### ✅ mallampati
- Checked: class I-IV structure definitions and the technique (seated, maximal opening, tongue protruded, no phonation).
- Sources: Mallampati 1985. Samsoon & Young 1987.

### ✅ modified-aldrete
- Checked: Activity 0-2, Respiration 0-2, BP (±20 / 20-50 / > 50 mmHg) 0-2, Consciousness 0-2, SpO2 (> 92% on room air / > 90% needing O2 / < 90% even with O2) 0-2. Maximum 10. Discharge at ≥ 9, with some centers using ≥ 8.
- Sources: Aldrete JA. J Clin Anesth 1995;7:89-91 (PMID 7772368).

### ✅ rcri
- Checked: 6 one-point predictors, with creatinine > 2.0 mg/dL and preoperative insulin. Class rates 0.4 / 0.9 / 6.6 / 11% match the Lee 1999 validation cohort; the abstract rounds the third to 7%.
- Sources: Lee TH et al. Circulation 1999;100:1043-9 (PMID 10477528).

### ⚠️ stop-bang
- Checked: S, T, O and P items; BMI > 35; age > 50; male sex; bands 0-2 / 3-4 / 5-8; the "intermediate becomes high" rule.
- Issue: the neck item uses the 2008 unisex cutoff (> 40 cm). The current official UHN questionnaire (stopbang.ca, 16APR2015) uses sex-specific collar sizes: ≥ 17 in / 43 cm for men and ≥ 16 in / 41 cm for women, in both the item and the escalation rule.
- Needs the maintainer: choose which version to follow.
- Sources: Chung F et al. Anesthesiology 2008;108:812-21. Chung F et al. Br J Anaesth 2012;108:768-75. UHN STOP-Bang questionnaire 2015 (archived copy https://archive.org/download/updated-stop-bang-questionnaire/Updated%20STOP%20Bang%20Questionnaire.pdf). FAA copy of the 2008 version (https://www.faa.gov/ame_guide/media/STOP_BANG_Questionnaire.pdf).

### ⚠️ cha2ds2-vasc
- Checked: weights (C1, H1, A2 at ≥ 75 / A1 at 65-74, D1, S2, V1, Sc1; maximum 9) match Lip 2010. Annual stroke rates of 0.2 / 0.6 / 2.2% match Friberg 2012.
- Issue: the band "Score ≥ 2: OAC recommended" ignores sex. Under ESC 2020 and ACC/AHA 2023, a woman at 2 is a IIa/2a "consider" case, not a recommendation. ESC 2024 has since replaced the score with CHA2DS2-VA (OAC recommended at ≥ 2, considered at 1), and the module still cites ESC 2020.
- Needs the maintainer: choose a sex-aware disposition or CHA2DS2-VA.
- Sources: Lip GYH et al. Chest 2010;137:263-72. Van Gelder IC et al. Eur Heart J 2024 (doi:10.1093/eurheartj/ehae176), via the ACC key-points summary (https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2024/09/17/04/05/2024-ESC-guidelines-for-af-esc-2024).

### ⚠️ grace-acs
- Checked: bands ≤ 108 / 109-140 / > 140 (< 1 / 1-3 / > 3% in-hospital death) are correct for NSTE-ACS.
- Issue 1 (carried over): the flags for the proprietary GRACE 2.0 coefficients remain.
- Issue 2 (new): the bands are presented for all ACS, but STEMI in-hospital bands differ (≤ 125 / 126-154 / ≥ 155).
- Issue 3 (new): I could not confirm the "ACC/AHA 2025 supports early invasive at > 140" wording in the parts of the 2025 guideline I could read. The ESC 2023 attribution is fine.
- Sources: Fox KAA et al. BMJ 2006. Byrne RA et al. ESC 2023 ACS guideline. Rao SV et al. 2025 ACC/AHA ACS guideline (https://www.hendrickhealth.org/documents/content/2025-ACC-AHA-Guideline-for-Management-of-ACS.pdf, partial read).

### ✅ has-bled
- Checked: 9 one-point items. Uncontrolled SBP > 160. Renal: dialysis, transplant or creatinine ≥ 200 µmol/L (2.26 mg/dL); the module's ">" versus Pisters' "≥" is trivial. Liver. Stroke. Bleeding. Labile INR (TTR < 60%). Age > 65. Drugs and alcohol (≥ 8/week) scored separately. Band ≥ 3 is high risk.
- ESC 2024 still uses HAS-BLED ≥ 3 to drive modifiable-factor review, not to withhold OAC, which matches the module.
- Sources: Pisters R et al. Chest 2010;138:1093-100 (PMID 20299623). ESC 2024 AF guideline (ACC summary above).

### ✅ heart-score
- Checked: component bins (age < 45 / 45-64 / ≥ 65; troponin ≤ 1× / 1-3× / > 3×; risk factors 0 / 1-2 / ≥ 3 or atherosclerotic disease) and band risks. Backus 2013 reported 1.7 / 16.6 / 50.1% MACE, within the module's ~1-2 / 12-17 / 50-65%.
- The Fifth UDMI (Mills, Newby, Zaman et al., JACC 28 Aug 2026) confirms sex-specific troponin thresholds.
- Sources: Backus BE et al. Int J Cardiol 2013;168:2153-8 (PMID 23465250). https://www.acc.org/latest-in-cardiology/journal-scans/2026/08/25/13/59/global-cv-societies-release-updated-universal-definition-of-mi-esc-2026. https://www.tctmd.com/news/fifth-universal-definition-mi-unveiled-esc-2026.

### ✅ killip-classification
- Checked: class I-IV definitions against Killip & Kimball 1967 (PMID 6059183).

### ✏️ qtc
- Checked: Bazett `qt / sqrt(60/hr)` and Fridericia `qt / cbrt(60/hr)`; QT 400 ms at HR 75 gives 447 / 431 ms. Prolonged QTc is ≥ 450 ms (men) / ≥ 460 ms (women), and short QT is ≤ 390 ms, per AHA/ACCF/HRS 2009.
- Issue: the notes attributed "markedly abnormal ≥ 500 ms" to AHA/ACCF/HRS 2009. That statement mentions 500 ms only as an FDA drug-study category. The > 500 ms threshold, described as "highly abnormal" with 2-3× torsades risk, comes from the AHA/ACCF 2010 torsades-prevention statement.
- Fix: the notes now read "AHA/ACCF/HRS 2009: 'prolonged' ≥ 450 ms (men) / ≥ 460 ms (women). QTc > 500 ms is 'highly abnormal' with a 2- to 3-fold higher torsades risk (AHA/ACCF 2010 torsades prevention statement)."
- Style notes, not errors: the 2009 statement prefers linear correction formulas over Bazett. With no sex input, a woman at 450-459 ms is labelled "Prolonged".
- Sources: Rautaharju PM et al. Circulation 2009;119:e241-50 (https://hrsonline.org/documents/interpretation-electrocardiogram-part-iv-st-segment-t-and-u-waves-and-qt-intervalpdf/download). Drew BJ et al. J Am Coll Cardiol 2010;55:934-47 (PMID 20185054; PMC3057430).

### ✅ timi-nstemi
- Checked: 7 one-point predictors. Event rates 4.7 / 8.3 / 13.2 / 19.9 / 26.2 / 40.9% are consistent with the bands.
- Sources: Antman EM et al. JAMA 2000;284:835-42 (PMID 10938172).

### ✏️ aims65
- Checked: albumin < 3.0 g/dL, INR > 1.5, altered mental status and SBP ≤ 90 are confirmed. Mortality bands are consistent with Saltzman: 0.3% at a score of 0, 24.5% (validation) or 31.8% (derivation) at 5.
- Issue: the module said "Age ≥ 65". The derivation paper says "age older than 65 years".
- Fix: the label now reads "Age > 65". This matches the primary source; MDCalc and some secondary sources use ≥ 65.
- Sources: Saltzman JR et al. Gastrointest Endosc 2011;74:1215-24 (PMID 21907980). Clin Endosc review (https://synapse.koreamed.org/articles/1152066).

### ✅ bisap
- Checked: BUN > 25, impaired mental status, SIRS, age > 60 and pleural effusion, 1 point each. Mortality runs from < 1% to > 20%.
- Sources: Wu BU et al. Gut 2008;57:1698-703 (PMID 18519429).

### ✅ maddrey-df
- Checked: DF = 4.6 × (PT − control PT) + bilirubin (8 s prolongation with bilirubin 5 gives 41.8). Severe at ≥ 32. Prednisolone 40 mg/day with Lille day-7 reassessment. No change.
- Sources: Maddrey 1978 (PMID 208754). Carithers 1989 (PMID 2648927).

### ⚠️ meld-na
- Checked: coefficients, floors and caps, Na bounds and Na terms. Bili 5 / INR 2 / Cr 1.5 / Na 130 gives MELD 24.2 and MELD-Na 27.8, matching OPTN ×10.
- Issue: OPTN switched adult liver allocation to MELD 3.0 on 13 Jul 2023. The module's purpose ("transplant allocation priority"), its ≥ 40 band ("capped at 40 for allocation") and its source "OPTN policy (MELD-Na, 2016)" are outdated.
- Also: the mortality bands are Wiesner MELD figures, not MELD-Na. The buildNote's "verify-coefficients" flag is stale. The cited Kim 2008 NEJM equation differs from the OPTN form the module implements.
- Sources: Kim WR et al. Gastroenterology 2021;161:1887-95 (PMID 34481845). UNOS implementation notice (https://unos.org/?p=296506).

**Counts: 11 pass · 3 corrected · 6 flagged (20 modules)**
