# Batch 05-anes-c — Kairos Tier-1 re-review (2026-12-05)

Reviewer: subagent. Scope: 17 AnesCalc-imported anesthesia drug cards. All cited only the AnesCalc import; each was checked against FDA labeling (DailyMed / accessdata.fda.gov / drugs.com/pro copies) and, where the card uses guideline/off-label dosing, the guideline or primary paper. LA max-dose values were verified only (never edited).

### ✅ nitrous-oxide
- Checked: MAC 104% at age 40 (Mapleson 1996: N2O 104%; Hornbein 1982: 1.04 atm); blood/gas 0.47; adjunct 50–70%, labor 50:50, sedation 25–50%; CIs (closed gas spaces, B12 deficiency); diffusion hypoxia/100% O2; B12/methionine synthase inactivation.
- Sources: Hornbein TF et al. Anesth Analg 1982;61:553-6 (PMID 7201254); Mapleson WW. Br J Anaesth 1996;76:179-85 (PMID 8777094).

### ⚠️ norepinephrine
- Checked: Levophed label initial 8–12 mcg/min, maintenance 2–4 mcg/min; CI "None"; phentolamine 5–10 mg in 10–15 mL NS; infuse into large vein. Card's 0.01–3 mcg/kg/min is off-label weight-based critical-care dosing (acceptable).
- Issue 1: "peripheral IV acceptable for up to 4h per ... Loubani et al." — Loubani & Green 2015 (PMID 25669592) gives no 4-h threshold (injury events median 24 h; 85% distal to antecubital/popliteal fossa).
- Issue 2: "superior to dopamine in reducing arrhythmias and mortality in septic shock (De Backer NEJM 2010)" — SOAP II (PMID 20200382): fewer arrhythmias, but no significant mortality difference overall (48.5% vs 52.5%, P=0.10) or in septic shock; excess mortality with dopamine only in cardiogenic shock subgroup.
- Sources: Levophed FDA PI (2020 PLR); PMID 25669592; PMID 20200382.

### ⚠️ ondansetron
- Checked: Zofran inj label — PONV 4 mg IV; peds 1 mo–12 y ≤40 kg 0.1 mg/kg, >40 kg 4 mg; CI hypersensitivity, apomorphine; "avoid" in congenital long QT (W&P, not CI); second 4 mg dose after failed prophylaxis gives no additional control.
- Guideline changed since last review: Fifth Consensus PONV Guidelines (Gan et al., Anesth Analg, epub 2025-11-14; 2026;143:497-513, PMID 41237407): ondansetron 4 mg IV or 16 mg PO at end of surgery; rescue after failed prophylaxis with a different class; repeat 5-HT3 only if >6 h.
- Issue: "PONV rescue: 1 mg IV" / "rescue dose is 1 mg, not a full 4 mg repeat" not supported; "Oral preop: 8 mg PO" vs label and 5th consensus 16 mg PO.
- Sources: Zofran injection FDA PI; PMID 41237407.

### ⚠️ phenylephrine
- Checked: Biorphen/Vazculep labels — bolus 40–100 mcg q1–2 min, total not to exceed 200 mcg; infusion start 10–35 mcg/min, max 200 mcg/min; CI "None"; severe bradycardia/↓CO warning.
- Issue 1: bolus "50–200 mcg" exceeds labeled bolus (40–100).
- Issue 2: CI list "Bradycardia; severe hypovolemia; hypothyroidism (extreme sensitivity)" not in label; "hypothyroidism" likely an error (hyperthyroidism is the classic caution).
- Issue 3: "2017 ASA/SOAP consensus" does not exist; the relevant document is Kinsella et al. international consensus, Anaesthesia 2018 (PMID 29090733) — prophylactic infusion starting 25–50 mcg/min.
- Sources: Biorphen FDA PI 2019 (accessdata 212909s000lbl); Vazculep FDA PI; PMID 29090733.

### ✏️ propofol
- Checked: Diprivan label — induction <65 y 2–2.5 mg/kg; elderly/ASA III–IV 1–1.5 mg/kg; maintenance 100–200 mcg/kg/min (6–12 mg/kg/h); MAC sedation 100–150 init, 25–75 mcg/kg/min maintenance; onset within 40 s; 100 mg/mL soybean oil, 12 mg/mL egg phospholipids. Card's 1–2.5 and 1 mg/kg induction values sit at/below label lower bounds (conservative; noted, not changed). Antiemetic 10–20 mcg/kg/min is off-label literature dosing.
- Fix: CI "Hypersensitivity to egg or soy products" → "Hypersensitivity to propofol or any component; history of anaphylaxis to eggs, egg products, soybeans or soy products" (current label Section 4).
- Sources: Diprivan FDA PI.

