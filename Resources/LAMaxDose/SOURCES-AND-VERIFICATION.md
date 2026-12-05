# Local Anesthetic Max Dose Kit — Sources and Verification (logic v1.0.0, 2026-12-05)

Every number in `la-maxdose-logic.json` is listed here with where it came from. Labels are the current US prescribing information on DailyMed (setids in the logic file). Where sources disagree, the value used and the one not used are both shown. Nothing here is encoded in app code.

## Agent table as built
| Agent | Plain mg/kg · ceiling | With epi mg/kg · ceiling | Source for the value used | Disagreement |
|---|---|---|---|---|
| Lidocaine | 4.5 · 300 mg | 7 · 500 mg | Lidocaine/epi label (Hospira, rev 4/2026): with epi 7 mg/kg, max total 500 mg; plain 4.5 mg/kg, max total 300 mg | El-Boghdadly 2018 Table 1: plain 5 mg/kg, 350 mg |
| Bupivacaine | 2.5 · 175 mg | 3 · 225 mg | Ceilings: Marcaine label (rev 10/2026), 175 mg plain / 225 mg with epi, 400 mg per 24 h. mg/kg: value in common use (AnesCalc, Kairos nerve-block guide, AAPD/Coté table) | El-Boghdadly 2018: 2 mg/kg plain. The label gives no mg/kg. |
| Ropivacaine | 3 · 250 mg | none | mg/kg: El-Boghdadly 2018. Ceiling: Naropin label (rev 3/2024) §8.1 cites 250 mg for nerve block; major nerve block 0.5% 175-250 mg; 0.75% up to 300 mg "with caution" | El-Boghdadly: 200 mg plain, 250 with epi. Kairos ropivacaine card 225 mg; other Kairos card "200-250 mg". Label has no mg/kg. |
| Mepivacaine | 5 · 400 mg | none | Polocaine label (rev 4/2019): single adult dose "should not usually exceed 400 mg"; 7 mg/kg (550 mg) "not recommended, except in exceptional circumstances"; 1,000 mg per 24 h; peds 5-6 mg/kg | El-Boghdadly: 5 mg/kg/350 plain, 7/500 with epi. No US mepivacaine + epinephrine product outside dental cartridges (levonordefrin), so no epi row. |
| Chloroprocaine | 11 · 800 mg | 14 · 1000 mg | Nesacaine label (as posted Dec 2025): plain 11 mg/kg, max 800 mg; with epi 1:200,000, 14 mg/kg, max 1000 mg; children over 3 with normal lean body mass up to 11 mg/kg | AnesCalc uses 4.5 mg/kg. That's a bug. |
| Liposomal bupivacaine (Exparel) | adult flat 266 mg; 6 to <17 y: 4 mg/kg, max 266 | n/a | Exparel label (rev 11/2023): infiltration max 266 mg (interscalene 133 mg); peds 6 to <17 y 4 mg/kg up to 266 mg; not studied under 6 | El-Boghdadly notes 266 mg ≈ 3.8 mg/kg in a 70 kg adult. |

## Rules and constants
| Item | Value | Source |
|---|---|---|
| mg/mL from % | % × 10 | Arithmetic (1% = 1 g/100 mL) |
| Exparel concentration | 13.3 mg/mL | Exparel label |
| Combined dose | Sum of each agent's fraction of its own max ≤ 100% | de Jong & Bonin 1981: toxicity of mixtures is additive |
| Caution band | ≥ 80% of combined max | **Kairos default, no source.** Andrew to confirm. |
| Infant reduction | Amides × 0.7 under 6 months | AAPD Reference Manual 2025 (rev 2023), table adapted from Coté 2019: "decreased by 30% in infants younger than 6 months" |
| Infant reduction, not used | 15% under 4 months | El-Boghdadly 2018 |
| Exparel + bupivacaine HCl | Same syringe if bupivacaine HCl mg / Exparel mg ≤ 1:2 | Exparel label |
| Exparel + other LAs | Give Exparel ≥ 20 min after non-bupivacaine LAs; avoid other LAs for 96 h after | Exparel label |
| Weight bases | Actual (default); Devine IBW; Janmahasatian LBW. Dosing weight = min(basis, actual). Adults only. | Devine 1974 (formula as in the Kairos IBW card); Janmahasatian 2005; ASRA (Neal 2018, via El-Boghdadly) recommends lean body weight for fascial plane blocks |
| Pediatric label notes | Bupivacaine not recommended < 12 y; ropivacaine peds not established; chloroprocaine no dose < 3 y; Exparel not approved < 6 y | Each agent's label |
| Risk factor notes | Elderly 10-20% less; pregnancy, severe heart failure: reduce; liver: reduce repeat doses/infusions; renal: usually none unless uremic with acidosis; high-absorption sites | El-Boghdadly 2018 summarizing Rosenberg 2004 |
| "Max doses aren't evidence based" | Static note | Rosenberg 2004 |

## Checked but not built in v1
- Prilocaine (6 mg/kg/400 plain, 8/600 epi per El-Boghdadly). Rarely used in US practice outside dental.
- Topical airway lidocaine (up to 9 mg/kg) and tumescent lidocaine (28-55 mg/kg). Different pharmacokinetics; excluded with a static note.
- Pediatric block doses (Suresh 2018 ESRA/ASRA: e.g. 0.5-1.5 mg/kg bupivacaine/ropivacaine for upper extremity blocks). These are block doses, not maximums, so they appear only in the ropivacaine pediatric note.
- 24-hour cumulative limits (bupivacaine 400 mg, ropivacaine 770 mg, mepivacaine 1,000 mg). Shown as a risk note, not calculated, because the tool doesn't track time.
- Coté 2019 table itself: I couldn't read it directly this session; the AAPD reproduction was read.

## Decisions for Andrew (not for Code)
1. **Default weight basis:** actual weight (as the labels write mg/kg) or lean weight (ASRA for fascial plane blocks)?
2. **Bupivacaine plain:** 2.5 mg/kg (current Kairos/AnesCalc) or 2 mg/kg (El-Boghdadly/Berde)?
3. **Ropivacaine ceiling:** 250 mg (label §8.1), 225 mg (Kairos card) or 200 mg (El-Boghdadly plain)? Then align both Kairos ropivacaine cards.
4. **Infant reduction:** 30% under 6 months (AAPD/Coté, used) or 15% under 4 months (El-Boghdadly)?
5. **Risk factors:** notes only (v1), or auto-reduce the numbers (e.g. 20% for elderly/frail)?
6. **Exparel:** keep it separate from the combined total (v1), or count it as bupivacaine?
7. **Caution band at 80%:** keep, change, or drop?
8. **Add later?** Prilocaine, articaine (dental), topical airway lidocaine.
9. **Kairos content fix:** `last-lipid-rescue` says "IBW" in its changelog and "lean body weight" in its text. ASRA uses lean body weight (1.5 mL/kg if under 70 kg, about 100 mL if over). Pick one.
