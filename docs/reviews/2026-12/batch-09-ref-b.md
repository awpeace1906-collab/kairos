# Batch 09-ref-b — Kairos Reference Library re-review (2026-12-05)

### ✏️ contraception-methods
- Checked: typical/perfect-use failure (implant/IUD <1%, DMPA 4%, COC/POP 7%, condom 13%/2%); LNG-IUD 5–8 y (Mirena/Liletta 8 y); Cu-IUD 10–12 y; DMPA 150 mg IM q12 wk; COC MEC 3–4 in smokers ≥35; POP strict timing (norethindrone ±3 h); LNG EC 1.5 mg (≤72 h, to 120 h), reduced efficacy at higher weight; UPA 30 mg to 120 h; Cu-IUD EC ≤5 days; quick-start backup 7 d (2 d POP); delay hormonal start 5 d after UPA.
- **Error:** Nexplanon "3 years" — FDA extended labeled use to up to 5 years (sNDA approval, Jan 2026; new NEXPLANON REMS from 23 Feb 2026).
- **Fix:** key-points cell → "Up to 5 years (FDA label extended from 3 years, Jan 2026; REMS-certified inserters); …"; keyword "Nexplanon implant 3 years" → "5 years".
- Style notes (no edit): UPA row reads "effective 72–120 h" (it is labeled for 0–120 h); 2024 US SPR added the LNG 52-mg IUD as an EC option.
- Sources: Organon/FDA sNDA announcement (Business Wire, 16 Jan 2026); CDC US MEC 2024; CDC US SPR 2024.

### ⚠️ crush-syndrome
- Checked vs JTS CPG 58 (2016): tourniquet "consider if entrapment > 2 h" ✔; onset after as little as 1 h ✔; calcium 10 mL 10% gluconate or chloride ✔ (module 1 g CaCl / 2–3 g gluconate — acceptable); insulin 10 U + D50 50 mL ✔; albuterol ✔; WHO ORS austere adjunct ✔.
- **Flag:** UOP goal 200–300 mL/h is presented as the protocol target, but JTS CPG 58 states ">100–200 mL/h" (2 L bolus then 1 L/h titrated). Maintainer to choose and cite. "Hyperkalemia second most common cause of death after hemorrhage" unsourced.
- Sources: JTS CPG 58 (JSOM 2016 reprint, jsomonline.org).

### ⚠️ ecmo-support (correction applied + flag)
- **Error fixed:** SAVE class I "≥ 5" → "> 5"; class II "1 to 4" → "1 to 5" (Schmidt EHJ 2015, PMID 26033984; class table: >5 75%, 1–5 58%, −4–0 42%, −9 to −5 30%, ≤ −10 18%).
- Verified: ECMO-CS (PMID 36335478) — 39% of conservative arm got VA-ECMO, no outcome difference; ECLS-SHOCK no 30-day mortality benefit, more bleeding/vascular complications; weaning-failure predictors (ischemic heart disease, pre-test LVEF ≤ 25%, post-test SBP ≤ 120, ECMO > 7 d) = Cusanno Sci Rep 2022 (PMID 35974037).
- **Flag:** "Survival by indication (ELSO)" table unsourced; post-MI CS 60–70% survival conflicts with ECLS-SHOCK/ECMO-CS (~50% 30-day mortality). "12 variables" vs 13 in the paper. FiO2 < 30% weaning readiness not verified vs ELSO 2021.

### ⚠️ ectopic-pregnancy (corrections applied + flag)
- **Errors fixed vs ACOG PB 193:** minimal 48-h β-hCG rise "≥ 53–66% / ectopic < 53%" → start-level-stratified 49% (<1500) / 40% (1500–3000) / 33% (>3000); discriminatory zone 1500–3000 → 1500–3500 (ACOG: conservatively high, up to 3500). Keywords updated to match.
- Verified: MTX 50 mg/m² IM; hCG days 4 and 7, ≥ 15% fall; repeat dose if < 15%; salpingectomy preferred with healthy contralateral tube; hCG > 5000 relative CI; cardiac activity relative CI.
- **Flag:** "ALL required" eligibility list omits breastfeeding (ACOG absolute CI) and other absolute CIs; ACOG relative size cutoff is > 4 cm (module leads with 3.5 cm); ACOG 2024 Rh update (PMID 39255498) — < 12 wk RhIG may be forgone for abortion/loss, 50 mcg dose — module "300 mcg regardless".
- Sources: ACOG PB 193 (2018) text; ACOG Clinical Practice Update 2024 (PMID 39255498).

### ⚠️ empiric-antibiotics-cap
- Verified: severe CAP major/minor criteria; coverage classes; MRSA/Pseudomonas risk factors (IDSA/ATS 2019).
- **Flag:** (1) IDSA non-endorsement concerns antibiotics in CAP with a positive respiratory-virus test, not "timing/threshold in non-severe CAP" (IDSA position, CID 2025, PMID 41340515; NEJM JW). (2) ATS 2025: 3–5 days for stable outpatients w/ comorbidity and non-severe inpatients; ≥ 5 d severe — module says min 5 d. (3) ATS 2025 steroid recommendations (for severe, against non-severe) absent.
- Sources: ATS CAP update AJRCCM 2025 (via Contagion Live summary); PMID 41340515.

