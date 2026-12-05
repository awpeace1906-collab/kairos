# Batch 11-ref-d — Reference Library (Tier-1 re-review, 2026-12-05)

Reviewer: subagent, batch `11-ref-d`. Nine long reference-library modules. Each dose, threshold, time window and guideline statement was checked against the module's cited sources and the current primary source. Three modules got minimal text edits (one `corrected`, two `flagged` with an unambiguous fix also applied). Flagged modules need maintainer judgment and will not be re-dated.

---

### ✅ rsi-seven-ps
- **Checked:**
  - Preoxygenation: NRB 15 L/min for 3 min, HFNC or NIV, SpO2 ≥ 96–99%; NIV over facemask per PREOXI.
  - Pretreatment: fentanyl 3 mcg/kg, lidocaine 1.5 mg/kg.
  - Induction agents: ketamine 1.5–2 mg/kg (1 mg/kg in shock); etomidate 0.3 mg/kg; propofol 1.5–2 mg/kg, halved in the elderly; midazolam 0.1–0.3 mg/kg.
  - Paralytics: succinylcholine 1.5 mg/kg, onset 45–60 s; rocuronium 1.2 mg/kg, duration ~45–70 min; sugammadex 16 mg/kg for immediate reversal (Bridion label).
  - Airway assessment: LEMON 3-3-2, Mallampati ≥ III.
  - CICO: scalpel–finger–bougie–tube.
  - Post-intubation ventilation: VT 6–8 mL/kg IBW, PEEP 5, I:E 1:2 (1:3–4 for obstructive disease).
  - Tube tip 3–5 cm above the carina.
  - Sedation: propofol 5–50 mcg/kg/min (Diprivan ICU label).
- **RSI trial (ketamine vs etomidate):** matches the NEJM paper. CV collapse 22.1% vs 17.0%; 28-day in-hospital death 28.1% vs 29.1%, no difference.
- **Notes (not errors):**
  - Dexmedetomidine 0.2–1.5 mcg/kg/hr goes above the Precedex label maintenance ceiling of 0.7 mcg/kg/hr. 1.5 is the common off-label/PADIS/SPICE III ceiling. Suggest marking ">0.7 off-label".
  - ATLS 11 (2025) defines sustained ETCO2 as CO2 on ≥ 7 breaths. The module says ≥ 6. Harmonise if desired.
- **Sources:**
  - Casey JD et al. NEJM 2026;394:1608-1620 (PMID 41369227).
  - Zemuron and Bridion labels (dose ranges).
  - ATLS 11 Compendium of Changes (ACS 2025).

### ⚠️ sedation-analgesia-agents
- **Verified:**
  - RSI trial: CV collapse 22.1% vs 17.0%; sepsis subgroup 30.6% vs 20.9%; no mortality difference (PMID 41369227).
  - SPICE III (n = 3,904): 90-day mortality 29.1% vs 29.1%; ~64% needed supplemental propofol; more bradycardia/hypotension (PMID 31112380).
  - Dexmedetomidine: load 1 mcg/kg over 10 min, then 0.2–0.7 mcg/kg/hr (label).
  - Remimazolam (Byfavo label): procedures ≤ 30 min. Adult dose 5 mg over 1 min, then 2.5 mg over 15 s with ≥ 2 min between doses. ASA III–IV: 2.5–5 mg, then 1.25–2.5 mg. Flumazenil available. Titrate in severe hepatic impairment.
  - Propofol sedation 25–75 mcg/kg/min.
  - PRIS threshold > 4–5 mg/kg/hr.
  - Ciprofol 0.4 mg/kg.
  - Antisialagogue doses.
- **Flag — ketamine GA-induction row is below the current Ketalar label (Rev 03/2026):**
  - Module: "0.5–2 mg/kg IV · 4–6 mg/kg IM".
  - Label: IV 1–4.5 mg/kg over ~60 s, or 0.5 mg/kg/min infusion; IM 6.5–13 mg/kg.
  - The module's ranges match textbook practice (Miller/Stoelting), so the maintainer should decide: align with the label, or annotate as off-label.
  - Same question for the procedural IM range "4–6 mg/kg": ACEP 2011 (Green) uses 4–5 mg/kg.
- **Also check:** propofol GA maintenance "50–150 mcg/kg/min". The Diprivan label lists 100–200 mcg/kg/min for healthy adults < 55 y and 50–100 for elderly/ASA III–IV. Not edited.
- **Sources:**
  - Ketalar label (accessdata.fda.gov 016812s057, 03/2026).
  - Byfavo label (drugs.com/pro).
  - PMID 41369227; PMID 31112380.

