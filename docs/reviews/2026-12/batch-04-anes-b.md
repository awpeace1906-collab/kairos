# Batch 04-anes-b — Tier-1 re-review (2026-12-05)

AnesCalc-imported anesthesia drug cards. Each card previously cited only the import. Claims were checked against FDA labels (drugs.com/pro label copies, accessdata.fda.gov, DailyMed) and primary papers via PubMed.

### ✅ fentanyl
- Checked: induction adjunct 1–3 mcg/kg (label: low dose 2 mcg/kg, moderate 2–20, high 20–50), IV duration 30–60 min (label), rigidity treated with an NMB (label suggests up to ¼ paralyzing dose of a non-depolarizer), naloxone 1/10 mcg/kg.
- Notes: the Hospira 2023 label lists only hypersensitivity as a contraindication. The card's wider opioid-class CI list is conservative, not an error. Neuraxial and intranasal doses are off-label and in the usual range.
- Sources: Fentanyl Citrate Injection (Hospira) label 2023, https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019115s042lbl.pdf; naloxone injection label.

### ✏️ flumazenil
- Checked: 0.2 mg IV over 15 s, repeated q60 s to a 1 mg max per series; repeat at 20-min intervals, ≤3 mg/hr. Pediatric: 0.01 mg/kg (≤0.2 mg per dose), max 0.05 mg/kg or 1 mg, whichever is lower. Terminal t½ 40–80 min.
- Fixes:
  - CI line was "Seizure disorders controlled by BZDs; patients on BZDs for seizure prophylaxis; hypersensitivity". It now reads: hypersensitivity to flumazenil or BZDs; a BZD given for a potentially life-threatening condition (status epilepticus, ICP); signs of serious cyclic antidepressant overdose. The TCA contraindication was missing.
  - Adult max was "MAX 1 mg total". It now reads: MAX 1 mg per series, may repeat q20 min, ≤3 mg/hr.
  - Pediatric: added the 0.2 mg per-dose cap, "whichever is lower", and age ≥1 yr.
  - Mechanism said "Does NOT reverse non-BZD hypnotics". The label says flumazenil does block non-BZD agonists at the BZD receptor (zopiclone). The text now names what it does not antagonize: ethanol, barbiturates, general anesthetics, opioids.
- Source: Flumazenil Injection label, https://www.drugs.com/pro/flumazenil.html

### ✏️ glycopyrrolate
- Checked: 0.2 mg per 1 mg neostigmine, so 0.01 mg/kg with a 1 mg max is consistent. Intraop 0.1 mg IV q2–3 min. Onset ≤1 min IV. Vagal block lasts 2–3 h, antisialagogue up to 7 h.
- Fix: reversal was "Physostigmine for severe anticholinergic toxicity". It now reads "Neostigmine 0.25 mg IV increments q5–10 min (MAX 2.5 mg)", per the label overdosage section: a quaternary anticholinesterase, with no CNS penetration.
- Note: the card's CI list comes from the older Robinul label. The current label lists hypersensitivity only. This is conservative, so it was not edited.
- Source: Glycopyrrolate Injection label, https://www.drugs.com/pro/glycopyrrolate-injection.html

### ⚠️ heparin-unfractionated
- Problem 1: the VTE section says "titrate to aPTT 60–100 sec". The Raschke nomogram on the same card treats 46–70 s as therapeutic and lowers the rate at 71–90 s. The label says 1.5–2× normal. The two statements are internally inconsistent.
- Problem 2: "High-risk 7,500 units SQ q8h" is not in the label.
- Problem 3: the CI line has "HIT (any type)" and "active major bleeding". The current label CIs are history of HIT/HITT and hypersensitivity to heparin or pork products; pork is missing.
- Problem 4: the label gives HIT onset as 2–20 days (avg 5–9); the card says day 5–14.
- Verified: CPB 300–400 U/kg (label ≥150, frequently 300 U/kg); Raschke bolus, infusion and table values; protamine 1 mg/100 U; t½ (label 0.5–2 h).
- Sources: Heparin Sodium Injection label, https://www.drugs.com/pro/heparin.html; Raschke et al. Ann Intern Med 1993 (PMID 8214998).

### ✅ hydromorphone
- Checked: oral 2–4 mg q4–6h; label CIs match. IV 0.2–0.4 mg titration, PCA 0.2 mg and epidural 0.5–1.5 mg are standard practice ranges.
- Note: "no histamine release" is slightly absolute (it is minimal). Style only.
- Source: Dilaudid label, https://www.drugs.com/pro/dilaudid.html

