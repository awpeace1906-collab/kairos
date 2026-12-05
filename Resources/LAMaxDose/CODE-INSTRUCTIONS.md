# Local Anesthetic Max Dose — Build Instructions for Kairos (logic v1.1.0)

## What this is
A local anesthetic maximum-dose calculator for the Kairos **Calculators** section (Anesthesia / Airway / OR). The user enters weight (and optionally age, height, sex) and sees the maximum single dose of each agent in mg and in mL at common strengths. They can then add what has already been given (or is planned), in mg or mL, and see the combined dose as a percent of the maximum and how much of each agent is still available. Its module id is `la-max-dosing`, which fixes the dangling cross-link from `laceration-repair`.

## Kit contents (all in `Resources/LAMaxDose/`)
| File | Role |
|---|---|
| `la-maxdose-logic.json` | **Single source of truth.** Agents, variants, mg/kg, ceilings, concentrations, weight bases, infant rule, mixing rule, Exparel rules, risk factors, UI strings, messages, static notes, citations. |
| `la-maxdose-engine-reference.js` | Reference implementation. Port its behavior exactly. |
| `la-maxdose-vignettes.json` | 32 test cases with hand-computed expected results. |
| `run-vignettes.js` | Runs the vignettes against the JS reference (`node run-vignettes.js` → 32/32). |
| `SOURCES-AND-VERIFICATION.md` | Where each number came from. Read-only context; do not encode anything from it. |
| `ANESCALC-FIXES.md` | Notes for the AnesCalc repo. Not for this task. |

## Non-negotiable rules
1. **All clinical content comes from `la-maxdose-logic.json`.** No mg/kg, ceiling, concentration, age cut-off, threshold, label or message string may appear in Swift or JS source. Agent ids are data too: the engine finds the Exparel agent as the one with `counted_in_total: false` and its partner from `same_syringe_bupivacaine_ratio.partner_agent`.
2. **Do not reword, add, or remove clinical content,** including the static notes and disclaimer.
3. **Compute unrounded.** Round only for display, using `output.display_decimals`. The infant factor is a fraction (`num`/`den`).
4. **If anything in the JSON is ambiguous, list it and stop.** The JSON gets fixed, not the code.
5. No storage of entered values beyond the current screen session, no patient identifiers, no analytics.

## Architecture (mirror the NEE kit)
- **Content stub:** `content/modules/calculators/anesthesia-airway-or/la-max-dosing.json` with `"id": "la-max-dosing"`, `"section": "Calculators"`, `"category": "Anesthesia / Airway / OR"`, `"contentType": "calculator"`, `"engine": "builtin"`, `"tool": "la-max-dosing"`, `"audience": ["adult", "peds"]`, `"settingEmphasis": ["or", "ed"]` (check the schema enum), keywords "local anesthetic max dose", "LAST", "lidocaine max", "bupivacaine max", "ropivacaine max", "toxic dose", and a changelog line saying it's a navigation stub reading `Resources/LAMaxDose/la-maxdose-logic.json` (logic v1.1.0). The calculator schema has no `crossLinks`; the link to `last-lipid-rescue` lives in the static note. Run `tools` validate and confirm the laceration-repair link to `la-max-dosing` now resolves.
- **Serving the logic:** add `["Resources/LAMaxDose/la-maxdose-logic.json", "tools/la-maxdose-logic.json"]` to `TOOL_FILES` in `tools/lib/content.mjs`; add it to `web/sw.js` precache; add the resource to `ios/project.yml` next to `nee-logic.json`.
- **Web:** `web/src/lib/laMaxEngine.js` (port of the reference, ES module), `web/src/views/laMaxTool.js`, and a dispatch line in `web/src/views/calculator.js` for `tool === "la-max-dosing"`. Skin styles in `web/styles.css` only.
- **Tests (web):** a block in `tools/test.mjs` that runs all 32 vignettes with the same comparison rules as `run-vignettes.js`, checks the served copies are byte-identical to the kit, and scans the engine and view for clinical numbers and message strings (as the extubation block does).
- **iOS:** a pure Swift package `ios/Packages/LAMaxCore` (`computeLAMax(logic:input:) -> LAMaxResult`), an XCTest target running the 32 vignettes, a bundle test like `NEEBundleTests` (bundled JSON byte-identical to the kit, all vignettes pass as linked), and `LAMaxToolView.swift` wired in `CalculatorView.swift`.

