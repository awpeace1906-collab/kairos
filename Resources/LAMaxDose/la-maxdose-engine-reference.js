// la-maxdose-engine-reference.js
// Reference implementation of the local anesthetic max dose calculator.
// Pure function, no UI, no storage. Every clinical number and every message
// comes from la-maxdose-logic.json. This file must not contain a dose,
// ceiling, threshold, age cut-off or clinical wording of its own.
//
// Usage: computeLAMax(logic, input)
//   input = {
//     weightKg: 70,                 // required
//     ageYears: 40,                 // optional; blank = adult limits
//     heightCm: 175, sex: "male",   // needed only for weightBasis ibw | lbw
//     weightBasis: "actual",        // optional; defaults to logic.weight_basis.default
//     riskFactors: ["pregnancy"],   // optional ids from logic.risk_factors (notes only)
//     rows: [ { agent: "lidocaine", variant: "epi", amount: 10, unit: "mL", concentrationPercent: 1 }, ... ]
//   }
//
// Returns {
//   status: "ok" | "error",
//   errors:   [ { code, agent?, text } ],
//   warnings: [ { code, agent?, text } ],
//   info:     [ { code, text } ],
//   risk_notes: [ { code, text } ],
//   basis_used: "actual" | "ibw" | "lbw",
//   basis_weight_kg: number,          // weight from the chosen basis, before the min() with actual
//   dosing_weight_kg: number,
//   max_table: [ { agent, variant, max_mg (null when not established for the age), limited_by: "weight"|"ceiling"|"flat"|"not_established",
//                  infant_reduced, ml_at: [ { percent, ml } ], counted_in_total, warning_codes } ],
//   breakdown: [ { agent, variant, mg, max_mg, fraction, counted_in_total } ],
//   total_fraction: number | null,    // null when no counted rows
//   remaining: [ { agent, variant, mg, ml_at: [ { percent, ml } ] } ],   // only when total_fraction < over_fraction
//   exparel_mg: number | null, exparel_max_mg: number | null
// }
// All numbers are unrounded. Round only for display (logic.output.display_decimals).

"use strict";

function frac(f) { return f.num / f.den; }
function fill(t, v) { return t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? String(v[k]) : `{${k}}`)); }
const isNum = (x) => typeof x === "number" && isFinite(x);
const given = (x) => x !== undefined && x !== null && x !== "";

function basisWeight(logic, opt, w, heightCm, sex) {
  if (opt.formula === "devine") {
    const d = opt.devine;
    const inches = heightCm / d.cm_per_inch;
    return d.base_kg_male - (sex === "female" ? d.female_minus_kg : 0) + d.kg_per_inch_over_60 * (inches - d.inches_reference);
  }
  if (opt.formula === "janmahasatian") {
    const j = opt.janmahasatian[sex];
    const m = heightCm / 100;
    const bmi = w / (m * m);
    return (j.numerator * w) / (j.a + j.b * bmi);
  }
  return w;
}

function agentMax(logic, agent, variant, dosingW, age) {
  // Returns { max_mg, limited_by, infant_reduced }
  if (variant.adult_flat_mg !== undefined) {
    const p = variant.peds;
    if (given(age) && variant.no_max_below_age_years !== undefined && age < variant.no_max_below_age_years)
      return { max_mg: null, limited_by: "not_established", infant_reduced: false };
    if (given(age) && p && age >= p.from_age_years && age < p.below_age_years) {
      const byW = p.mg_per_kg * dosingW;
      return byW < p.ceiling_mg
        ? { max_mg: byW, limited_by: "weight", infant_reduced: false }
        : { max_mg: p.ceiling_mg, limited_by: "ceiling", infant_reduced: false };
    }
    return { max_mg: variant.adult_flat_mg, limited_by: "flat", infant_reduced: false };
  }
  const ir = logic.infant_reduction;
  const infant = given(age) && agent.class === ir.applies_to_class && age < ir.below_age_years;
  const factor = infant ? frac(ir.factor) : 1;
  const byW = variant.mg_per_kg * dosingW * factor;
  const cap = variant.ceiling_mg * factor;
  return byW < cap
    ? { max_mg: byW, limited_by: "weight", infant_reduced: infant }
    : { max_mg: cap, limited_by: "ceiling", infant_reduced: infant };
}

function mlAt(logic, agent, mg) {
  if (mg === null) return [];
  if (agent.fixed_mg_per_ml !== undefined) return [{ percent: null, ml: mg / agent.fixed_mg_per_ml }];
  const k = logic.units.mg_per_ml_per_percent;
  return agent.concentrations_percent.map((p) => ({ percent: p, ml: mg / (p * k) }));
}