### ✏️ shock-classification
- **Corrected (SCAI stage lactate thresholds):**
  - Stage C "Lactate > 2" → **"Lactate ≥ 2"**.
  - Stage E "Lactate > 8" → **"Lactate ≥ 8"**.
  - Source: SCAI SHOCK 2022 update (Naidu et al., JACC 2022;79:933-946, PMID 35115207; CCCTN adaptation table). The 2026 SCAI draft update gives the same thresholds.
- **Corrected (POCUS table caption):**
  - The table's numbers are from **Basmaji et al., Can J Anaesth 2025** (18 studies, n = 2,088): hypovolemic 90/95, cardiogenic 95/98, distributive 78/97, obstructive 94/99, PE 92/99, tamponade 100/100.
  - The caption said "n = 1,132, 12 studies". That is Yoshida 2023 (Crit Care), whose pooled values differ.
  - Caption changed to "n = 2,088, 18 studies (Basmaji et al. Can J Anaesth 2025)".
- **Verified:**
  - Jentzer 2019 Mayo cohort (n = 10,004) mortality A–E: 3.0 / 7.1 / 12.4 / 40.4 / 67.0% (PMID 31548097).
  - Cardiogenic shock CI ≤ 2.2.
  - Septic ≈ 62% of ICU shock (SOAP II via Vincent & De Backer).
  - Sepsis-3 septic shock definition.
  - IM epinephrine 0.3–0.5 mg.
  - Neurogenic shock above T6.
  - Pulsus paradoxus > 10 mmHg.
  - 2026 penetrating-tamponade case series (Qandil et al., Injury 2026, Gaza; 24/25 survival, 0 thoracotomies, 8% recurrence; PMID 41760498).
- **Notes:**
  - ATLS 11 (2025) dropped the % blood-loss Class I–IV table. The hypovolemic paragraph's "ATLS Class I–IV, up to 40% volume loss" now refers to a superseded table. Non-load-bearing; maintainer may reword.
  - SCAI 2026 SHOCK update is pending endorsement. It may change Stage A/C definitions and arrest-modifier wording; watch for it.

### ⚠️ sodium-disorders
- **Corrected even though flagged (unambiguous formula error):**
  - Free-water deficit read "0.6 × TBW(kg) × [(Na/140) − 1]". That applies the 0.6 factor twice.
  - Changed to **"0.6 × body weight (kg) × [(Na⁺/140) − 1]"**, i.e. TBW × (Na/140 − 1), per Adrogué & Madias NEJM 2000;342:1493-9 (PMID 10816188).
- **Flags:**
  1. **Source attribution.** The module cites "ESC/ESE/ERBP hyponatremia guidance (2014, 2023 update)".
     - The 2014 guideline is ESICM/ESE/ERBP (Spasovski et al., Eur J Endocrinol 2014;170:G1 / Nephrol Dial Transplant 2014;29 Suppl 2:i1, PMID 24569496). It is not ESC.
     - I found no 2023 update. The ESE page lists only the 2014 guideline, and a 2025 ESE-endorsed survey still refers to it.
  2. **Severity table conflicts with ESE 2014.**
     - Module bands: Mild 125–134, Moderate 120–124.
     - ESE biochemical bands: mild 130–135, moderate 125–129, profound < 125. ESE bases treatment on symptom severity, not the sodium value.
     - ESE for moderately severe symptoms: a **single** 150 mL 3% infusion over 20 min. The module's Moderate row says "may repeat ×2".
     - ESE for severe symptoms: 150 mL over 20 min, repeated up to twice, until +5 mmol/L.
  3. **SIADH criteria.**
     - "Urine Na > 40 (renal salt wasting)": ESE 2014 uses > 30 mmol/L. Classic criteria use > 40.
     - Calling it "renal salt wasting" is wrong. Renal/cerebral salt wasting is a differential diagnosis, not the SIADH mechanism.
  4. **Correction limits.** "≤ 8/24 h default; ≤ 18/48 h" is defensible (US panel 2013). ESE 2014 says ≤ 10 in the first 24 h and ≤ 8 per day after. Consider stating both.
- **Verified:**
  - DDAVP for central DI 1–4 mcg IV/SC q12–24 h, consistent with the label starting dose of 2–4 mcg/day in 1–2 doses.
  - Hypernatremia correction ≤ 0.5 mEq/L/h (≤ 10–12/day), per Adrogué 2000.
  - ODS onset 2–6 days after overcorrection.
- **Sources:**
  - PMID 24569496 (ESE/ESICM/ERBP 2014).
  - PMID 10816188.
  - DDAVP injection label (drugs.com/pro).
  - ESE guideline page.
  - Beck et al., Eur J Endocrinol 2025;192:754.