### ⚠️ idarucizumab-praxbind
- Problem 1: the card calls HFI a contraindication. The label lists no contraindications; HFI is Warning 5.4 (4 g sorbitol per dose).
- Problem 2: "6.8% thrombotic events at 30 days". The full cohort shows 6.3% and 7.4% at 90 days; the label gives 33/503.
- Problem 3: the 98%, 82% and 81% hemostasis figures could not be found. The full cohort reports median max reversal 100%, periprocedural hemostasis normal in 93.4%, and median bleeding cessation at 2.5 h.
- Problem 4: "Dedicated IV line only". The label allows a pre-existing line flushed with NS.
- Problem 5: "HD removes 60–70% in 4h". The Pradaxa label says ~49% over 4 h.
- Problem 6: the card tells readers to use andexanet alfa. US sales ended 22 Dec 2025 and FDA judges its risks to outweigh its benefits. Betrixaban is also off the market. The replacement wording is the maintainer's call.
- Verified: 5 g = 2 × 2.5 g/50 mL, consecutive infusions or bolus; re-dose criteria; 35% protein binding; pediatric not established.
- Sources: Praxbind label https://drugs.com/pro/praxbind.html; Pollack NEJM 2017;377:431 (PMID 28693366, doi:10.1056/NEJMoa1707278); Pradaxa label https://www.drugs.com/pro/pradaxa.html; FDA Andexxa safety update https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication

### ✅ isoflurane
- Checked: MAC ~1.2% (label 1.15% at age 31–55); B/G 1.43. CIs (MH, halogenated sensitivity, prior halogenated hepatitis), QT/TdP, hyperkalemia and abortion blood loss all match. The label notes mild pungency.
- Source: Forane label, https://www.drugs.com/pro/forane.html

### ⚠️ lidocaine-with-epinephrine
- Verified: max 7 mg/kg / 500 mg; test dose 3 mL 1.5% + 1:200,000 (45 mg + 15 mcg). These match the label and were not edited (LA rule).
- Flag: "Do NOT use in end-artery territories (digits, penis, nose, ear)". The label says use "in carefully restricted quantities", not a contraindication, and the digital-block evidence supports epinephrine. The maintainer should set the wording.
- Source: Xylocaine label 2024, https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/006488s100lbl.pdf

### ✅ lidocaine
- Checked: 4.5 mg/kg / 300 mg plain and 7 mg/kg / 500 mg with epi (label). Bier block 3 mg/kg (label ≤4 mg/kg). Topical, IV infusion and laryngoscopy doses are standard off-label. The LAST lipid line was verified only (LAST content is not editable here).
- Source: Xylocaine label 2024 (as above).

### ⚠️ liposomal-bupivacaine-exparel
- Verified: max 266 mg; 1:14 dilution (up to 280 mL); interscalene 133 mg. Not edited (LA rule).
- Problem 1: "Do NOT mix with bupivacaine HCl" contradicts the label. The label allows bupivacaine HCl:Exparel at a mg ratio ≤1:2, and the adductor canal dose is labeled with 50 mg bupivacaine HCl.
- Problem 2: "Do NOT add epinephrine" could not be verified.
- Problem 3: label safety points are missing: no admixing with non-bupivacaine LAs; give Exparel ≥20 min after lidocaine; avoid other LAs for 96 h; contraindicated in obstetric paracervical block.
- Problem 4: TAP 266 mg is not a labeled block. The labeled blocks are interscalene, popliteal sciatic and adductor canal, each 133 mg.
- Source: Exparel label, https://www.drugs.com/pro/exparel.html

### ✅ meperidine
- Checked against the label: adult 50–150 mg IM/SC q3–4h; peds 0.5–0.8 mg/lb (1.1–1.76 mg/kg); preop dosing; MAOI 14-day CI; normeperidine t½ 15–30 h.
- Checked against the literature: IT adjuvant 0.05–0.5 mg/kg matches the Lin 2017 meta-analysis.
- Note: the peds "MAX 100 mg/dose" cap is a common reference cap; the label says "up to the adult dose". It is conservative and was not edited.
- Sources: Meperidine injection label https://www.drugs.com/pro/meperidine-injection.html; Lin et al. Sci Rep 2017 (PMID 29127294).

### ⚠️ mepivacaine
- Max-dose problem: the card says "plain 5 mg/kg (300 mg); with epi 7 mg/kg (500 mg)". The label says:
  - adult ≤400 mg usual;
  - 7 mg/kg (550 mg) only in exceptional circumstances;
  - ≤1,000 mg/24 h, with repeats no sooner than 1.5 h;
  - peds 5–6 mg/kg;
  - there is no US epinephrine-containing product (dental uses levonordefrin).