function computeLAMax(logic, input) {
  const msg = logic.messages;
  const errors = [], warnings = [], info = [], risk_notes = [];
  const agents = Object.fromEntries(logic.agents.map((a) => [a.id, a]));

  // --- patient inputs ---
  const w = input.weightKg;
  if (!given(w)) errors.push({ code: "weight_required", text: msg.error_weight_required });
  else if (!isNum(w) || w < logic.weight.min_inclusive || w > logic.weight.max_inclusive)
    errors.push({ code: "weight_out_of_range", text: msg.error_weight_out_of_range });

  const age = input.ageYears;
  if (given(age) && (!isNum(age) || age < logic.age.min_inclusive || age > logic.age.max_inclusive))
    errors.push({ code: "age_out_of_range", text: msg.error_age_out_of_range });

  const basisId = input.weightBasis || logic.weight_basis.default;
  const basisOpt = logic.weight_basis.options.find((o) => o.id === basisId) ||
    logic.weight_basis.options.find((o) => o.id === logic.weight_basis.default);
  let basisUsed = basisOpt.id;
  const isChild = given(age) && isNum(age) && age < logic.age.adult_from_years;
  if (logic.weight_basis.adult_only_bases.includes(basisUsed) && isChild) {
    warnings.push({ code: "lean_basis_adult_only", text: msg.warning_lean_basis_adult_only });
    basisUsed = "actual";
  }
  const usedOpt = logic.weight_basis.options.find((o) => o.id === basisUsed);
  if (usedOpt.needs_height_sex) {
    const h = input.heightCm;
    const sexIds = logic.ui.sex_options.map((s) => s.id);
    if (!given(h) || !sexIds.includes(input.sex))
      errors.push({ code: "height_sex_required", text: fill(msg.error_height_sex_required, { basis: usedOpt.label }) });
    else if (!isNum(h) || h < logic.height.min_inclusive || h > logic.height.max_inclusive)
      errors.push({ code: "height_out_of_range", text: msg.error_height_out_of_range });
  }

  // --- rows ---
  const rows = [];
  for (const r of input.rows || []) {
    const a = agents[r.agent];
    if (!a) { errors.push({ code: "unknown_agent", agent: r.agent, text: fill(msg.error_unknown_agent, { agent: r.agent }) }); continue; }
    const v = a.variants.find((x) => x.id === (r.variant || "plain"));
    if (!v) { errors.push({ code: "unknown_variant", agent: a.id, text: fill(msg.error_unknown_variant, { agent: a.label, variant: r.variant }) }); continue; }
    if (!isNum(r.amount)) { errors.push({ code: "non_numeric_amount", agent: a.id, text: fill(msg.error_non_numeric_amount, { agent: a.label }) }); continue; }
    if (r.amount < 0) { errors.push({ code: "negative_amount", agent: a.id, text: fill(msg.error_negative_amount, { agent: a.label }) }); continue; }
    if (!logic.units.amount_units.includes(r.unit)) { errors.push({ code: "unknown_unit", agent: a.id, text: fill(msg.error_unknown_unit, { agent: a.label, unit: r.unit }) }); continue; }
    let mg = r.amount;
    if (r.unit === "mL") {
      if (a.fixed_mg_per_ml !== undefined) mg = r.amount * a.fixed_mg_per_ml;
      else if (!given(r.concentrationPercent)) { errors.push({ code: "concentration_required", agent: a.id, text: fill(msg.error_concentration_required, { agent: a.label }) }); continue; }
      else if (!isNum(r.concentrationPercent) || r.concentrationPercent <= 0 || r.concentrationPercent > a.max_concentration_percent) {
        errors.push({ code: "concentration_out_of_range", agent: a.id, text: fill(msg.error_concentration_out_of_range, { agent: a.label, max: a.max_concentration_percent }) }); continue;
      } else mg = r.amount * r.concentrationPercent * logic.units.mg_per_ml_per_percent;
    }
    if (mg === 0) continue; // zero rows are ignored silently
    rows.push({ a, v, mg });
  }

  if (errors.length) return { status: "error", errors, warnings: [], info: [], risk_notes: [] };

  // --- dosing weight ---
  const bw = basisWeight(logic, usedOpt, w, input.heightCm, input.sex);
  const dosingW = Math.min(bw, w);

  // --- age notes ---
  if (!given(age)) info.push({ code: "age_not_entered", text: msg.info_age_not_entered });
  const ir = logic.infant_reduction;
  if (given(age) && age < ir.below_age_years) warnings.push({ code: "infant_reduction", text: msg.warning_infant_reduction });

  // --- max table ---
  const max_table = [];
  const maxOf = {};
  for (const a of logic.agents) {
    const pedsWarn = a.peds_warning && given(age) && age < a.peds_warning.below_age_years ? [a.peds_warning.code] : [];
    for (const v of a.variants) {
      const m = agentMax(logic, a, v, dosingW, age);
      maxOf[`${a.id}/${v.id}`] = m.max_mg;
      max_table.push({ agent: a.id, variant: v.id, ...m, ml_at: mlAt(logic, a, m.max_mg), counted_in_total: a.counted_in_total, warning_codes: pedsWarn });
    }
  }

  // --- rows: totals ---
  const breakdown = [];
  const ex = logic.agents.find((a) => !a.counted_in_total);
  const partnerId = ex ? ex.same_syringe_bupivacaine_ratio.partner_agent : null;
  let total = 0, counted = 0, exparelMg = null, exparelMax = null, bupiHclMg = 0, otherNonBupi = false;
  const seenPedsWarn = new Set();
  for (const { a, v, mg } of rows) {
    const max = maxOf[`${a.id}/${v.id}`];
    const fraction = max === null ? null : mg / max;
    breakdown.push({ agent: a.id, variant: v.id, mg, max_mg: max, fraction, counted_in_total: a.counted_in_total });
    if (a.peds_warning && given(age) && age < a.peds_warning.below_age_years && !seenPedsWarn.has(a.id)) {
      seenPedsWarn.add(a.id);
      warnings.push({ code: a.peds_warning.code, agent: a.id, text: msg[`warning_${a.peds_warning.code}`] });
    }
    if (a.counted_in_total && max === null) {
      warnings.push({ code: "no_max_for_age", agent: a.id, text: fill(msg.warning_no_max_for_age, { agent: a.label }) });
    } else if (a.counted_in_total) { total += fraction; counted++; }
    else { exparelMg = (exparelMg || 0) + mg; exparelMax = max; }
    if (a.id === partnerId) bupiHclMg += mg;
    else if (a.counted_in_total) otherNonBupi = true;
  }

  const mix = logic.mixing;
  let total_fraction = null, remaining = [];
  if (counted > 0) {
    total_fraction = total;
    const pct = Math.round(total * 100);
    if (total > mix.over_fraction) warnings.push({ code: "over_max", text: fill(msg.warning_over_max, { percent: pct }) });
    else if (total >= mix.caution_fraction) warnings.push({ code: "near_max", text: fill(msg.warning_near_max, { percent: pct }) });
  }
  const left = 1 - (total_fraction || 0);
  if (left > 0) {
    for (const t of max_table) {
      if (!t.counted_in_total || t.max_mg === null) continue;
      const mg = t.max_mg * left;
      remaining.push({ agent: t.agent, variant: t.variant, mg, ml_at: mlAt(logic, agents[t.agent], mg) });
    }
  }

  // --- Exparel ---
  if (exparelMg !== null) {
    info.push({ code: "exparel_not_in_total", text: msg.info_exparel_not_in_total });
    info.push({ code: "exparel_96h", text: msg.info_exparel_96h });
    if (exparelMax !== null && exparelMg > exparelMax) warnings.push({ code: "exparel_over_max", agent: ex.id, text: fill(msg.warning_exparel_over_max, { max: Math.round(exparelMax) }) });
    if (bupiHclMg > 0 && bupiHclMg / exparelMg > frac(ex.same_syringe_bupivacaine_ratio))
      warnings.push({ code: "exparel_ratio", agent: ex.id, text: msg.warning_exparel_ratio });
    if (otherNonBupi) warnings.push({ code: "exparel_other_la", agent: ex.id, text: msg.warning_exparel_other_la });
  }

  if (rows.length === 0) info.push({ code: "no_rows", text: msg.info_no_rows });

  // --- risk factors (notes only, never change the numbers) ---
  for (const id of input.riskFactors || []) {
    const rf = logic.risk_factors.find((x) => x.id === id);
    if (rf) risk_notes.push({ code: rf.id, text: msg[rf.message] });
  }

  return {
    status: "ok", errors: [], warnings, info, risk_notes,
    basis_used: basisUsed, basis_weight_kg: bw, dosing_weight_kg: dosingW,
    max_table, breakdown, total_fraction, remaining,
    exparel_mg: exparelMg, exparel_max_mg: exparelMax,
  };
}

module.exports = { computeLAMax };
