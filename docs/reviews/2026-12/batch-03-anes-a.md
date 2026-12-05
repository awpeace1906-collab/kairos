# Batch 03-anes-a — Tier-1 re-review (2026-12-05)

Anesthesia drug cards imported from AnesCalc (all previously cited only the import). Checked against FDA labels (drugs.com/pro, DailyMed, accessdata.fda.gov, Pfizer labeling) plus guidelines/primary papers where the card uses off-label or guideline dosing. LA max-dose and LAST values were verified only, never edited.

### ✏️ 4-factor-pcc-kcentra
- Checked: INR 2–<4 → 25 u/kg (max 2500); 4–6 → 35 u/kg (max 3500); >6 → 50 u/kg (max 5000) ✓; vitamin K concurrently ✓; CI anaphylaxis/heparin, DIC, known HIT ✓ (Kcentra contains heparin ✓); FII t½ ~60 h, FVII ~4–5 h ✓.
- Fixed: (1) "Max infusion rate 8–12 mL/min" → "0.12 mL/kg/min (~3 units/kg/min), max 8.4 mL/min (~210 units/min)" per label §2.3. (2) Half-lives "FIX ~24h, FX ~40h" → "FIX ~42h, FX ~32h" (label Table 9 means 42.4 h / 31.8 h). (3) "PEDIATRIC: Same weight-based dosing" → not studied per label; off-label. (4) "andexanet alfa is FDA-approved alternative" → withdrawn from US market Dec 2025. (5) Volume "~25 mL" → "~70–200 mL (25–50 u/kg at ~25 u/mL)" (500 U vial reconstituted in 20 mL). (6) Pearl attribution "based on ANNEXA-4 and earlier PCC vs FFP RCTs" → "Sarode 2013; Goldstein 2015" (ANNEXA-4 studied andexanet, not PCC).
- Not changed (style): cost pearl still compares with andexanet; "Target INR <1.5" (label trials used ≤1.3 at 30 min).
- Sources: Kcentra PI (https://www.drugs.com/pro/kcentra.html); FDA Andexxa safety communication 12/18/2025 (https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/update-safety-andexxa); Sarode Circulation 2013 (PMID 23935011); Goldstein Lancet 2015 (PMID 25728933).

### ✅ aminocaproic-acid-amicar
- Checked: IV 4–5 g over first hour then 1 g/h ~8 h ✓; oral 5 g first hour then 1 g/h ✓; t½ ~2 h ✓; CI active intravascular clotting ✓; CPK monitoring with long-term use ✓; ">24 g/day" mirrors label note on bleeding-time prolongation ✓. Dental 75 mg/kg q6h is within the published 50–100 mg/kg q6h (max 24 g/day) hemophilia regimens.
- Style notes (not errors): upper-urinary-tract hematuria is a label warning ("should not be used ... unless benefits outweigh the risk"), card calls it a contraindication (more conservative); "GENERALLY PREFERRED OVER TXA for situations where lower potency is desirable" reads oddly; cardiac-surgery regimen is off-label practice.
- Sources: Aminocaproic Acid Injection PI, Hospira (https://labeling.pfizer.com/ShowLabeling.aspx?id=4318); Amicar oral (https://Drugs.com/dosage/amicar.html).

### ⚠️ andexanet-alfa-ondexxya
- Checked ✓: 400 mg at 30 mg/min + 4 mg/min ×120 min (480 mg); 800 mg + 8 mg/min ×120 min (960 mg); label limited to apixaban/rivaroxaban; anti-FXa assays unsuitable after andexanet.
- Issue 1 (dose selection): label Table 2 — low dose for rivaroxaban ≤10 mg / apixaban ≤5 mg at any timing, or any dose if last dose ≥8 h; high dose only for higher/unknown dose with last dose <8 h or unknown. Card restricts low dose to "within 8h" and sends "timing unknown" to high dose even for known low doses (dosing field + "DOSE SELECTION TIP" pearl).
- Issue 2: pearls "ONLY FDA-APPROVED SPECIFIC REVERSAL AGENT" and PCC-vs-andexanet cost comparison are outdated (FDA 12/18/2025: risks outweigh benefits; AstraZeneca requested BLA withdrawal, US sales ended 12/22/2025). Card framing needs maintainer decision.
- Issue 3: "Use HEMO ScreenTM" assay advice and "anti-Xa rebound 2–18h" are not in the label — unverified.
- Sources: Andexxa PI rev 5/2025 (https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2d9d90a6-63e6-46ef-96ff-dd6519ae7b6c; https://fda.gov/media/113279/download); CCJM table summary (https://www.ccjm.org/content/88/2/98/tab-figures-data); FDA safety communication (above).

### ✅ atropine
- Checked: label adult antivagal 0.5–1 mg; bradyasystolic arrest 1 mg q3–5 min, 3 mg max ✓; AHA 2025 ACLS bradycardia 1 mg q3–5 min, max 3 mg ✓ (ACLS line); AHA 2025 PALS 0.02 mg/kg, min 0.1 mg, max single 0.5 mg ✓; neostigmine pairing 0.02 mg/kg, antisialagogue 0.01 mg/kg IV ✓.
- Notes: AHA 2025 adult first dose is 1 mg (card's "0.5–1 mg" matches the label, not ACLS); label lists no contraindications (card lists clinical CIs); PALS writing group (2025) keeps the 0.1 mg minimum for bradycardia but it was removed for intubation premedication in 2015, so "absolute minimums" is slightly overstated.
- Sources: Atropine Sulfate Injection PI, Hospira 11/2020 (https://www.accessdata.fda.gov/drugsatfda_docs/label/2020/021146Orig1s025lbl.pdf); AHA 2025 ACLS bradycardia algorithm (https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-Bradycardia-250514.pdf); AHA 2025 PALS bradycardia algorithm (https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-PALS-Bradycardia-250121.pdf); AHA writing group response on PALS atropine.

### ⚠️ bupivacaine-hyperbaric-0-5
- Issue 1: card is "0.5% + 8% dextrose, SG ~1.023" (UK/EU Marcain Heavy) but the US product is Marcaine Spinal 0.75% (7.5 mg/mL) in 8.25% dextrose, SG 1.030–1.035 at 25°C. The card's mL→mg math uses 7.5 mg/mL (1.4–1.6 mL = 10.5–12 mg; 0.5–1.5 mL = 3.75–11.25 mg), so it is internally inconsistent with its own title.
- Issue 2: C-section dose — label 7.5–10.5 mg (1–1.4 mL); card 10.5–12 mg (1.4–1.6 mL).
- Issue 3: IT morphine 100–200 mcg — SOAP ERAC 2021 recommends 50–150 mcg.
- Issue 4: onset — label sensory onset generally within 1 min (card 3–5 min).
- Not edited because the intended concentration is ambiguous.
- Sources: Marcaine Spinal PI (https://labeling.pfizer.com/ShowLabeling.aspx?id=4374); Bollag et al. Anesth Analg 2021;132:1362-1377 (PMID 33177330).

### ⚠️ bupivacaine
- LA max dose (verified, not edited): label Table 3 up to 175 mg plain / 225 mg with epi; ≤400 mg/24 h. Card's 2.5 mg/kg / 3 mg/kg are the conventional per-kg equivalents — consistent.
- Checked ✓: protein binding ~95%; 0.75% not recommended for obstetric anesthesia (boxed warning).
- Issue 1: CI "IV administration (except Exparel per specific protocol)" — wrong; Exparel is not for IV use; the label contraindication is IV regional anesthesia (Bier block).
- Issue 2: CI "obstetric paracervical block (0.75%)" — label contraindicates paracervical block for all concentrations.
- Issue 3: pearl "Hyperbaric 0.5% (with 8% dextrose) most common for spinal in the US" — US product is 0.75% in 8.25% dextrose.
- Issue 4 (LAST, do not edit): lipid "1.5 mL/kg bolus; repeat PRN" omits the ASRA 2017 checklist regimen (>70 kg: 100 mL over 2–3 min then 200–250 mL over 15–20 min; ≤70 kg: 1.5 mL/kg then 0.25 mL/kg/min; upper limit ~12 mL/kg).
- Sources: Marcaine PI (https://labeling.pfizer.com/ShowLabeling.aspx?id=4373); Marcaine Spinal PI (above); Neal JM et al. Reg Anesth Pain Med 2018;43:150-153 (PMID 29356775).

### ⚠️ chloroprocaine-nesacaine
- Checked ✓: 3% epidural use; test dose 3 mL of 3%; onset 6–12 min (card 5–10); duration up to 60 min; in-vitro t½ 21–25 s; methylparaben product not for epidural/caudal.
- LA max dose: none on card (label 11 mg/kg ≤800 mg plain; 14 mg/kg ≤1000 mg with epi). Not edited.
- Issue: "wait ≥30 min before neuraxial opioid (receptor competition)" (caution + pearl) has no primary source for the interval or mechanism; "EDTA → hypocalcemia" is unsupported (EDTA formulations were linked to back pain); omits that 1% chloroprocaine (Clorotekal) is FDA-approved intrathecally.
- Sources: Nesacaine PI (https://www.drugs.com/pro/nesacaine.html).

### ✅ cisatracurium
- Checked ✓: intubation 0.15–0.2 mg/kg; time to max block 3.5/2.9 min; clinically effective duration 55/65 min; maintenance 0.03 mg/kg (~q20 min after first); infusion 1–2 (OR, after 3) and 3 mcg/kg/min ICU (0.5–10.2); 10 mL multi-dose vials contraindicated <1 month and low-birth-weight infants (benzyl alcohol).
- Note: neostigmine 0.07 mg/kg max 5 mg is within the Bloxiverz range (0.03–0.07 mg/kg, ≤5 mg); the "at TOF ≥T4" pairing with the top dose is a style point.
- Sources: Nimbex PI (https://www.drugs.com/pro/nimbex.html).

### ⚠️ cocaine-4-10
- LA max dose (not edited): card "MAX 3 mg/kg, absolute max 200 mg"; Goprelto label "should not exceed 160 mg, or 3 mg/kg" per procedure.
- Also: no FDA-approved 10% product; label contraindication is hypersensitivity only (MAOI "absolute CI" and CAD/HTN CIs are clinical cautions).
- Sources: Goprelto PI 2023 (https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/209963s005lbl.pdf).

### ⚠️ dantrolene
- Checked ✓: 2.5 mg/kg rapid IV, repeat until response, >10 mg/kg may be needed (MHAUS); 20 mg vial in 60 mL sterile water; 100% O2 at 10 L/min; UO >1 mL/kg/h; hotline 1-800-644-9737; avoid CCB (label: hyperkalemia/CV collapse with verapamil).
- Issue 1: "Hepatotoxicity with prolonged oral use (not acute IV)" — Revonto label reports hepatotoxicity after IV dantrolene.
- Issue 2: "MAX documented 30 mg/kg" — not in current MHAUS text or label (label max cumulative 10 mg/kg).
- Issue 3: "Also used for ... serotonin syndrome with rigidity" — Boyer & Shannon NEJM 2005 do not recommend dantrolene for serotonin syndrome.
- Note: Ryanodex (250 mg in 5 mL) not mentioned.
- Sources: Revonto PI (https://www.drugs.com/pro/revonto-injection.html); MHAUS Managing a Crisis (https://www.mhaus.org/healthcare-professionals/managing-a-crisis/); Boyer EW, Shannon M. NEJM 2005;352:1112-1120 (PMID 15784664).

### ✅ desflurane
- Checked ✓: boiling point 22.8°C; <0.02% metabolized; CI MH susceptibility, pediatric inhalation induction, hepatic dysfunction after halogenated agents; marked HR increase with rapid concentration rise. MAC ~6% (31–65 yr)–7.3% (18–30 yr) and blood/gas 0.42 match standard values.
- Note: "true context-insensitive half-time" is loose wording.
- Sources: Suprane PI (https://www.drugs.com/pro/suprane.html).

### ⚠️ desmopressin-ddavp
- Checked ✓: 0.3 mcg/kg IV over 15–30 min in 50 mL NS (10 mL if ≤10 kg); FVIII >5%; 30 min pre-procedure; DI 2–4 mcg/day IV/SC; Stimate 150/300 mcg by weight.
- Issues vs 2026 injection label: CrCl <50 mL/min and hyponatremia/history of hyponatremia are contraindications (card: caution only at CrCl <10); hemostatic dose capped at 20 mcg; repeat allowed after 8–12 h then daily (card: "24h minimum" and "q12–24h" in conflict); hemostatic route IV only (card lists SQ); intranasal DI 10–40 mcg/day, not per dose q8–12h; intranasal enuresis indication removed in 2007.
- Sources: Desmopressin Acetate Injection PI rev 6/2026 (https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=673cd9ab-b714-49ee-9ce7-c99be605c30e).

### ✅ droperidol
- Checked ✓: boxed warning (12-lead ECG before giving; don't give if QT prolonged); CI known/suspected QT prolongation; onset 3–10 min; adult PONV 0.625–1.25 mg and peds 10–15 mcg/kg (max 1.25 mg) per Fourth Consensus PONV guideline; Dec 2001 boxed warning.
- Notes: label duration of sedation 2–4 h (card 3–6 h, antiemetic duration loosely defined); Parkinson's and pheochromocytoma are not label CIs (pheo is a label precaution).
- Sources: Droperidol PI (https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=147e033d-d997-4ef6-8bb5-a9ba372590b2); Gan TJ et al. Anesth Analg 2020;131:411-448 (PMID 32467512).

### ✏️ enoxaparin-lmwh
- Checked ✓: 1 mg/kg q12h / 1.5 mg/kg daily; ACS 1 mg/kg q12h with 0.3 mg/kg IV if last SC dose >8 h before PCI; CrCl <30 → 30 mg daily prophylaxis / 1 mg/kg daily treatment; t½ 4.5 h single dose; HIT contraindication; ASRA 2018 pre-procedure holds 12 h/24 h and post-puncture 12 h/24 h.
- Fixed: (1) "consider andexanet alfa (FDA-approved for LMWH reversal)" → never approved for LMWH, withdrawn from US Dec 2025. (2) "Protamine neutralizes ~60% of anti-IIa; anti-Xa ~60%" → protamine neutralizes anti-IIa; anti-Xa max ~60% (Lovenox label §10). (3) Neuraxial pearl "12h/24h after catheter removal" → next dose ≥4 h after removal; therapeutic: remove catheter ≥4 h before first dose, resume ≥24 h (48 h high-bleeding-risk) after puncture (ASRA 2018). (4) Fondaparinux "Shorter t½ than enoxaparin" → longer, 17–21 h (Arixtra label). (5) Reversal field updated to match.
- Notes (not changed): prophylaxis timing "start 12h before" fits hip surgery; label abdominal surgery is 2 h pre-op; "Hip/knee 40 mg daily" — label 40 mg daily is hip only.
- Sources: Lovenox PI (https://www.drugs.com/pro/lovenox.html); Arixtra PI (https://drugs.com/pro/arixtra.html); Horlocker TT et al. RAPM 2018;43:263-309 (PMID 29561531) via OpenAnesthesia summary (https://www.openanesthesia.org/asra_guidelines_-_epid_cath_removal); Andexxa PI.

### ⚠️ ephedrine
- Issue: FDA-approved ephedrine sulfate injection: 5–10 mg IV bolus, total ≤50 mg, IV only, no contraindications. Card: 5–25 mg bolus, no total ceiling, IM 25–50 mg pre-spinal (off-label route).
- Checked ✓: fetal acidosis vs phenylephrine; tachyphylaxis.
- Sources: Ephedrine Sulfate Injection PI NDA 213994 (https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/213994s004lbl.pdf).

### ✏️ epinephrine
- Checked ✓: arrest 1 mg IV/IO q3–5 min (AHA 2025); anaphylaxis 0.3–0.5 mg IM (label, adults/≥30 kg); contraindications none (label); t½ <5 min; epidural test dose 15 mcg.
- Fixed: "Tall man letters REQUIRED per ASTM: EPINEPHrine" → "Tall man lettering per ISMP list: EPINEPHrine" (EPINEPHrine/ePHEDrine is on ISMP's recommended list, not FDA's; ASTM does not set tall-man lettering).
- Notes: infusion 0.01–0.5 mcg/kg/min is practical range; label septic-shock range is 0.05–2 mcg/kg/min. IV anaphylaxis 0.1–0.2 mg titrated is off-label (perioperative guidelines vary, 50 mcg to 100–200 mcg by grade).
- Sources: Adrenalin PI 2026 (https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/204640Orig1s022lbl.pdf); ISMP tall man list (https://online.ecri.org/hubfs/ISMP/Resources/ISMP_Look-Alike_Tallman_Letters.pdf).

### ⚠️ etomidate
- Checked ✓: 0.2–0.6 mg/kg (usual 0.3); onset <1 min; duration 3–5 min; myoclonus ~32%; not recommended <10 yr or obstetrics.
- Issue: pearl "NOT preferred for RSI in septic patients" stated as fact; RSI trial (Casey NEJM 2026, n=2365): 28-day mortality ketamine 28.1% vs etomidate 29.1% (NS), cardiovascular collapse 22.1% vs 17.0% (worse with ketamine). Adrenal suppression label ~6–8 h (card 6–12 h).
- Sources: Amidate PI (https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/018227s032lbl.pdf); Casey JD et al. NEJM 2026;394:1608-1620 (PMID 41369227, doi 10.1056/NEJMoa2511420).

### ✏️ famotidine
- Checked ✓: 20 mg IV; IV max effect within 30 min; duration 10–12 h; renal dose reduction for CNS AEs; contraindication hypersensitivity incl. H2RA cross-sensitivity. Pediatric 0.5 mg/kg (max 20 mg) is within the label's studied range (start 0.25 mg/kg, ≤40 mg/day).
- Fixed: "accumulation of active metabolite" → "accumulation of famotidine; dose-reduce per label" (the only human metabolite is the S-oxide, which is not an active metabolite).
- Note: "Mendelson threshold" for pH 2.5 is a loose attribution (the threshold comes from Teabeaut 1952 / Roberts & Shirley 1974).
- Sources: Famotidine injection PI (https://www.rxlist.com/famotidine-injection-drug.htm).

---
**Counts: 18 modules — 5 pass, 4 corrected, 9 flagged.** validate.mjs: 0 errors after edits.
