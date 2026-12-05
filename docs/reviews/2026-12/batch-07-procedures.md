# Batch 07 — procedures (Tier-1 re-review, 2026-12-05)

Reviewer note: the full text of the ASRA 5th-edition anticoagulation guideline could not be retrieved. The publisher and several guideline-summary sites refused automated access. Neuraxial values were therefore checked against secondary summaries and the module is flagged. Local anesthetic and LAST values were verified only and never edited, per the protocol.

### ✏️ airway-management-flow
- Plan structure: A intubation, B SGA, C final face mask, D scalpel–bougie–tube FONA. Attempt limits: 3 + 1 by a more experienced operator; SGA ≤ 3 attempts. All of this is **unchanged in DAS 2025** (Ahmad et al., BJA 2026;136:283-307, PMID 41203471, e-pub Nov 2025). DAS 2025 also says "videolaryngoscope first line whenever possible" (matches the module's "Default to VL"), continuous waveform capnography as the gold standard (matches), and an eFONA of a no. 10 scalpel, bougie and 6.0 tube (matches "scalpel-bougie").
- **Issue:** the module attributed the attempt limits to DAS 2015, which DAS 2025 superseded after the last review.
- **Fix (s4):** "DAS 2015: no more than 3 attempts" → "DAS 2015 and DAS 2025: no more than 3 attempts".
- **Fix (s5):** "(DAS 2015 Plan B; up to 3 attempts)" → "(DAS 2015/2025 Plan B; up to 3 attempts)".
- COVALENT (Schmid et al., JAMA Netw Open 2026;9(8):e2625965, PMID 42545700): first-pass 87.6% VLH, 82.9% VLM, 78.2% DL ✓. Lip/dental/blood complications 10.9% vs 23.2% vs 24.1% ✓.
- Intracuff lidocaine: meta-analysis (Lam et al., PLoS One 2015, PMID 26288276) gives an early sore-throat RR of 0.46 ✓ and a cough RR of 0.41–0.43; the module's "~0.3–0.4" is close enough and not load-bearing. A 19:1 mix of 2% lidocaine to 8.4% bicarbonate was confirmed in an RCT (PMC11020563) ✓.
- Note (no edit): DAS 2025 prefers HFNO above 30 L/min for apnoeic oxygenation in patients at risk of a difficult airway. The module's NC at 15 L/min is framed as low-risk, so it is not wrong, but the maintainer may want to add the HFNO option.

### ✏️ awake-intubation
- Topical lidocaine ceiling of 9 mg/kg lean body weight ✓. Glycopyrrolate IV 0.1–0.2 mg, so the module's 0.2 mg is within range ✓. Two-point confirmation, and induction only after it ✓. All checked against the DAS ATI guideline (Ahmad et al., Anaesthesia 2020;75:509-528, PMID 31729018).
- Dexmedetomidine: the module's 1 mcg/kg over 10 min, then 0.2–0.7 mcg/kg/h, matches the Precedex label for awake fiberoptic intubation and procedural sedation. DAS lists 0.5–1 mcg/kg over 5 min, then 0.3–0.6. Both are acceptable ✓.
- Dexmedetomidine vs remifentanil hypoxaemia RR 2.47 ✓ (Tang et al., Medicine 2021, PMID 33832107). INTUBE 45.2% ✓ (Russotto et al., JAMA 2021, PMID 33755076).
- **Issue:** the DSI fallback gave "a dissociative dose of ketamine (~0.3 mg/kg …)". 0.3 mg/kg is sub-dissociative. The source study (Weingart et al., Ann Emerg Med 2015;65:349-355, PMID 25447559) used 1 mg/kg, then 0.5 mg/kg aliquots until dissociated.
- **Fix:** "(~0.3 mg/kg reported for the apnea-free window)" → "(1 mg/kg IV, then 0.5 mg/kg aliquots until dissociated — Weingart 2015)".
- Note: the "propensity-matched 2.2% vs 22% vs 47%" source is in the sources list only, not in the body. It was not verified and is not load-bearing.

### ✅ fracture-splinting-guide
- Open fracture: IV antibiotics within 1 h, cefazolin 2 g, gram-negative cover for gross contamination and penicillin for farm injuries. This matches EAST 2011 open-fracture practice management.
- Compartment syndrome: ΔP < 30 mmHg ✓.
- Acceptable alignment ✓:
  - Distal radius: ≤ 2–3 mm shortening, ≤ 5–10° dorsal tilt, ≤ 2 mm step.
  - Humeral shaft (Klenerman): < 20° anterior, < 30° varus/valgus, < 3 cm shortening.
  - Proximal humerus (Neer): > 1 cm / > 45° / GT > 5 mm.
  - Metacarpal and boxer's thresholds are within the published ranges; ≤ 40° is the conservative end.
- Other cut-offs ✓: mallet 6–8 weeks continuous; Jones NWB 6–8 weeks; Lisfranc > 2 mm diastasis; patella < 2–3 mm; plateau > 2–3 mm step; knee-dislocation ABI < 0.9; radial nerve palsy ~10–18% (Shao meta-analysis 11.8%).
- Pediatric: SALTR; toddler's fracture 9 months–3 years; buckle fracture managed with a removable splint and no routine follow-up (consistent with the FORCE trial).
- Note (no edit): the module sends Gartland II and III to "EMERGENT" CRPP. AAOS 2011 allows delayed CRPP when there is no vascular compromise. The module errs conservative; maintainer may refine.
- Sources: StatPearls, Roberts & Hedges, AAOS/OrthoBullets, EAST 2011 open-fracture guideline.

### ⚠️ laceration-repair
- Correct: irrigation 50–100 mL per cm ✓ (AAFP 2017). Suture removal: face 3–5 days ✓, scalp 7–10 ✓, hand 10–14 ✓. Staples not on face, neck, hands or feet ✓. Delayed primary closure at 72–96 h ✓.
- **Issue 1 (bite prophylaxis):** the module gives amoxicillin-clavulanate for 5–7 days. IDSA 2014 SSTI recommends 3–5 days of pre-emptive therapy (Stevens et al., CID 2014;59:e10-52, PMID 24973422). Suggested fix: "5–7 days" → "3–5 days".
- **Issue 2 (trunk suture removal):** the module gives 6–10 days. AAFP (Forsch 2008, and Forsch 2017 Table 5, PMID 28671402) gives 10–14 days. AAFP has no entries for ear (5–7) or joint (14).
- **Issue 3 (primary-closure window):** the module gives < 6–8 h for trunk and extremity. AAFP 2017 says up to 18 h for non-infected wounds from clean objects and 24 h for head wounds.
- No edit made: removal timing is expert opinion and needs the maintainer to choose a reference.

### ⚠️ last-lipid-rescue
- Correct ✓:
  - Re-bolus once or twice and double the infusion to 0.5 mL/kg/min; upper limit about 12 mL/kg.
  - Epinephrine ≤ 1 mcg/kg; avoid vasopressin, calcium-channel blockers, beta-blockers and local anesthetics.
  - Benzodiazepines first; avoid large propofol doses; propofol is not a lipid substitute.
  - Infusion 0.25 mL/kg/min.
- **Issue 1 (source):** "ASRA Practice Advisory … 2023" does not exist in PubMed. The current documents are:
  - the Third ASRA Practice Advisory (Neal et al., RAPM 2018;43:113-123, PMID 29356773);
  - the ASRA LAST checklist, 2020 version (Neal, Neal & Weinberg, RAPM 2021;46:81-82, PMID 33148630).
- **Issue 2 (bolus):** the module says "1.5 mL/kg lean body weight over ~1 min". The 2017/2020 checklist says:
  - over 70 kg: 100 mL over 2–3 min, then 200–250 mL over 15–20 min;
  - under 70 kg: 1.5 mL/kg over 2–3 min, then 0.25 mL/kg/min by ideal body weight.
  "Over 1 min" with lean body mass is 2012 wording. This also conflicts with pocus-nerve-block-checklist, which says IBW over 2–3 min.
- **Issue 3 (continue):** the module says 10–15 min after stability. A protocol derived from the 2020 checklist says at least 15 min; confirm against the checklist figure.
- No edit made (LAST content).

### ⚠️ neuraxial-anticoagulation
- Full text of the ASRA 5th edition (Kopp et al., RAPM, PMID 39880411; PubMed lists the issue as 2026;51(11):1233-1261) was not retrievable. Checked against:
  - nerveblock.co.uk ASRA 2025 column;
  - Boards Academy ASRA 5th-edition summary;
  - the LLM-adherence study (PMC13481510), which quotes the DOAC < 30 ng/mL and anti-Xa ≤ 0.1 IU/mL thresholds.
- Consistent ✓:
  - DOACs, high dose: 72 h for apixaban, rivaroxaban and edoxaban.
  - DOACs, low dose: apixaban 36 h; rivaroxaban 24 h (30 h if CrCl < 30); edoxaban has no approved low dose.
  - Dabigatran: high dose 72 h, 120 h if CrCl 30–49, avoid below 30 unless a level confirms < 30 ng/mL; low dose 48 h.
  - Levels: DOAC < 30 ng/mL or anti-Xa ≤ 0.1 IU/mL clears the block.
  - DOAC restart: low dose 6 h, high dose 24 h.
  - UFH SC: low dose 4–6 h; up to 20,000 U/day 12 h; more than 20,000 U/day 24 h.
  - UFH IV: stop 4–6 h before; resume no sooner than 1 h after the needle.
  - LMWH: 12 h low dose, 24 h high dose; next dose ≥ 4 h after catheter removal.
  - Warfarin: 5 days and a normal INR; remove the catheter at INR < 1.5.
  - P2Y12: clopidogrel 5–7 d, prasugrel 7–10 d, ticagrelor 5 d.
  - Fondaparinux low dose: 36–42 h; 58 h if CrCl 30–50; avoid below 30.
  - Thrombolytics: 48 h plus normal clotting including fibrinogen.
- **Not verified (flag):**
  1. "LMWH CrCl < 30 → double the wait times". The one summary that covers it describes an anti-Xa ≤ 0.1 IU/mL check (particularly age > 75 or CrCl ≤ 30) instead of doubling.
  2. High-dose fondaparinux: 70 h (younger) and 105 h (elderly).
  3. Cangrelor 3 h, cilostazol 2 d, GP IIb/IIIa 4–8 h and 24–48 h. These match the 4th edition; the 5th-edition wording was not seen.
  4. The platelet check after more than 4 days of heparin.
- Also: the buildNote says the source carousel was missing 2 slides.
- No edit made.

### ⚠️ pocus-nerve-block-checklist
- Correct ✓: lipid 1.5 mL/kg IBW over 2–3 min, then 0.25 → 0.5 mL/kg/min; avoid vasopressin, CCBs and beta-blockers; monitor at least 30 min after injection; 4–6 h after cardiovascular instability; injection pressure < 15 psi; aspiration false negatives about 2%; recovery may take more than 60 min.
- **Issue 1 (test dose):** the module says "3 mL test dose … HR rise > 20 bpm". The ASRA advisory uses epinephrine 10–15 mcg, with a positive test being an HR rise ≥ 10 bpm or SBP rise ≥ 15 mmHg. The 20 bpm criterion failed in beta-blocked patients (Virginia Mason crossover study, RAPM). The epinephrine mcg content is not stated.
- **Issue 2:** "repeat the bolus once at 5 min" and "max ~12 mL/kg in the first 30 min" mix 2012 and 2017 checklist wording. The 2017/2020 checklist says repeat once or twice for persistent instability, with an overall limit of about 12 mL/kg.
- **Issue 3:** "10–100 mcg epinephrine boluses" is 2012 wording; the current advisory says ≤ 1 mcg/kg.
- **Issue 4:** the post-injection node says LAST can be delayed "up to 30 min", but last-lipid-rescue says up to about 60 min.
- **Issue 5:** the sources cite an "ASRA Practice Advisory (2023)", which does not exist, and "SOAP Regional Anesthesia Guidelines", which is unclear.
- No edit made (LAST content).

### ✅ procedural-sedation-workflow
- Checked against ACEP Clinical Policy 2014 (Godwin et al., Ann Emerg Med 2014;63:247-258, PMID 24438649):
  - Fasting is not a reason to delay emergent procedural sedation ✓.
  - Capnography as an adjunct ✓.
  - A dedicated person, besides the proceduralist, for continuous monitoring ✓.
- Reversal agents ✓. Modified Aldrete ≥ 9 for discharge ✓ (Aldrete, J Clin Anesth 1995;7:89-91, PMID 7772368). The escort and no-driving advice is standard.
- No numeric doses in the module. No content change.

---
**Counts: 2 pass · 2 corrected · 4 flagged (8 modules)**