### ⚠️ status-epilepticus-adult
- **Verified against AES 2016 (Glauser, PMID 26900382), ESETT 2019 and NCS 2012 (Brophy, PMID 22528274):**
  - Lorazepam 0.1 mg/kg, max 4 mg/dose, repeat once.
  - IM midazolam 10 mg.
  - Levetiracetam 60 mg/kg, max 4,500 mg.
  - Fosphenytoin 20 PE/kg.
  - Valproate 40 mg/kg.
  - ESETT: the three second-line agents are about equivalent (~45–47% cessation).
  - Midazolam infusion: 0.2 mg/kg load, then 0.05–2 mg/kg/hr.
  - Pyridoxine for INH-induced seizures.
- **Flags:**
  1. **Phase time windows differ from the cited AES 2016 algorithm.**
     - Module: benzodiazepine at "0–5 min", second-line at "5–20 min", refractory at "> 20–30 min".
     - AES 2016: stabilization 0–5 min; initial benzodiazepine 5–20 min; second therapy 20–40 min; third therapy 40–60 min.
     - The module's tighter clock may be intentional, but it is labelled as if it were the guideline.
  2. **Propofol infusion "1–15 mg/kg/hr" goes above NCS 2012.**
     - NCS 2012: 1–2 mg/kg load; start at 20 mcg/kg/min; 30–200 mcg/kg/min ≈ 1.8–12 mg/kg/hr.
     - 15 mg/kg/hr ≈ 250 mcg/kg/min, which is beyond the guideline ceiling and in the PRIS range.
  3. **Pentobarbital.**
     - Module: "5 mg/kg load → 1–5 mg/kg/hr".
     - NCS 2012: 5–15 mg/kg load (± an extra 5–10 mg/kg), ≤ 50 mg/min, then 0.5–5 mg/kg/hr. The module's load is the guideline minimum.
- **Sources:**
  - NCS SE guideline PDF (neurocriticalcare.org, Table 7/8).
  - PMID 26900382.
  - PMID 22528274.

### ⚠️ toxidromes-and-overdoses
- **Verified:**
  - NAC 3-bag: 150 mg/kg/1 h → 50 mg/kg/4 h → 100 mg/kg/16 h (Acetadote label).
  - TCA: QRS > 100 / > 160 ms; R in aVR > 3 mm; bicarbonate 1–2 mEq/kg, target pH 7.50–7.55.
  - HIE 1 U/kg then 1–10 U/kg/hr (St-Onge 2017 CCB consensus).
  - Calcium dosing.
  - Lipid emulsion 1.5 mL/kg.
  - Cyproheptadine 12 mg then 2 mg q2h.
  - NMS: bromocriptine/dantrolene.
  - Naloxone, physostigmine, atropine doubling, pralidoxime.
  - Salicylate: HD at > 90–100 mg/dL, matching EXTRIP 2015 (> 100 recommended, > 90 suggested; lower thresholds with renal impairment; also pH ≤ 7.20). Juurlink et al., Ann Emerg Med 2015;66:165, PMID 25986310.
- **Flag — "Massive ingestion" APAP bullet is outdated against the 2023 US/Canada consensus (Dart et al., JAMA Netw Open 2023;6:e2327739, PMID 37552484):**
  - "Massive ingestion" has been replaced by **"high-risk ingestion"**: ≥ 30 g, or a concentration above the new high-risk line starting at 300 µg/mL at 4 h.
  - The module's "> 150 mg/kg" is not that threshold.
  - The consensus says evidence is insufficient to recommend a specific increased NAC dose; increase only with a poison center/toxicologist.
  - The module's "consider a higher NAC loading dose" does not match. Where higher dosing is used, it usually raises the later infusion, not the load.
  - Fomepizole: "data did not support a standard recommendation".
  - The consensus also requires ≥ 300 mg/kg NAC in the first 20–24 h, continued until stopping criteria are met; and HD at APAP ≥ 900 µg/mL with acidosis or altered mental status. Both are worth adding.
- **Minor:** glucagon bolus "2–5 mg". Goldfrank/Tintinalli give 3–5 mg (50 mcg/kg), repeatable to 10 mg. Consider raising the floor.
- **Sources:**
  - PMID 37552484 (JAMA Netw Open full text).
  - PMID 25986310.

### ⚠️ trauma-primary-survey
- **Corrected even though flagged (unambiguous error against the cited 2021 field-triage guideline):**
  - "GCS ≤ 13" (a 2011-era criterion) → **"inability to follow commands (motor GCS < 6)"**.
  - Added the missing red criterion **"SpO2 < 90% on room air"**.
  - Source: Newgard et al., J Trauma Acute Care Surg 2022;93:e49-e60 (PMID 35475939); ACS field-triage handout.
