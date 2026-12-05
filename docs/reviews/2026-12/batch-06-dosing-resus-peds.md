# Batch 06 — dosing math, pediatric resuscitation dosing, neonatal/pediatric modules

Reviewer: Claude (subagent), 2026-12-05. 20 modules. Primary references: the AHA/AAP 2025 PALS, PBLS and neonatal guidelines and algorithms (cpr.heart.org); RCUK/ERC 2025 PLS; AAP 2022 hyperbilirubinemia; AAP 2011 (Adamkin) neonatal glucose; ISPAD 2022 DKA; AES 2016; FDA labels (Cerebyx, dexamethasone, Ketalar); and primary papers via PubMed.

Edits were made in two files only: `peds-amiodarone-arrest.json` and `neonatal-hie-cooling.json`. `node tools/validate.mjs` reported 0 errors after the edits (the 4 warnings are in modules outside this batch).

---

### ⚠️ adjusted-body-weight
- Checked: Devine IBW 50 (male) / 45.5 (female) + 2.3 kg per inch over 60 in ✔; AdjBW = IBW + 0.4 × (ABW − IBW) ✔; Janmahasatian LBW 9270·W / (6680 + 216·BMI) male and 9270·W / (8780 + 244·BMI) female ✔; tidal volume 6 mL/kg IBW ✔; succinylcholine and resuscitation drugs on actual weight ✔.
- Issue: the IBW interpretation detail says IBW is "also the basis for aminoglycoside and **vancomycin** dosing decisions". The ASHP/IDSA/PIDS/SIDP 2020 vancomycin guideline doses vancomycin on **actual** body weight, so this line could lead to under-dosing. No edit made (guidance wording is the maintainer's call).
- Sources: Rybak MJ et al. Am J Health Syst Pharm 2020;77:835-64 (PMID 32191793); Janmahasatian 2005 (already cited).

### ✅ free-water-deficit
- Checked: TBW fraction 0.6 / 0.5 / 0.45 mapped from select values 0 / 1 / 1.5 ✔; deficit = TBW × (Na/140 − 1) ✔; correction ≤ 8–10 mmol/L per 24 h ✔.
- Sources: standard Rose/Post form (cited); Adrogué & Madias NEJM 2000 (cited).

### ✅ parkland-formula
- Checked: 4 mL/kg/%TBSA over 24 h, half in the first 8 h from the time of burn ✔; rates ✔; urine output 0.5 mL/kg/h in adults and 1 mL/kg/h in children < 30 kg ✔; modified Brooke 2 mL/kg/%TBSA ✔.
- Style note (not an error): children also need maintenance dextrose fluids on top of Parkland; the maintainer could add this.

### ✅ steroid-conversion
- Checked: cortisone 25, hydrocortisone 20, prednisone and prednisolone 5, methylprednisolone and triamcinolone 4, dexamethasone 0.75 mg, all equipotent ✔. These match the dexamethasone (Decadron) FDA label equivalency table. Durations ✔. Worked example 40 pred ≈ 32 MP ≈ 6 dex ≈ 160 HC ✔.
- Source: Decadron/dexamethasone tablets label, equivalency table (drugs.com/dosage/decadron copy of the label).

### ✅ vasoactive-inotropic-score
- Checked: VIS = dopamine + dobutamine + 100·epi + 100·NE + 10·milrinone + 10,000·vasopressin (U/kg/min) ✔. This is the Gaies 2010 coefficient set.
- Bands 0–15 / 15–30 / > 30 are the app's own coarse grouping and are labelled approximate. Koponen 2019 used 0–5, > 5–15, > 15–30, > 30–45 and > 45.
- Style note: the notes sentence ("Some published versions … use norepinephrine ×100 — the coefficient set here follows the common adult adaptation") is muddled. The set used here already includes NE ×100, and it is the original pediatric Gaies set. Suggest clarifying the wording; the score itself is unaffected.
- Sources: Gaies MG et al. PCCM 2010;11:234-8 (PMID 19794327); Koponen T et al. BJA 2019;122:428-36 (PMID 30857599).

### ✅ peds-adenosine-svt
- Checked: 0.1 mg/kg (max 6 mg), then 0.2 mg/kg (max 12 mg), rapid push with flush ✔. Unstable SVT: synchronized cardioversion 0.5–1 J/kg, then 2 J/kg ✔. All match the AHA/AAP 2025 Tachyarrhythmia algorithm (accessible text description).
- Ideal-weight dosing in obese children matches RCUK/ERC 2025 ("for children with a high BMI … ideal body weight should be used").
- Sources: cpr.heart.org 2025 Algorithm-PALS-Tachyarrhythmia-LngDscrp-250729; resus.org.uk 2025 PALS guideline.

### ✏️ peds-amiodarone-arrest
- Checked: 5 mg/kg IV/IO bolus, first dose max 300 mg, up to 3 doses total ✔. Lidocaine 1 mg/kg as the alternative ✔.
- **Issue:** the module capped every dose at 300 mg. The v2 change had removed a "150 mg subsequent cap" because it could not be confirmed at the time. The **AHA/AAP 2025 Pediatric Cardiac Arrest Algorithm** states "May repeat up to 3 doses (max 150 mg subsequent doses)". This appears in both the graphic algorithm and the official accessible text description ("maximum 150 milligram for subsequent doses"). RCUK/ERC 2025 agrees (2nd dose 5 mg/kg, max 150 mg).
- **Fix:** added a second `doses` row, "Repeat doses (2nd and 3rd)", with perKg 5 and maxDose 150 mg. Amended the first row's repeat text to point to that row, and rewrote the buildNote to state the 2025 rule. This follows the module's own buildNote instruction for encoding a per-attempt cap. The `verify-against-mdcalc` flag was left untouched.
- Sources: cpr.heart.org 2025 Algorithm-PALS-CA-250123 and Algorithm-PALS-CA-LngDscrp-250729; resus.org.uk 2025 PALS.

### ⚠️ peds-atropine-bradycardia
- Checked: 0.02 mg/kg IV/IO, may repeat once, minimum 0.1 mg, maximum single dose 0.5 mg ✔. These match the 2025 Bradycardia With a Pulse algorithm (accessible text).
- Issue: the single dose row merges bradycardia with **RSI premedication** and applies the 0.1 mg floor to both. The AHA removed the 0.1 mg minimum for intubation premedication in 2015. The 2025 PALS writing group's published response on atropine restates it: premedication is 0.02 mg/kg with **no minimum dose**, and the 0.1 mg minimum applies only to bradycardia with cardiopulmonary compromise.
- Also could not source the claim that RSI premedication is "now narrowly indicated: children < 1 year undergoing direct laryngoscopy, independent of paralytic choice".
- Needs a separate premedication row without the floor. No edit made.
- Sources: cpr.heart.org 2025 Algorithm-PALS-Bradycardia-LngDscrp-250729; AHA "Writing Group response to PALS 2025 Letter to Editor — Atropine".

### ✅ peds-epinephrine-arrest
- Checked: 0.01 mg/kg IV/IO (0.1 mL/kg of 0.1 mg/mL), max 1 mg, every 3–5 min ✔ (2025 algorithm). ETT 0.1 mg/kg of 1 mg/mL, with IV/IO preferred ✔ (2025 PALS text: IV/IO preferred over ETT).
- Ideal-weight dosing in obese children matches RCUK/ERC 2025.

### ✅ peds-ketamine-rsi
- Checked: 1–2 mg/kg IV, which is within the Ketalar label's 1–4.5 mg/kg IV induction range (the label states pediatric safety is not established under 16 y) ✔. The age < 3 months caution follows Green 2011 ✔.
- Style note: the IM "3–5 mg/kg" is broader at the low end than the cited Green 2011 (IM 4–5 mg/kg for dissociation). It is not an RSI route and not unsafe; the maintainer may tighten it to 4–5.

### ⚠️ peds-midazolam-status
- Checked: IM/IN 0.2 mg/kg, max 10 mg ✔. RAMPART/AES fixed doses of 10 mg (≥ 40 kg) and 5 mg (13–40 kg) ✔. AES 2016 gives IM midazolam as a single dose.
- Issue (carried over from Sept, still open): the IV midazolam row (0.1–0.2 mg/kg, max 10 mg, repeat once) and the intranasal cap are not in AES 2016. The module still carries `institution-specific`, and the maintainer must set the caps.
- Minor: the Ket-Mid citation is verified (Othman 2025, PMID 40186980, n = 144, 76% vs 21% at 5 min). But the buildNote attributes the phrase "promising, not practice-changing" to the authors. The abstract says only that the result "should be confirmed in future research".
- Sources: AES 2016 (cited); Othman AA et al. Pediatr Neurol 2025;167:24-32 (PMID 40186980).

### ✅ apgar-score
- Checked: five signs scored 0/1/2 ✔; bands 0–3 / 4–6 / 7–10 ✔; repeat every 5 min if the 5-min score is < 7 ✔; descriptive, not directive ✔. All per AAP/ACOG Committee Opinion 644 (2015).

### ⚠️ infant-cpr-parameters
- Checked ✔: rate 100–120; 15:2 for 2 rescuers and 30:2 for 1 rescuer; 2-finger technique eliminated; DBP ≥ 25 mmHg in infants and ≥ 30 mmHg in children (confirmed **new** in 2025); FBAO (infant 5 back blows + 5 chest thrusts with no abdominal thrusts; child 5 back blows + 5 abdominal thrusts); atropine only for vagal tone or AV block.
- Issue 1: the module assigns 2-thumb encircling to 2 rescuers and heel of one hand to 1 rescuer. 2025 PBLS recommends either the 1-hand or the 2-thumb-encircling technique, with heel of one hand if the rescuer cannot encircle the chest, and does not split by rescuer number.
- Issue 2: the defibrillation line omits the 2025 cap. The algorithm gives 2 J/kg, then 4 J/kg, then ≥ 4 J/kg, max 10 J/kg or the adult dose.
- Minor: the 2025 ratio is 30:2 once puberty has begun, even with 2 rescuers; depth could add ~4 cm (infant) and ~5 cm (child).
- Sources: Joyner BL et al. Circulation 2025 PBLS (PMID 41122891); 2025 PALS CA algorithm; cpr.heart.org 2025 PALS text.

### ⚠️ infant-of-diabetic-mother
- Checked ✔: D10W 2 mL/kg; calcium gluconate 10% 1–2 mL/kg (100–200 mg/kg) slowly; GIR = rate × % × 0.167 / kg; dextrose > 12.5% needs central access; PES 2015 targets of > 50 mg/dL to 48 h and > 60 after.
- Issue: the AAP 2011 row "treat if below 45 mg/dL, first 24–48 h" is wrong. AAP 2011 covers the first **24 h**. Symptomatic and < 40 → IV glucose. Asymptomatic: < 25 mg/dL from 0–4 h and < 35 mg/dL from 4–24 h after a feed → IV glucose (25–40 and 35–45 → refeed or IV as needed). 45 is the pre-feed target.
- Minor: AAP's infusion is 5–8 mg/kg/min, against the module's 6–8.
- Sources: Adamkin/AAP COFN Pediatrics 2011 (PMID 21357346), cross-checked against a Healio summary of the report.

### ✏️ neonatal-hie-cooling
- Checked ✔: Sarnat stages; eligibility markers (Apgar ≤ 5 at 10 min, resuscitation at 10 min, pH/BD); cooling started < 6 h at 33.5–34.5 °C for 72 h, then slow rewarming. AHA/AAP 2025 restates the same targets.
- **Issue:** the module gave eligibility as "≥ 35–36 weeks". The AHA/AAP 2025 neonatal guideline recommends hypothermia for infants ≥ 36 weeks and states that cooling < 36 weeks "has not shown benefit and may be associated with harm". The NICHD 33–35-week RCT (Faix 2025) found no reduction in death or disability, and Bayesian analysis gave an 87% probability of increased death.
- **Fix:** ageRange changed "Newborn ≥ 35–36 weeks gestation" → "Newborn ≥ 36 weeks gestation". The eligibility bullet changed "≥ 35–36 weeks gestation (most protocols require ≥ 36 wk)." → "≥ 36 weeks gestation (AHA/AAP 2025; cooling at 33–35 wk did not reduce death or disability and may be harmful — Faix 2025 RCT)."
- Style note (not edited): the 33.5–34.5 °C target fits whole-body cooling; the CoolCap selective head-cooling target was rectal 34–35 °C.
- Sources: cpr.heart.org 2025 Neonatal Resuscitation guideline; Faix RG et al. JAMA Pediatr 2025;179:396-406 (PMID 39992674).

### ⚠️ neonatal-jaundice
- Checked ✔: universal TSB/TcB at 24–48 h or before discharge; jaundice < 24 h needs urgent measurement; exchange transfusion at the exchange threshold or with signs of ABE; IVIG in isoimmune hemolysis.
- Issue 1: "escalation of care" in AAP 2022 means TSB within 2 mg/dL of the exchange threshold. The module's callout redefines it as approaching or exceeding the phototherapy threshold, or a rate > 0.5 mg/dL/h.
- Issue 2: the hemolysis rate-of-rise per AAP 2022 is ≥ 0.3 mg/dL/h in the first 24 h and ≥ 0.2 thereafter, not > 0.5 mg/dL/h or > 5 mg/dL/day.
- Issue 3: prolonged-jaundice timing per AAP 2022 is 3–4 weeks if breastfed and 2 weeks if formula-fed.
- Issue 4: the advice to interrupt breastfeeding for 24–48 h is not in AAP 2022.
- Sources: Kemper AR et al. Pediatrics 2022 (PMID 35927462); AAFP 2023 practice-guideline summary of AAP 2022.

### ⚠️ neonatal-seizures
- Checked ✔: phenobarbital 20 mg/kg load (to ~40 mg/kg total) with 3–5 mg/kg/day maintenance; fosphenytoin load 20 mg PE/kg (Cerebyx pediatric label 15–20 mg PE/kg for status); levetiracetam 20–40 mg/kg load; pyridoxine 100 mg IV.
- Issue 1: the fosphenytoin maintenance of "3–5 mg/kg/day" is below the Cerebyx label (pediatric, birth to < 17 y), which gives 4–8 mg PE/kg/day divided q12h.
- Issue 2: "Preterm: IVH after day 3" — most IVH occurs within the first 72 h.
- Minor: "benign familial neonatal seizures" is now "self-limited familial neonatal epilepsy" (ILAE).
- Sources: Cerebyx label (drugs.com dosage copy); Pressler 2021 (cited).

### ⚠️ nrp-algorithm
- Checked unchanged ✔: epinephrine IV 0.01–0.03 mg/kg and ETT 0.05–0.1 mg/kg q3–5 min; compressions for HR < 60 after ~30 s of effective ventilation; 3:1; 100% O2 during compressions; temperature 36.5–37.5 °C; no routine suction (including meconium); 2–10 min SpO2 targets.
- Issues: superseded by the AHA/AAP 2025 guideline (NRP 9th ed):
  - ventilation rate 30–60/min, against the module's 40–60;
  - initial O2 30–100% for < 32 wk and 21–30% for 32–34+6 wk, against the module's 21–30% for < 35 wk;
  - volume 10–20 mL/kg, against the module's 10 mL/kg;
  - the 1-min SpO2 row (60–65%) was dropped from the 2025 table;
  - terminology changed (PPV → ventilation); laryngeal mask allowed as a primary device at ≥ 34 wk; ECG for HR during compressions.
- This is a multi-point guideline update (sources and title too), so it is left for the maintainer.
- Sources: cpr.heart.org 2025 Neonatal Resuscitation guideline and 2025 Neonatal Resuscitation Algorithm; CPS NRP 9th-ed practice-changes summary (2026).

### ⚠️ peds-dka-management
- Checked ✔: insulin 0.05–0.1 U/kg/h with no bolus, started after fluids; dextrose at ~250–300 mg/dL; deficit replaced over 24–48 h.
- **Issue 1 (safety):** "If in shock: 10–20 mL/kg bolus over 1–2 hours" contradicts ISPAD 2022. ISPAD gives shock 20 mL/kg 0.9% saline boluses "as quickly as possible", and non-shocked volume depletion 10–20 mL/kg over 20–30 min.
- Issue 2: ISPAD 2022 starts potassium for normokalemic patients together with insulin after initial expansion. Only hyperkalemic patients wait for urine output, with potassium added once K < 5.5. The module's normal-range row waits for urine output. ISPAD's own threshold for deferring insulin is inconsistent: < 3.0 in the summary and < 3.5 in the body.
- Issue 3: the "< 5 y → 0.05" insulin rule is not ISPAD wording. ISPAD gives 0.05 for pH > 7.15, and 0.03 U/kg/h for < 5 y with mild DKA.
- Issue 4: the **ISPAD 2026 DKA/HHS chapter** was e-published 2026-12-03 (Horm Res Paediatr, PMID 43131056) and should be reconciled.
- Suggestion: add the cerebral-edema doses (mannitol 0.5–1 g/kg or 3% saline 2.5–5 mL/kg over 10–15 min).
- Sources: Glaser N et al. Pediatr Diabetes 2022;23:835-56 (PMID 36250645), full text; PMID 43131056.

### ✅ peds-glasgow-coma-scale
- Checked: eye 4–1; infant verbal 5 (coos/babbles) to 1 (none); motor 6 (spontaneous/purposeful) to 1 (none); bands 13–15 / 9–12 / 3–8 ✔. Matches Holmes 2005 (PMID 16141014; citation verified).

---

**Counts: 9 pass, 2 corrected, 9 flagged (20 modules).**