### ⚠️ empiric-antibiotics-ed-icu (correction applied + flag)
- **Error fixed:** "Azoles have no activity against Mucorales" → fluconazole/voriconazole inactive; isavuconazole (Cresemba label: invasive mucormycosis) and posaconazole active.
- Verified (coverage classes): sepsis, HAP/VAP, urosepsis, IAI, nec fasc (+ clindamycin), febrile neutropenia (≥ 38.3 once / ≥ 38.0 × 1 h, ANC < 500), endocarditis, CLABSI, TSS, candidemia (echinocandin), IPA (voriconazole), PJP, influenza, HSV, RMSF, anthrax, plague, tularemia, botulism, lepto.
- **Flag:** aspiration row contradicts IDSA/ATS 2019 (no routine anaerobic coverage unless abscess/empyema); meningitis CT-before-LP "only if" list omits immunocompromise, CNS history, new seizure (IDSA 2004); COVID steroid "with or before first antimicrobial" is not a COVID standard; SSC 2026 (Mar 2026) not cited — suggests against routine empiric antifungals.

### ⚠️ empiric-antibiotics-outpatient
- Verified: GAS, cystitis (nitrofurantoin CrCl < 30), pyelo, AOM, sinusitis criteria, adult meningitis, cellulitis, pertussis, C. diff (IDSA/SHEA 2021), H. pylori bismuth quadruple, GC/CT (CDC 2021), syphilis, fungal and viral rows.
- **Flag:** Lyme "late disease escalates to IV ceftriaxone" vs IDSA/AAN/ACR 2020 (arthritis: oral 28 d; neuro: oral doxy or IV ceftriaxone; carditis: IV only if hospitalized). Minor: recurrent VVC ≥ 3/yr per CDC 2021 (module ≥ 4); cefotaxime unavailable in US; HCV genotyping no longer required for pangenotypic regimens.

### ⚠️ erc-2025-pediatric-life-support
- Verified vs ERC PLS 2025 (Resuscitation 215:110767) and RCUK 2025: 4 J/kg (adult max 120–200 J), escalate to 8 J/kg max 360 J; IV ≤ 5 min/2 attempts → IO; norepinephrine/epinephrine/milrinone; DBP ≥ 25/≥ 30; hydrocortisone 1–2 mg/kg; TXA 15–20 mg/kg (max 1 g) then 2 mg/kg/h ≥ 8 h; crystalloid ≤ 20 mL/kg in hemorrhage; IBW in high BMI; NLS to 24 h.
- **Flag (ERC vs RCUK mismatch):** intubation max 2 attempts in ERC (module 4 = RCUK); stacked-shock drug timing in ERC = amiodarone after failed 3rd stacked shock, epinephrine at 4 min (module = RCUK "after 5th/7th"), and the "don't cross-apply adult sequence" warning conflicts with ERC; pads AP or AL in ERC 2025 (module AP < 25 kg = RCUK/2021); 500 mL adolescent cap and hydrocortisone max 100 mg not found in ERC/RCUK text (DFTB only).
- Sources: ERC PLS 2025 full text (certifico.com mirror); RCUK PLS 2025 (resus.org.uk); DFTB summary.

### ⚠️ heart-failure-continuum (correction applied + flag)
- **Error fixed:** "H2FPEF or HFA-PEFF (score ≥ 5/9 = high probability)" → "H2FPEF (≥ 6 of 9 = high probability) or HFA-PEFF (≥ 5 of 6 = HFpEF)" (Reddy Circulation 2018, PMID 29792299; Pieske EHJ 2019, PMID 31504452).
- Verified: EMPEROR-Preserved 0.79, DELIVER 0.82, pooled 0.77 (n = 21,947); FINEARTS-HF 0.84; STEP-HFpEF BMI ≥ 30; ATTR-ACT 13.4% ARR; HCM ≥ 15/≥ 13 mm, LVOT ≥ 30; DanGer Shock 45.8% vs 58.5%, HR 0.74, safety 24.0% vs 6.2%; long-term (NEJM 2025, PMID 40888722) 16.3% ARR, ~600 days.
- **Flag:** SCAI stage mortality table and C→D callout, survivor-outcome and IABP-trend figures unsourced; SGLT2i "Class I" is ESC 2023 (ACC/AHA 2022 = 2a).

---
**Counts: 0 pass · 1 corrected · 8 flagged** (corrections also applied inside 4 of the flagged modules: ecmo-support, ectopic-pregnancy, empiric-antibiotics-ed-icu, heart-failure-continuum). `node tools/validate.mjs`: 0 errors.
