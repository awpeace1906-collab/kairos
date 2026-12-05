# Batch 02-calc-b — Tier-1 re-review, 2026-12-05

Reviewer scope: 18 calculator modules (ICU, neuro, pulmonary, sepsis/ID, trauma). Every weight, cutoff, band and formula was re-checked against the derivation paper or current guideline. The prior log (TIER1_VERIFICATION.md, Sept 2026) was used for context only.

### ✏️ four-ts-hit
- Checked: thrombocytopenia 0/1/2, timing 0/1/2 (days 5–10 or ≤1 day with heparin in the past 30 d = 2; unclear/after day 10/≤1 day with exposure 30–100 d = 1; <4 d without exposure = 0), thrombosis 0/1/2, other cause 0/1/2. Bands: 0–3 low, 4–5 intermediate, 6–8 high. Dispositions match ASH 2018: for a low score, no testing and no empiric treatment; for intermediate or high, stop heparin, start a non-heparin anticoagulant and send an immunoassay.
- Issue: the 2-point thrombocytopenia option uses the updated-4Ts wording ("> 50% fall AND nadir ≥ 20, **no surgery in prior 3 days**"), but the 1-point option lacked the matching updated-4Ts case: a ">50% fall but surgery within the preceding 3 days" scores 1. A post-op patient with a >50% fall and nadir ≥20 had no option that fit. (The original Lo 2006 and MDCalc versions have no surgery qualifier at all. The module mixes the two versions, so the user should know which one they follow.)
- Fix: 1-point label changed `"Fall 30-50% or nadir 10-19"` → `"Fall 30-50% or nadir 10-19, or fall > 50% with surgery in prior 3 days"`. Points were not changed. validate.mjs passed.
- Note for the maintainer: the sub-option wording now follows the updated 4Ts (Cuker/ACCP 2012 form). If the maintainer prefers the original Lo 2006 wording, remove the surgery qualifier from both options instead.
- Sources: Lo GK et al. J Thromb Haemost 2006;4:759–65 (PMID 16634744); MDCalc 4Ts (https://www.mdcalc.com/calc/1787/4ts-score-heparin-induced-thrombocytopenia), which shows the original wording; updated 4Ts table reproduced in Int J Gen Med 2023;16:3947–53 (doi 10.2147/IJGM.S420327; https://pmc.ncbi.nlm.nih.gov/articles/PMC10475297/table/t0001); ASH 2018 HIT guideline, Cuker A et al. Blood Adv 2018;2:3360–92 (PMID 30482768).

### ✅ padua-prediction-score
- Checked: cancer 3, prior VTE 3, reduced mobility 3, thrombophilia 3, trauma/surgery ≤1 mo 2; age ≥70, heart/resp failure, MI/ischemic stroke, infection/rheum, BMI ≥30, hormonal Rx 1 each. Max 20. High risk ≥4 (Barbar: VTE 11% without prophylaxis in high-risk patients vs 0.3% in low-risk patients).
- Sources: Barbar S et al. J Thromb Haemost 2010;8:2450–7 (PMID 20738765).

### ✅ rass
- Checked: +4 to −5 descriptors (−1 sustained >10 s eye contact to voice; −2 <10 s; −3 movement/eye opening without eye contact; −4 response only to physical stimulation; −5 none). CAM-ICU gate RASS ≥ −3. A light-sedation target of 0 to −2 is consistent with PADIS 2018. The 2025 PADIS focused update addressed agent choice and did not change the light-sedation principle.
- Sources: Sessler CN et al. Am J Respir Crit Care Med 2002;166:1338–44 (PMID 12421743); SCCM PADIS 2025 focused update (https://www.sccm.org/clinical-resources/guidelines/guidelines/focused-update-padis-guideline), checked for changes only.

### ✅ abcd2
- Checked: age ≥60 = 1; BP ≥140/90 = 1; unilateral weakness = 2, speech without weakness = 1; duration ≥60 min = 2, 10–59 min = 1; diabetes = 1. Bands 0–3 / 4–5 / 6–7 with 2-day stroke risk 1.0% / 4.1% / 8.1%, matching the abstract exactly.
- Sources: Johnston SC et al. Lancet 2007;369:283–92 (PMID 17258668).

### ✅ gcs
- Checked: E1–4, V1–5, M1–6. The descriptors use the 2014 Teasdale nomenclature ("to sound", "to pressure"). Bands: 13–15 mild, 9–12 moderate, 3–8 severe.
- Style note (not an error): "secure the airway" at GCS ≤8 is a heuristic, not a rule from the scale itself.
- Sources: Teasdale G, Jennett B. Lancet 1974 (PMID 4136544); Teasdale G et al. Lancet Neurol 2014;13:844–54 (PMID 25030516).

### ⚠️ hunt-hess
- Grade I–V descriptors match Hunt & Hess 1968.
- Issue 1: the per-grade mortality figures (~1–5 / 5–10 / 15–20 / 30–40 / 50–80%) have no source and do not match the commonly reproduced Hunt-Hess figures. Radiology reference wikis and Wikipedia list survival of 70 / 60 / 50 / 20 / 10%, i.e. mortality of ~30 / 40 / 50 / 80 / 90%; that table is classically attributed to the 1968 series. Modern series are lower than either set. The derivation paper's abstract is not available on PubMed, and I could not verify the full text.
- Issue 2: "Grades I–III are generally candidates for early aneurysm securing; IV–V are individualized" is outdated. The 2023 AHA/ASA aSAH guideline (which replaced the 2012 version) recommends early repair, ideally within 24 h, unless the prognosis is very poor. It notes that ~40% of poor-grade (HH/WFNS 4–5) patients have a favorable outcome with treatment.
- Recommendation: either cite a modern outcome source for the per-grade mortality or drop the numbers, and reword the treatment-timing line to match AHA/ASA 2023. This needs the maintainer's judgment, so no edit was made.
- Sources: Hunt WE, Hess RM. J Neurosurg 1968;28:14–20 (PMID 5635959); Hoh BL et al. 2023 AHA/ASA aSAH guideline, Stroke 2023;54:e314–e370 (PMID 37212182); AAFP guideline summary 2024 (https://www.aafp.org/afp/2024/0800/practice-guidelines-aneurysmal-subarachnoid-hemorrhage); Radiopaedia Hunt and Hess (https://www.radiopaedia.org/articles/hunt-and-hess-grading-system).

### ✅ curb-65
- Checked: confusion, urea >7 mmol/L (BUN >19 mg/dL), RR ≥30, SBP <90 or DBP ≤60, age ≥65. Bands 0–1 / 2 / 3–5 at ~1.5 / 9 / 22% 30-day mortality, consistent with Lim 2003 (abstract per-score figures: 0.7, 3.2, 3, 17, 41.5, 57%). BTS dispositions are correct. The 2025 ATS CAP update covered imaging, antibiotics, duration and steroids; it did not change the severity tools.
- Sources: Lim WS et al. Thorax 2003;58:377–82 (PMID 12728155); 2025 ATS CAP update summary (https://www.contagionlive.com/view/2025-american-thoracic-society-clinical-practice-guideline-updates-for-the-diagnosis-and-management-of-community-acquired-pneumonia).

### ✅ perc-rule
- Checked: the 8 criteria (age ≥50, HR ≥100, SaO2 <95%, unilateral leg swelling, hemoptysis, recent surgery/trauma, prior PE/DVT, hormone use) and the test threshold of 1.8%. PE prevalence in PERC-negative patients was 1.4% (0.5–3.0%) in the low-risk validation group, so "<2%" is supported. Gestalt <15% is the applicability condition.
- Sources: Kline JA et al. J Thromb Haemost 2004;2:1247–55 (PMID 15304025).

### ⚠️ rox-index
- Checked: formula (SpO2/FiO2)/RR, success threshold ≥4.88 (valid at 2, 6 and 12 h), FiO2 entered as a fraction.
- Issue: the failure threshold is time-specific in Roca 2019: <2.85 at 2 h, <3.47 at 6 h, <3.85 at 12 h. The module tells users to measure at 2, 6 and 12 h, but applies the 12-h cutoff (<3.85 = "high risk of HFNC failure; prepare for intubation") at every time point. So a ROX of, say, 3.0 at 2 h is called high-risk, which Roca's 2-h cutoff (<2.85) does not support. The notes line ("best validated at 12 h") only partly covers this. The derivation cohort was pneumonia only.
- Recommendation: add a time-point selector with per-time failure cutoffs, or label the failure band "(12-h cutoff; 2 h <2.85, 6 h <3.47)". This needs an engine or label decision, so no edit was made.
- Sources: Roca O et al. Am J Respir Crit Care Med 2019;199:1368–76 (PMID 30576221).

### ✅ wells-dvt
- Checked: 9 items at +1 (including previously documented DVT, from the 2003 version) and alternative diagnosis −2. 3-tier bands ≤0 / 1–2 / ≥3. 2-tier reading ≤1 unlikely / ≥2 likely. Risk figures ~5 / 17 / 53% match the Wells 2006 JAMA meta-analysis (5.0 / 17 / 53%), which is not currently cited.
- Sources: Wells PS et al. Lancet 1997; NEJM 2003; Wells PS et al. JAMA 2006;295:199–207 (PMID 16403932).

### ✅ wells-pe
- Checked: weights 3 / 3 / 1.5 / 1.5 / 1.5 / 1 / 1 (max 12.5). 3-tier bands <2 / 2–6 / >6. 2-tier ≤4 / >4. Risk ~1.3–3% / ~16% / ~40% match Wells 2001 (1.3 / 16.2 / 37.5%).
- Sources: Wells PS et al. Thromb Haemost 2000;83:416–20 (PMID 10744147); Wells PS et al. Ann Intern Med 2001;135:98–107 (PMID 11453709).

### ✅ centor-mcisaac
- Checked: exudate/swelling, tender anterior nodes, fever >38 °C and absent cough at +1 each. Age 3–14 = +1, 15–44 = 0, ≥45 = −1 (range −1 to 5). GAS probability bands are consistent with McIsaac 1998. Exclusion of age <3 is consistent with IDSA 2012.
- Sources: McIsaac WJ et al. CMAJ 1998;158:75–83 (PMID 9475915); Centor 1981.

### ✅ lrinec
- Checked: CRP ≥150 = 4; WBC 15–25 = 1, >25 = 2; Hb 11–13.5 = 1, <11 = 2; Na <135 = 2; Cr >1.6 = 2; glucose >180 = 1. Max 13. Bands ≤5 / 6–7 / ≥8. The abstract confirms cutoff 6 (PPV 92%, NPV 96%).
- Sources: Wong CH et al. Crit Care Med 2004;32:1535–41 (PMID 15241098).

### ✅ qsofa
- Checked: RR ≥22, altered mentation, SBP ≤100, with ≥2 = high risk (Seymour 2016: 3- to 14-fold mortality increase).
- Guideline update: SSC 2026 (Prescott HC et al., Crit Care Med, published 2026-03-23) again recommends NEWS/NEWS2, MEWS or SIRS rather than qSOFA alone for screening. The module's note, which cites SSC 2021, remains accurate. Optionally, the citation in the note could be updated to "2021/2026" (no edit made).
- Sources: Seymour CW et al. JAMA 2016;315:762–74 (PMID 26903335); SSC 2026, Crit Care Med 2026 (PMID 41869847; doi 10.1097/CCM.0000000000007075), with the screening recommendation wording from the epocrates summary (https://epocrates.com/online/article/sepsis-care-gets-sharper-and-more-selective-in-major-2026-guideline-update).

### ✅ sirs
- Checked: T >38 or <36; HR >90; RR >20 or PaCO2 <32; WBC >12k / <4k / >10% bands; ≥2 = SIRS. The module's framing remains correct. SSC 2026 lists SIRS among the preferred screening tools over qSOFA alone.
- Sources: Bone RC et al. Chest 1992 (PMID 1303622); SSC 2026 (PMID 41869847).

### ⚠️ modified-shock-index
- Checked: formulas MAP = (SBP + 2·DBP)/3 and MSI = HR/MAP are correct. The 0.7 and 1.3 cutoffs come from Liu 2012 ("the threshold was set at 0.7 and 1.3"; MSI >1.3 or <0.7 predicted death).
- Issue 1: the "≥ 1.7 — high risk … (Liu et al.)" band is attributed to Liu 2012, but Liu uses only 0.7 and 1.3. There is no 1.7 cutoff in that paper. The 1.7 band comes from the internal CV guide and has no primary-source support that I could verify.
- Issue 2: two cited sources could not be located in PubMed. One is "Kimura A, Tanaka N. Am J Emerg Med 2020;38(11):2466-2470": a citation lookup by journal, volume and page returned nothing. The other is "Singh A et al. Crit Care 2023 (SI vs MSI in trauma and sepsis)". The note's "~1.28 in a Sepsis-3 cohort" also has no traceable source.
- Minor: Liu found that MSI <0.7 is also associated with higher mortality, which is consistent with the module's "not inherently reassuring" wording.
- Recommendation: re-source or remove the 1.7 band and its Liu attribution, and verify or replace the Kimura and Singh citations.
- Sources: Liu YC et al. World J Emerg Med 2012;3:114–7 (PMID 25215048; full text PMC4129788).

### ✅ nexus-cspine
- Checked: 5 criteria; all absent → no imaging. Hoffman 2000: sensitivity 99.0% (99.6% for clinically significant injury), NPV 99.8%.
- Sources: Hoffman JR et al. NEJM 2000;343:94–9 (PMID 10891516).

### ✅ shock-index
- Checked: SI = HR/SBP; normal 0.5–0.7, 0.7–1.0 borderline, ≥1.0 elevated. These are the conventional cutoffs. The engine rounds to 2 decimals before band matching, so there is no gap at 0.69/0.70.
- Style note: an SI <0.5 displays under the "0.5–0.7 normal" label. This is cosmetic.
- Sources: Allgöwer & Burri 1967; Rady 1994 (as cited). No new source.

**Counts: pass 14 · corrected 1 · flagged 3 (total 18)**