- **Flags:**
  1. **Hemorrhagic-shock Class I–IV table.**
     - The module uses the old ATLS 9th-edition style table: mL/% loss; HR < 100 / 100–120 / 120–140 / > 140; urine ≥ 30 / 20–30 / 5–15.
     - ATLS 10 already changed this. **ATLS 11 (launched Sept 2025)** replaced the class table with a mild → major spectrum table that includes response to resuscitation, and **removed % blood-loss percentages** (ATLS 11 Compendium of Changes).
     - The module cites "ATLS 11th edition (2024)", so the table contradicts its own source. Needs a rewrite.
  2. **TBI blood-pressure target.**
     - Module: "MAP ≥ 80" (ATLS 10).
     - ATLS 11: adults with TBI SBP ≥ 100; SCI MAP > 90.
     - BTF 2016: SBP ≥ 100 (age 50–69) or ≥ 110 (15–49, > 70).
     - Appears in the summary, takeaway, C-row and TBI list.
  3. **Edition date.** ATLS 11th edition is 2025, not 2024.
- **Verified:**
  - xABCDE / external hemorrhage first.
  - ABC score ≥ 2 MTP trigger (in ATLS 11).
  - TXA 1 g over 10 min within 3 h, then 1 g over 8 h (CRASH-2).
  - 1:1:1 ratio (PROPPR).
  - Calcium replacement, fibrinogen/platelet/iCa targets.
  - Needle decompression at the 4th–5th ICS AAL (ATLS 11 further supports the axillary site).
  - eFAST content.
- **Sources:**
  - PMID 35475939.
  - ACS field-triage handout (facs.org).
  - ATLS 11 Compendium of Changes (2025).

### ✅ twelve-lead-stemi-criteria
- **Fifth UDMI confirmed:**
  - Mills NL et al., Eur Heart J 2026;47:5911-5958 (PMID 42661425) and JACC 2026;88:1314-1368 (PMID 42663357).
  - Three categories (primary, secondary, procedure-related ≤ 30 d); sex-specific 99th-percentile URL built into the criteria; MINOCA = myocardial *injury*, a working diagnosis. Confirmed in Zaman et al., Glob Heart 2026 (PMID 43066360) and the ACC summary.
- **ST thresholds match the 4th UDMI:**
  - ≥ 1 mm in all leads except V2–V3.
  - V2–V3: men ≥ 40 y ≥ 2 mm; men < 40 y ≥ 2.5 mm; women ≥ 1.5 mm.
  - V7–V9 ≥ 0.5 mm.
  - No public summary of the 5th UDMI reports any change to the ECG criteria.
- **Note:** the 4th UDMI posterior criterion is ≥ 0.5 mm, but **≥ 1 mm in men < 40 y**. Consider adding that qualifier. Not edited.
- **Sources:**
  - PMID 42661425, 42663357, 43066360.
  - ACC journal scan (Aug 2026).

### ✅ ventilator-management
- **Verified:**
  - PBW formulas (imperial and metric).
  - ARDSNet: VT 8 → 6 mL/kg, Pplat ≤ 30, rate ≤ 35, PaO2 55–80 / SpO2 88–95, pH 7.30–7.45.
  - Lower-PEEP/FiO2 ladder: all 8 rows match ARDSNet.
  - Driving pressure < 15 (Amato 2015).
  - Static compliance.
  - Boles 2007 weaning classes.
  - RSBI 105.
  - Cuff-leak steroids ≥ 4 h before extubation (ATS/ACCP 2017).
  - Hernández 2016 high-risk criteria.
  - Post hoc ≥ 4 risk factors: NIV 23.9% vs HFNC 45.7% reintubation. Verified in Hernández et al., J Intensive Care 2022;10:43 (non-prespecified post hoc).
  - TracMan (≤ 4 d vs ≥ 10 d, n = 909).
  - Asthma strategy, waveform/alarm content.
- **Note:**
  - The 2022 SHEA/IDSA/APIC compendium says routine chlorhexidine oral care is no longer recommended. "Keep only for cardiac surgery" is an interpretation (older meta-analytic benefit was confined to cardiac surgery). Acceptable.
- **Sources:**
  - Hernández G et al., J Intensive Care 2022;10:43.
  - ARDSNet NEJM 2000 (cited).

---

**Counts:** 9 modules — **3 pass** (rsi-seven-ps, twelve-lead-stemi-criteria, ventilator-management), **1 corrected** (shock-classification), **5 flagged** (sedation-analgesia-agents, sodium-disorders, status-epilepticus-adult, toxidromes-and-overdoses, trauma-primary-survey).

**Edits applied:**
- shock-classification: 2 lactate thresholds and the POCUS caption.
- sodium-disorders: free-water deficit formula.
- trauma-primary-survey: field-triage GCS criterion and SpO2 criterion.

`node tools/validate.mjs`: 0 errors. The 4 warnings are pre-existing and in other modules.