### ✏️ protamine-sulfate
- Checked: protamine label — each mg neutralizes ≥100 USP heparin units; very slow IV over 10 min, ≤50 mg per dose; "too-rapid administration ... severe hypotensive and anaphylactoid reactions"; CI previous intolerance. Lovenox label: 1 mg protamine per 1 mg enoxaparin within 8 h; 0.5 mg/mg second infusion if aPTT prolonged at 2–4 h; anti-Xa never completely neutralized (max ~60%).
- Fix 1: dosing "max 50 mg/min infusion rate" → "max 50 mg in any 10 min, i.e. ≤5 mg/min" (was internally inconsistent with the card's own ≤5 mg/min line, and 10× the label rate).
- Fix 2: mechanism "reverses ~60% of anti-IIa activity; anti-Xa activity incompletely neutralized" → "anti-IIa activity largely neutralized; anti-Xa activity never completely neutralized, maximum ~60%".
- Notes (not changed): card lists fish allergy as CI (label CI is previous intolerance only; fish allergy is a risk factor); "paradoxical anticoagulation at >5–10 mg/kg" and pre-medication regimen are unsourced practice statements.
- Sources: Protamine sulfate injection FDA PI (drugs.com/pro copy); Lovenox FDA PI, Overdosage.

### ✅ remifentanil
- Checked: Ultiva label — induction 0.5–1 mcg/kg/min; maintenance 0.05–2 mcg/kg/min (card 0.05–0.3 within range); MAC bolus 0.5–1 mcg/kg; CI epidural/intrathecal (glycine) and hypersensitivity; not in same IV tubing as blood. Context-insensitive t½ 3–4 min (standard).
- Note: card says LBW in obese; label says IBW (>30% over IBW). Both are reasonable scalars; logged, not changed. ICU infusion is off-label (US).
- Sources: Ultiva FDA PI.

### ⚠️ rocuronium
- Checked: label intubation 0.6 mg/kg; RSI 0.6–1.2 mg/kg; maintenance 0.1/0.15/0.2 mg/kg; infusion initial 10–12 mcg/kg/min; time to max block 1.8 min (0.6) and 1.0 min (1.2); clinical duration 31 and 67 min; CI hypersensitivity to rocuronium or other NMBAs. Sugammadex 2/4/16 mg/kg correct.
- Issue: "RSI 1.2–1.3 mg/kg" — 1.3 exceeds label max RSI dose 1.2 mg/kg; no source found.
- Sources: rocuronium bromide injection FDA PI (DailyMed); Bridion FDA PI.

### ⚠️ ropivacaine-epidural-nerve-block (LA — not edited)
- Checked: Naropin label table — lumbar epidural surgery 0.5–1% (2–6 h); major nerve block 0.5% 35–50 mL (175–250 mg) or 0.75% 10–40 mL (75–300 mg), 5–10 h; postop/thoracic epidural infusion 0.2% 6–14 mL/h; cumulative up to 770 mg/24 h; no mg/kg human maximum.
- Issue: "Max dose: 3 mg/kg (225 mg)" — not in label (label single-block doses up to 300 mg); conflicts with ropivacaine.json (~250 mg). Minor: thoracic infusion 5–10 mL/h vs label 6–14 mL/h.
- Sources: Naropin FDA PI (DailyMed).

### ⚠️ ropivacaine (LA — not edited)
- Checked: as above; CI hypersensitivity to amide LAs; LAST lipid 1.5 mL/kg (ASRA: <70 kg; >70 kg 100 mL).
- Issue: "MAX 3 mg/kg (MAX ~250 mg)" — label has no mg/kg max and labels up to 300 mg single major block; inconsistent with sibling card (225 mg).
- Sources: Naropin FDA PI.

### ⚠️ sevoflurane
- Checked: Ultane label — MAC 2.1% at 40 (card ~2.0%; Mapleson 1.80%); blood/gas 0.63–0.69; CI MH susceptibility, halogenated-agent sensitivity; Pompe arrhythmias; QT prolongation. MAC ~6%/decade (Mapleson). Dantrolene 2.5 mg/kg.
- Issue 1 (clear, but module also has an unverified item, so not edited): Compound A text "(>2 MAC·h with low-flow <1 L/min)" and "low-flow use >1 L/min" misstate the label: "should not exceed 2 MAC·hours at flow rates of 1 to <2 L/min. Fresh gas flow rates <1 L/min are not recommended."
- Issue 2: MAC-BAR "~3.2% (1.6× MAC)" not verifiable; Katoh 1999 (PMID 9952144) measured sevoflurane MAC-BAR but the abstract gives no value.
- Sources: Ultane FDA PI; PMID 8777094; PMID 9952144.

### ⚠️ succinylcholine
- Checked: Quelicin label — adult 0.6 mg/kg (0.3–1.1); infants/small children 2 mg/kg, older children/adolescents 1 mg/kg; IM up to 3–4 mg/kg, total ≤150 mg; IV onset ~1 min, single dose lasts ~4–6 min; IM onset 2–3 min; CIs match card.
- Issues: peds 2 mg/kg not age-qualified; duration "~10–12 min" vs label 4–6 min; IM onset 3–4 vs 2–3 min; adult RSI 1.5 mg/kg is off-label (common practice).
- Sources: Quelicin FDA PI.

### ⚠️ sugammadex
- Checked: Bridion label — 2 mg/kg at reappearance of T2; 4 mg/kg at 1–2 PTC with no TOF response; 16 mg/kg (rocuronium only) ~3 min after 1.2 mg/kg; actual body weight; CI hypersensitivity; not recommended in severe renal impairment/dialysis; non-hormonal back-up contraception 7 days; median TOF 0.9 recovery ~1.3–2.7 min (2 and 4 mg/kg); re-dosing waits 5 min/4 h/24 h.
- Issues: 4 mg/kg indicated for "T1 or PTC 1–2" (T1 is not a label criterion and not deep block); onset "3–5 min" vs label medians ≤~3 min; 16 mg/kg "within 3 min" phrasing not as labeled.
- Sources: Bridion FDA PI (Merck PI; accessdata 022225Orig1s012).

### ⚠️ tetracaine (LA — not edited)
- Checked: tetracaine HCl 1% injection label (BPI Labs) — 5 mg perineum, 10 mg perineum + lower extremities, 15–20 mg to costal margin; >15 mg only in exceptional cases; supplied 1% isobaric; hyperbaric = equal volumes 1% + D10 (0.5%); duration 2–3 h or longer; CI ester/PABA hypersensitivity.
- Issues: "0.5% isobaric or 0.5–1% hyperbaric" reverses/misstates label preparations; dose range starts at 6 not 5 mg; "epinephrine 0.2 mg prolongs ~30–45 min" unsourced.
- Sources: Tetracaine HCl injection 1% FDA PI (drugs.com/pro copy).

### ⚠️ tranexamic-acid-txa
- Checked: Cyklokapron label — CI neuraxial injection, SAH, active intravascular clotting, hypersensitivity; boxed route-error warning; seizures; thrombosis; renal dosing by serum creatinine. CRASH-2 1 g + 1 g/8 h within 3 h, mortality 14.5% vs 16.0%, N=20,211. ATACAS (PMID 27774838): N=4631, units 4331 vs 7994, seizures 0.7% vs 0.1%, no ↑ thrombotic composite.
- Issues: SAH CI given an "(unless awaiting surgery)" exception the label does not have; CI list omits neuraxial injection; WHO 2017 cited for PPH "prevention" (WHO 2017 is treatment within 3 h of birth); ATACAS "~35%" transfusion reduction vs ~46% fewer units; CrCl-based renal scheme not the label scheme.
- Sources: Cyklokapron FDA PI; PMID 27774838; WHO 2017 TXA-for-PPH recommendation.

### ⚠️ vasopressin
- Checked: Vasostrict label — post-cardiotomy 0.03–0.1 units/min; septic shock 0.01–0.07 units/min, start 0.01, titrate 0.005 units/min q10–15 min; apparent t½ ≤10 min; peak pressor effect within 15 min. SSC 2021: add vasopressin rather than escalating NE, usually at NE 0.25–0.5 mcg/kg/min. AHA 2015: vasopressin removed from adult cardiac arrest algorithm.
- Issues: SSC threshold given as "25–50 mcg/min" (should be 0.25–0.5 mcg/kg/min); "removed from 2020 ACLS" (removed 2015); t½ "10–35 min" vs label ≤10 min; "fixed, do NOT titrate" conflicts with label titration.
- Sources: Vasostrict FDA PI; Evans L et al. SSC 2021, Crit Care Med 2021;49:e1063 (PMID 34605781); Link MS et al. Circulation 2015;132:S444.

### ⚠️ vecuronium
- Checked: label — intubation 0.08–0.1 mg/kg; max block 3–5 min; clinical duration ~25–30 min; maintenance 0.01–0.015 mg/kg first at 25–40 min then q~12–15 min; infusion initial 1 mcg/kg/min, average 0.8–1.2; CI hypersensitivity; 3-desacetyl metabolite ≥50% potency. Neostigmine (Bloxiverz 2023): 0.03–0.07 mg/kg, max 0.07 mg/kg or 5 mg; card's "only at TOF ≥T4" is stricter than label (T1 ≥10%) and consistent with current practice.
- Issues: maintenance "q20–30 min" vs label q12–15 min; infusion "1–2 mcg/kg/min" exceeds label 0.8–1.2; metabolite "80%" vs label "≥50%".
- Sources: vecuronium bromide FDA PI (DailyMed); Bloxiverz FDA PI 2023.

---
Counts: 17 modules — ✅ pass 2, ✏️ corrected 2, ⚠️ flagged 13.