- Obstetric problem: "NOT for OB paracervical or epidural" contradicts the label, which doses paracervical block (≤200 mg/90 min) and epidural/caudal use, with a fetal-bradycardia precaution.
- Not edited (LA rule).
- Sources: Polocaine injection label (DailyMed setid a27d0815-ae6b-4a21-a8f5-564c01e83814); dental Carbocaine/Polocaine labels.

### ⚠️ methadone
- Verified against the label: OUD 20–30 mg initial, ≤40 mg day 1, maintenance 80–120 mg; pain 2.5 mg q8–12h; CIs; the conversion approach.
- Problem 1: duration is given as "24–36h". The label gives analgesia as 4–8 h and t½ as 8–59 h.
- Problem 2: the "QTc 23% incidence" figure is unsourced; the label gives none.
- Problem 3: "≥100 mg for fentanyl users" is unsourced.
- Problem 4: the pain titration interval is more conservative than the label's q3–5 days.
- Suggestion: check the induction figures against the 2024 42 CFR Part 8 rule.
- Source: Dolophine label, https://www.drugs.com/pro/dolophine.html

### ⚠️ methylene-blue
- Problem 1: the card says "parathyroid remains unstained". This is inverted: adenomas stain dark blue (Kuriloff 2004). 5–7.5 mg/kg IV carries neurotoxicity/serotonin toxicity reports (Majithia 2006).
- Problem 2: MetHb dosing differs from the label. The label gives 1 mg/kg over 5–30 min, a repeat 1 mg/kg after 1 h if MetHb >30% or symptoms persist, and a maximum of two doses; ≥7 mg/kg cumulative is overdose. The card's threshold text is also garbled.
- Problem 3: serotonin syndrome is called an "absolute contraindication". The label has it as a boxed warning; the label CIs are thiazine hypersensitivity and G6PD deficiency.
- Problem 4: several off-label claims are unsourced: cyanide adjunct, prophylactic pre-CPB 1 mg/kg, the NE ≥0.25 threshold, infusion up to 2 mg/kg/h, and ifosfamide q6h.
- Sources: ProvayBlue label https://www.drugs.com/pro/provayblue.html; PMID 15523436; PMID 16359577.

### ✏️ midazolam
- Fix 1: "Premedication adult: 0.5 mg/kg IV (MAX 10 mg)" was a roughly 10-fold error (35 mg for 70 kg before the cap). It now reads "0.07–0.08 mg/kg IM (~5 mg) up to 1h preop; IV: titrate 1–2 mg (no more than 2.5 mg initial over ≥2 min)", per the injection label.
- Fix 2: "Premedication peds: 0.5 mg/kg PO (MAX 15 mg)" now reads "0.25–0.5 mg/kg PO (up to 1 mg/kg age 6 mo–<6 yr; MAX 20 mg)", per the syrup label.
- Verified: sedation (≤2.5 mg initial, >5 mg rarely needed), ICU infusion range, narrow-angle glaucoma CI, flumazenil reversal.
- Sources: Midazolam injection label https://www.drugs.com/pro/midazolam-injection.html; Midazolam syrup label https://www.drugs.com/pro/midazolam-syrup.html

### ✅ morphine
- Checked: label CIs include MAOI ≤14 days; IT label 0.2–1 mg (card 100–300 mcg is the standard lower obstetric range); ≥24 h monitoring after neuraxial dosing. Epidural 2–4 mg is below the label's 5 mg initial and is standard obstetric practice.
- Source: Duramorph label, https://www.drugs.com/pro/duramorph.html

### ✅ naloxone
- Checked: overdose 0.4–2 mg IV q2–3 min; postop 0.1–0.2 mg increments (the card's 1 mcg/kg titration is consistent); peds 0.01 mg/kg; IV onset ≤2 min; hypersensitivity is the only CI; neonatal withdrawal convulsions. The ⅔-per-hour infusion is standard toxicology practice.
- Source: naloxone injection label (drugs.com/pro).

### ✅ neostigmine
- Checked: 0.07 mg/kg, max 0.07 mg/kg or 5 mg (label); anticholinergic before or with neostigmine; CIs (peritonitis, mechanical GI/GU obstruction); TOF 0.9 in 10–20 min.
- Note: the label recommends 0.03 mg/kg for rocuronium or when T2 is present. Adding that would improve the card but is not an error.
- Source: Bloxiverz label 2023, https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/204078Orig1s014lbl.pdf

**Counts: 8 pass, 3 corrected, 7 flagged (18 modules).** validate.mjs: 0 errors after edits.
