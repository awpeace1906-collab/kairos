# AnesCalc: fixes found while building the Kairos calculator

File: `AnesthesiaCalc/Models/CalculationEngine.swift`, `localAnesthetics()`. Nothing was changed in the AnesCalc repo.

1. **No absolute ceilings.** Every agent is `weight × mg/kg` with no cap, so a 120 kg patient shows 540 mg plain lidocaine (label max 300 mg). Cap each one: lidocaine 300 / 500 with epi; bupivacaine 175 / 225; ropivacaine 250 (or your pick); mepivacaine 400; chloroprocaine 800 / 1000.
2. **Chloroprocaine is 4.5 mg/kg.** The Nesacaine label says 11 mg/kg (max 800 mg) plain and 14 mg/kg (max 1000 mg) with epinephrine.
3. **Exparel "Do NOT mix with plain bupivacaine HCl."** The label allows bupivacaine HCl in the same syringe if the mg ratio of bupivacaine HCl to Exparel is 1:2 or less. Add the label's other two rules: give Exparel at least 20 minutes after other (non-bupivacaine) local anesthetics, and avoid other local anesthetics for 96 hours after it.
4. **Mepivacaine with epinephrine (7 mg/kg).** There's no US product outside dental cartridges, and the label puts the usual adult single max at 400 mg. Drop the epi line or label it as non-US.
5. **Lipid rescue bolus "IV over 1 min" on actual weight.** ASRA (Neal 2018) and El-Boghdadly give 1.5 mL/kg lean body weight over 2-3 minutes when lean weight is under 70 kg, and about 100 mL when over 70 kg. Worth matching whatever you pick for Kairos's LAST card.
6. **Ropivacaine ceiling** differs across your cards (225 vs 250 mg). Pick one for both apps.

Easiest path: adopt the Kairos kit's engine (`la-maxdose-logic.json` + a Swift port) in AnesCalc with its own skin, like the extubation tool.