```mermaid
flowchart LR
  W[Weight, age, height, sex, basis] --> DW[Dosing weight = min of basis and actual]
  DW --> MT[Max per agent = min of mg/kg x weight, ceiling; amides x0.7 under 6 mo]
  R[Rows: mg or mL x % x 10] --> F[Fraction of each max]
  MT --> F
  F --> T{Sum of fractions}
  T -->|>= 80%| A[Amber]
  T -->|> 100%| X[Red]
  T --> RM[Still available per agent]
  R --> EX[Exparel tracked separately: ratio, 20 min, 96 h]
```

## Engine behavior (summary — the JS file is authoritative)
1. Validate weight (required, 1–350 kg), age (optional, 0–120), and height/sex when the basis needs them (height 121.92–213.36 cm). Collect all errors.
2. Weight basis defaults to `weight_basis.default`. IBW/LBW in anyone under `age.adult_from_years` → amber `lean_basis_adult_only`, actual weight used.
3. Dosing weight = min(basis weight, actual weight).
4. Rows: unknown agent or variant, non-numeric, negative, unknown unit, mL without concentration, or concentration ≤ 0 or above the agent's `max_concentration_percent` → error. Zero → skip silently. mL → mg via `units.mg_per_ml_per_percent` (or `fixed_mg_per_ml` for Exparel).
5. Any error → `status: "error"`, no numbers.
6. Max table for every agent and variant: `min(mg_per_kg × dosing weight, ceiling_mg)`, both × the infant factor for amides under `infant_reduction.below_age_years`. Variants with `adult_flat_mg` (bupivacaine, Exparel) use that flat value; `null` with `not_established` below `no_max_below_age_years`; Exparel's `peds` band uses mg/kg capped.
6a. A counted row whose max is `null` adds amber `no_max_for_age` and is left out of the combined total.
7. Combined fraction = Σ mg / max over rows whose agent has `counted_in_total: true`. `> over_fraction` → red `over_max`; `≥ caution_fraction` → amber `near_max`. Remaining per agent = max × (1 − fraction), shown only while fraction < 1.
8. Pediatric label warnings fire once per agent entered in a row when age is below that agent's `peds_warning.below_age_years`; the max table carries the same codes for its rows.
9. Exparel rows: info `exparel_not_in_total` and `exparel_96h`; amber `exparel_over_max`, `exparel_ratio` (bupivacaine HCl mg / Exparel mg > 1/2) and `exparel_other_la` (any other counted agent besides bupivacaine).
10. Risk factors only add notes from `messages`. They never change a number.

## Screen (one screen, top to bottom)
All wording comes from `ui`, `messages`, `static_notes` and agent labels.
1. **Title** from `title`.
2. **Patient:** weight (required), age (optional, with the "adult limits if blank" marker), weight basis control; height and sex fields appear only when the chosen basis needs them. Show the dosing weight line.
3. **Max table** (the main view): one row per agent/variant in JSON order: max mg (large), whether weight or the ceiling limited it, then mL at each listed concentration. Pediatric label warnings inline on their rows; Exparel row shows "Not approved at this age" when `max_mg` is null.
4. **What has been given:** add-row control (agent, variant, amount, mg/mL, concentration picker from `concentrations_percent` with free entry).
5. **Result card:** combined % of maximum (large), amber/red per warnings; then "Still available" lines per agent at its concentrations. Exparel shown on its own line, never in the %.
6. **Patient and site factors:** checkboxes from `risk_factors`; checked ones show their note.
7. **Breakdown:** each row's mg, its max and its fraction.
8. **Footer:** static notes in order (the LAST note links to `last-lipid-rescue`), then **Sources** per `ui.sources_rule`.
9. **Clear all.** Results update live.

## Acceptance checklist
- [ ] 32/32 vignettes pass in `tools/test.mjs` and in XCTest.
- [ ] `grep` the engines and views for `4.5`, `300`, `500`, `175`, `225`, `250`, `400`, `800`, `1000`, `266`, `13.3`, `0.7`, `0.8`, and each message string. Show the output and explain any hit.
- [ ] Changing a ceiling in the JSON changes the app's result with no code change (demonstrate once, then revert).
- [ ] 120 kg adult shows lidocaine 300 mg plain, not 540 (V02). Chloroprocaine 60 kg shows 660/840 mg (V03).
- [ ] Exparel never changes the combined % (V22–V26).
- [ ] `tools` validate passes with no dangling cross-links; the laceration-repair link to `la-max-dosing` opens this tool.
- [ ] Findable from home search/TOC; Dynamic Type and VoiceOver read the max values, units and warnings.

## Report back
Engine locations, how the JSON is bundled on web and iOS, vignette results on both, grep output, and every ambiguity you stopped on.
