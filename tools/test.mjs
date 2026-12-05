// Regression tests for the shared engine logic + a sanity pass over real content.
// Zero-dependency runner. Imports the ACTUAL shipped web modules so a change to
// engine behaviour OR to a tested content module is caught here.
//
//   cd tools && npm test
import { evaluate } from "../web/src/lib/expr.js";
import { runCalculator } from "../web/src/lib/calcEngine.js";
import { zoneForWeight, estimateWeight, doseFromRule } from "../web/src/lib/weightZones.js";
import { makeSearch } from "../web/src/lib/search.js";
import { parseRichText, isStructured, leadLabel, tableColumnWeights, shouldStackTable } from "../web/src/lib/richText.js";
import { loadModules, loadConfig } from "./lib/content.mjs";
import { interpret as axisInterpret } from "../web/src/lib/axisEngine.js";
import { interpret as abgInterpret } from "../web/src/lib/acidBaseEngine.js";
import { evaluate as extubationEvaluate, alertItemIds as extubationAlertItemIds, alertScreenId as extubationAlertScreenId } from "../web/src/lib/extubationEngine.js";
import { computeNEE } from "../web/src/lib/neeEngine.js";
import { computeLAMax } from "../web/src/lib/laMaxEngine.js";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

let pass = 0;
let fail = 0;
const failures = [];

function ok(name, cond, detail = "") {
  if (cond) { pass++; }
  else { fail++; failures.push(`✗ ${name}${detail ? " — " + detail : ""}`); }
}
function eq(name, actual, expected) {
  ok(name, Object.is(actual, expected) || actual === expected, `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}
function near(name, actual, expected, tol = 1e-6) {
  ok(name, Math.abs(actual - expected) <= tol, `got ${actual}, expected ${expected} ±${tol}`);
}
function throws(name, fn) {
  try { fn(); ok(name, false, "expected a throw"); }
  catch { ok(name, true); }
}

// ---------------------------------------------------------------- expr.js
near("expr: precedence 2+3*4", evaluate("2+3*4", {}), 14);
near("expr: parens (2+3)*4", evaluate("(2+3)*4", {}), 20);
near("expr: pow right-assoc 2^3^2", evaluate("2^3^2", {}), 512);
near("expr: negative exponent 150*2^(-(8-4)/4)", evaluate("150 * 2 ^ (-(8-4)/4)", {}), 75);
near("expr: cbrt(27)", evaluate("cbrt(27)", {}), 3);
near("expr: sqrt(qt/... ) style", evaluate("qt / sqrt(60/hr)", { qt: 400, hr: 80 }), 400 / Math.sqrt(0.75));
near("expr: min(3,5,1)", evaluate("min(3,5,1)", {}), 1);
near("expr: unary minus", evaluate("-5 + 3", {}), -2);
near("expr: Holliday-Segar piecewise @ 25kg",
  evaluate("4 * min(weight, 10) + 2 * max(0, min(weight - 10, 10)) + 1 * max(0, weight - 20)", { weight: 25 }), 65);
throws("expr: unknown variable throws", () => evaluate("foo + 1", {}));
throws("expr: unknown function throws", () => evaluate("frobnicate(2)", {}));
throws("expr: trailing garbage throws", () => evaluate("2 + + ", {}));

// ---------------------------------------------------------------- weightZones.js
const zones = await loadConfig("weight-zones.json");
eq("zone: 14.3 kg → gap snaps to lower zone (Violet/4)", zoneForWeight(zones, 14.3)?.zone, 4);
eq("zone: 2 kg → clamps to first zone", zoneForWeight(zones, 2)?.zone, 1);
eq("zone: 100 kg → clamps to last zone", zoneForWeight(zones, 100)?.zone, zones.zones[zones.zones.length - 1].zone);
eq("zone: exact boundary 15 kg → Amber/5", zoneForWeight(zones, 15)?.zone, 5);
eq("zone: NaN weight → null", zoneForWeight(zones, NaN), null);

const est = estimateWeight(zones, { ageYears: 2 });
near("estimateWeight: 2 y → (2×2)+8 = 12 kg", est.weightKg, 12);
ok("estimateWeight: flagged estimated", est.estimated === true);

const epiRule = { perKg: 0.01, unit: "mg", maxDose: 1, concentration: "0.1 mg/mL", mlPerUnit: 10 };
const epi = doseFromRule(epiRule, 14.3);
near("dose: epi 0.01 mg/kg × 14.3 kg", epi.amount, 0.143);
near("dose: epi volume = 1.43 mL", epi.volumeMl, 1.43);
ok("dose: epi not capped at 14.3 kg", epi.capped === false);
near("dose: epi capped at 1 mg for 200 kg", doseFromRule(epiRule, 200).amount, 1);
ok("dose: epi flagged capped at 200 kg", doseFromRule(epiRule, 200).capped === true);

const atropineRule = { perKg: 0.02, unit: "mg", minDose: 0.1, maxDose: 0.5 };
near("dose: atropine floored to 0.1 mg at 3 kg", doseFromRule(atropineRule, 3).amount, 0.1);
ok("dose: atropine flagged floored at 3 kg", doseFromRule(atropineRule, 3).floored === true);
near("dose: atropine capped at 0.5 mg at 30 kg", doseFromRule(atropineRule, 30).amount, 0.5);

const rangeRule = { perKg: 0.1, perKgHigh: 0.2, unit: "mg", maxDose: 10 };
const rng = doseFromRule(rangeRule, 20);
near("dose: range low 0.1 mg/kg × 20", rng.amount, 2);
near("dose: range high 0.2 mg/kg × 20", rng.amountHigh, 4);

// ---------------------------------------------------------------- calcEngine.js (against real content)
const mods = await loadModules();
const byId = Object.fromEntries(mods.map((m) => [m.json.id, m.json]));

const heart = byId["heart-score"];
ok("content: heart-score present", !!heart);
const heartMax = runCalculator(heart, { items: Object.fromEntries(heart.items.map((i) => [i.key, i.options.length - 1])) });
eq("HEART: all-max score = 10", heartMax.score, 10);
eq("HEART: all-max band = High risk", heartMax.bands[0]?.label, "High risk");
const heartPartial = runCalculator(heart, { items: { history: 0 } });
ok("HEART: partial → incomplete", heartPartial.incomplete === true);
const heartZero = runCalculator(heart, { items: Object.fromEntries(heart.items.map((i) => [i.key, 0])) });
eq("HEART: all-zero score = 0", heartZero.score, 0);
eq("HEART: all-zero band = Low risk", heartZero.bands[0]?.label, "Low risk");

const wellsDvt = byId["wells-dvt"];
if (wellsDvt) {
  // 3 positive 1-pointers + alternative-dx (−2) = 1 → Moderate band
  const st = { items: {} };
  wellsDvt.items.forEach((it, i) => { st.items[it.key] = i < 3 ? 1 : 0; });
  const altIdx = wellsDvt.items.findIndex((it) => it.key === "altDx");
  st.items[wellsDvt.items[altIdx].key] = 1; // the −2 option
  const r = runCalculator(wellsDvt, st);
  eq("Wells DVT: 3×(+1) + (−2) = 1", r.score, 1);
  ok("Wells DVT: score 1 → Moderate band", /^Moderate probability/.test(r.bands[0]?.label || ""), `got "${r.bands[0]?.label}"`);
}

const qtc = byId["qtc"];
const qr = runCalculator(qtc, { inputs: { qt: "400", hr: "80" } });
const bazett = qr.results.find((x) => x.key === "bazett");
const frid = qr.results.find((x) => x.key === "fridericia");
eq("QTc: Bazett(400,80) rounds to 462", bazett.value, 462);
eq("QTc: Fridericia(400,80) rounds to 440", frid.value, 440);
ok("QTc: Bazett 462 lands in the prolonged (450-499) band", (qr.bandsByKey["bazett"] || []).some((b) => b.min === 450 && b.max === 499));

const msi = byId["modified-shock-index"];
if (msi) {
  const r = runCalculator(msi, { inputs: { hr: "120", sbp: "90", dbp: "60" } });
  eq("MSI: MAP(90/60) → 70 mmHg", r.results.find((x) => x.key === "map").value, 70);
  eq("MSI: 120 / 70 → 1.71", r.results.find((x) => x.key === "msi").value, 1.71);
  ok("MSI: 1.71 lands in the ≥1.7 high-risk band",
    (r.bandsByKey["msi"] || []).some((b) => b.min === 1.7 && /high risk/i.test(b.label)));
}

// Peds pre-arrival card: atropine follows the AHA/AAP 2025 bradycardia algorithm
// (0.02 mg/kg, floor 0.1 mg, max single dose 0.5 mg) — it once capped at 1 mg.
{
  const pre = byId["peds-pre-arrival-card"];
  const f = pre?.embeddedCalculator?.formulas?.find((x) => x.key === "atropine");
  if (f) {
    near("pre-arrival: atropine 3 kg → 0.1 mg floor", evaluate(f.expression, { weight: 3 }), 0.1);
    near("pre-arrival: atropine 15 kg → 0.3 mg", evaluate(f.expression, { weight: 15 }), 0.3);
    near("pre-arrival: atropine 40 kg → 0.5 mg cap", evaluate(f.expression, { weight: 40 }), 0.5);
  } else ok("pre-arrival: atropine formula present", false);
}

const aadd = byId["age-adjusted-d-dimer"];
if (aadd) {
  const val = (r, k) => r.results.find((x) => x.key === k)?.value;
  const band = (r, k) => (r.bandsByKey[k] || [])[0]?.severity;
  const young = runCalculator(aadd, { inputs: { age: "45", ddimer: "480", unit: "1" } });
  eq("Age-adj D-dimer: age 45 keeps the 500 floor", val(young, "cutoff"), 500);
  eq("Age-adj D-dimer: 480 at age 45 is negative", band(young, "ratio"), "low");
  const old = runCalculator(aadd, { inputs: { age: "78", ddimer: "650", unit: "1" } });
  eq("Age-adj D-dimer: age 78 → cutoff 780 ng/mL", val(old, "cutoff"), 780);
  eq("Age-adj D-dimer: 780 ng/mL = 0.78 mg/L", val(old, "cutoffMg"), 0.78);
  eq("Age-adj D-dimer: 650 at age 78 is negative (0.83×)", val(old, "ratio"), 0.83);
  eq("Age-adj D-dimer: 0.83× lands in the negative band", band(old, "ratio"), "low");
  const mg = runCalculator(aadd, { inputs: { age: "78", ddimer: "0.9", unit: "1000" } });
  eq("Age-adj D-dimer: 0.9 mg/L at age 78 is positive", band(mg, "ratio"), "moderate");
  const edge = runCalculator(aadd, { inputs: { age: "70", ddimer: "700", unit: "1" } });
  eq("Age-adj D-dimer: exactly at cutoff is positive", band(edge, "ratio"), "moderate");
  const noUnit = runCalculator(aadd, { inputs: { age: "70", ddimer: "700" } });
  eq("Age-adj D-dimer: cutoff shows before units are picked", val(noUnit, "cutoff"), 700);
  eq("Age-adj D-dimer: no ratio until units are picked", val(noUnit, "ratio"), undefined);
}

const hs = byId["holliday-segar-maintenance-fluids"];
if (hs) {
  const r8 = runCalculator(hs, { inputs: { weight: "8" } });
  const r15 = runCalculator(hs, { inputs: { weight: "15" } });
  eq("Holliday-Segar: 8 kg → 32 mL/h", r8.results.find((x) => x.key === "rate").value, 32);
  eq("Holliday-Segar: 15 kg → 50 mL/h", r15.results.find((x) => x.key === "rate").value, 50);
}

const grace = byId["grace-acs"];
if (grace) {
  const r = runCalculator(grace, {});
  eq("GRACE: engine=external is flagged incomplete", r.incomplete, true);
}

// ---------------------------------------------------------------- search.js
const searchEntries = [
  { id: "a", title: "HEART Score", section: "Calculators", category: "Cardiovascular", tags: ["chest pain"], keywords: [] },
  { id: "b", title: "Glasgow-Blatchford", section: "Calculators", category: "GI", tags: [], keywords: ["gbs"] },
  { id: "c", title: "Wells PE", section: "Calculators", category: "Pulmonary", tags: ["chest pain"], keywords: [] },
];
const search = makeSearch(searchEntries);
eq("search: exact title ranks first", search("heart score")[0].id, "a");
eq("search: keyword 'gbs' finds Glasgow-Blatchford", search("gbs")[0].id, "b");
eq("search: tag 'chest pain' returns 2", search("chest pain").length, 2);
eq("search: no query → empty", search("").length, 0);
eq("search: section filter", search("chest pain", { section: "Calculators" }).length, 2);

// ---------------------------------------------------------------- content sanity
for (const m of mods) {
  const j = m.json;
  if (j.contentType === "calculator" && j.engine === "additive") {
    const bad = (j.items || []).find((it) => !it.options || it.options.length < 2);
    ok(`content: ${j.id} additive items have ≥2 options`, !bad, bad ? `item ${bad?.key}` : "");
    // every interpretation band with a min should have a >= min max (or none)
    const badBand = (j.interpretation || []).find((b) => b.min != null && b.max != null && b.max < b.min);
    ok(`content: ${j.id} interpretation bands are ordered`, !badBand);
  }
  if (j.contentType === "calculator" && j.engine === "formula") {
    for (const f of j.formulas || []) {
      // every variable in the expression must be a declared input key or a known fn
      const ids = [...f.expression.matchAll(/[a-zA-Z_]\w*/g)].map((x) => x[0]);
      const inputKeys = new Set((j.inputs || []).map((i) => i.key));
      const fns = new Set(["sqrt", "cbrt", "abs", "ln", "log10", "exp", "min", "max", "round", "floor", "ceil"]);
      const undef = ids.find((id) => !inputKeys.has(id) && !fns.has(id));
      ok(`content: ${j.id} formula "${f.key}" vars all declared`, !undef, undef ? `unknown "${undef}"` : "");
    }
  }
}

// ------------------------------------------------- nested lists (listItem)
// The structure is backward-compatible by design: a plain string is a leaf,
// so every list authored before nesting existed must still be valid. These
// assertions guard both halves of that promise.
{
  const listDepth = (items) =>
    1 +
    Math.max(
      0,
      ...items.map((it) =>
        it && typeof it === "object" && Array.isArray(it.items)
          ? listDepth(it.items)
          : 0,
      ),
    );

  let flatLists = 0;
  let nestedLists = 0;
  let deepest = 0;
  let badItem = null;
  let badSubsteps = null;

  const visitItems = (items, id) => {
    const depth = listDepth(items);
    deepest = Math.max(deepest, depth);
    if (depth > 1) nestedLists += 1;
    else flatLists += 1;
    for (const it of items) {
      if (typeof it === "string") continue;
      if (!it || typeof it !== "object" || typeof it.text !== "string" || !it.text) {
        badItem = `${id}: list entry is neither a string nor { text }`;
      } else if (it.items !== undefined) {
        if (!Array.isArray(it.items) || it.items.length === 0) {
          badItem = `${id}: "${it.text.slice(0, 30)}" has an empty items[]`;
        } else {
          visitItems(it.items, id);
        }
      }
    }
  };

  for (const m of mods) {
    const j = m.json;
    for (const b of j.body || []) {
      if (b.type === "list") visitItems(b.items || [], j.id);
    }
    for (const n of j.nodes || []) {
      if (!n.substeps) continue;
      if (!Array.isArray(n.substeps.items) || n.substeps.items.length === 0) {
        badSubsteps = `${j.id}/${n.id}`;
      } else {
        visitItems(n.substeps.items, `${j.id}/${n.id}`);
      }
    }
  }

  ok("lists: every entry is a string or { text }", !badItem, badItem ?? "");
  ok("lists: no substeps with an empty items[]", !badSubsteps, badSubsteps ?? "");
  ok("lists: flat string lists still present (backward compatible)", flatLists > 0, `${flatLists} flat`);
  ok("lists: nesting is in use", nestedLists > 0, `${nestedLists} nested`);
  ok(
    `lists: nesting stays within the 3-level cap (deepest ${deepest})`,
    deepest <= 3,
    `deepest ${deepest}`,
  );
}

// ------------------------------------------------- text format (richText.js)
{
  const plain = parseRichText("One plain sentence.");
  eq("rich: plain text is one paragraph", plain.length, 1);
  eq("rich: plain text is not structured", isStructured("One plain sentence."), false);

  const b = parseRichText("Intro line.\n\nSecond para\nwith a break.\n- first\n- second\n  - nested\n\n1. step one\n2. step two");
  eq("rich: block count", b.length, 4);
  eq("rich: paragraph 2 keeps its line break", b[1].lines.length, 2);
  eq("rich: bullets are unordered", b[2].ordered, false);
  eq("rich: bullet count", b[2].items.length, 2);
  eq("rich: two-space indent nests", b[2].items[1].items[0].text, "nested");
  eq("rich: numbered list is ordered", b[3].ordered, true);
  eq("rich: numbered text drops its number", b[3].items[1].text, "step two");

  const cont = parseRichText("- a long item\n  that wraps on\n- next");
  eq("rich: indented plain line continues the item", cont[0].items[0].text, "a long item that wraps on");
  eq("rich: decimals are not list markers", parseRichText("2.5 mg/kg IV").length === 1 && parseRichText("2.5 mg/kg IV")[0].type, "p");
  eq("rich: CRLF normalized", parseRichText("a\r\n\r\nb").length, 2);

  eq("rich: ALL-CAPS lead label", JSON.stringify(leadLabel("LEVEL: posterior axillary line")), JSON.stringify(["LEVEL:", "posterior axillary line"]));
  eq("rich: a label alone on its line is a sub-header", JSON.stringify(leadLabel("POSITION:")), JSON.stringify(["POSITION:", ""]));
  eq("rich: sentence colon is not a label", leadLabel("Note the ratio: 2 to 1"), null);
  eq("rich: single capital is not a label", leadLabel("A: something"), null);

  const w = tableColumnWeights(["Agent", "Dose", "Notes"], [["Ketamine", "1-2 mg/kg", "Maintains airway reflexes and respiratory drive in most patients"]]);
  near("table: weights sum to 1", w.reduce((a, x) => a + x, 0), 1);
  ok("table: wordier column is wider", w[2] > w[1] && w[2] > w[0]);
  ok("table: no column far below an even share", Math.min(...w) >= 0.55 / 3);
  const t = tableColumnWeights(["Etiology", "Recognition and treatment"], [["Tension pneumothorax", "Mediastinal shift impairs venous return. Absent breath sounds, tracheal deviation, distended neck veins."]]);
  eq("table: three columns stack on a phone", shouldStackTable(["a", "b", "c"], [["1", "2", "3"]]), true);
  eq("table: short two-column table stays a table", shouldStackTable(["Drug", "Dose"], [["Ketamine", "1-2 mg/kg"]]), false);
  eq("table: label + paragraph table stacks", shouldStackTable(["Etiology", "Recognition"], [["Tension pneumothorax", "Mediastinal shift impairs venous return. Absent breath sounds, tracheal deviation."]]), true);
  ok("table: a column is at least as wide as its longest word", t[0] >= 0.4, `got ${t[0].toFixed(3)}`);
}

// ------------------------------------------ EKG axis engine (golden vectors)
// The same file ios/Tests (AxisEngineParityTests) runs against the Swift port.
{
  const { cases } = JSON.parse(readFileSync(new URL("./fixtures/axis-golden-vectors.json", import.meta.url)));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  for (const c of cases) {
    const r = axisInterpret(c.input);
    const e = c.expect;
    const errs = [];
    const chk = (k, got, want) => { if (!same(got, want)) errs.push(`${k}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
    if ("status" in e) chk("status", r.status, e.status);
    if ("error" in e) chk("error", r.error, e.error);
    if ("qrsAxis" in e) chk("qrsAxis", r.qrs?.axis, e.qrsAxis);
    if ("qrsKey" in e) chk("qrsKey", r.qrs?.class?.key, e.qrsKey);
    if ("pAxis" in e) chk("pAxis", r.p?.axis, e.pAxis);
    if ("pKey" in e) chk("pKey", r.p?.class?.key, e.pKey);
    if ("tAxis" in e) chk("tAxis", r.t?.axis, e.tAxis);
    if ("tKey" in e) chk("tKey", r.t?.class?.key, e.tKey);
    if ("qrsTAngle" in e) chk("qrsTAngle", r.qrsT?.angle, e.qrsTAngle);
    if ("qrsTKey" in e) chk("qrsTKey", r.qrsT?.key, e.qrsTKey);
    if ("range" in e) chk("range", r.qrs?.range, e.range);
    if ("differential" in e) chk("differential", r.differential ?? null, e.differential);
    if ("flagsExact" in e) chk("flagsExact", [...r.flags].sort(), [...e.flagsExact].sort());
    for (const f of e.flagsInclude || []) if (!r.flags.includes(f)) errs.push(`missing flag ${f}`);
    for (const f of e.flagsExclude || []) if (r.flags.includes(f)) errs.push(`unexpected flag ${f}`);
    for (const w of e.warningsInclude || []) if (!r.warnings.includes(w)) errs.push(`missing warning ${w}`);
    for (const w of e.warningsExclude || []) if (r.warnings.includes(w)) errs.push(`unexpected warning ${w}`);
    ok(`axis: ${c.name}`, !errs.length, errs.join("; "));
  }
}

// ------------------------------------- acid-base analyzer (golden vectors)
// The same file ios/Tests (AcidBaseParityTests) runs against the Swift port.
{
  const { cases } = JSON.parse(readFileSync(new URL("./fixtures/acid-base-golden-vectors.json", import.meta.url)));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const sorted = (a) => [...(a || [])].sort();
  for (const c of cases) {
    const r = abgInterpret(c.input);
    const e = c.expect;
    const errs = [];
    const chk = (k, got, want) => { if (!same(got, want)) errs.push(`${k}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
    const comp = r.compensation;
    if ("status" in e) chk("status", r.status, e.status);
    if ("error" in e) chk("error", r.error, e.error);
    if ("phStatus" in e) chk("phStatus", r.phStatus, e.phStatus);
    if ("sample" in e) chk("sample", r.sample, e.sample);
    if ("estPh" in e) chk("estPh", r.estimatedArterial?.ph, e.estPh);
    if ("estPaco2" in e) chk("estPaco2", r.estimatedArterial?.paco2, e.estPaco2);
    if ("estHco3" in e) chk("estHco3", r.estimatedArterial?.hco3, e.estHco3);
    if ("primary" in e) chk("primary", r.primary, e.primary);
    if ("compensation" in e) chk("compensation", comp ?? null, e.compensation);
    if ("compRule" in e) chk("compRule", comp?.rule, e.compRule);
    if ("compKey" in e) chk("compKey", comp?.key, e.compKey);
    if ("expectedCenter" in e) chk("expectedCenter", comp?.expected?.center, e.expectedCenter);
    if ("expectedLo" in e) chk("expectedLo", comp?.expected?.lo, e.expectedLo);
    if ("expectedHi" in e) chk("expectedHi", comp?.expected?.hi, e.expectedHi);
    if ("acuteCenter" in e) chk("acuteCenter", comp?.expected?.acute?.center, e.acuteCenter);
    if ("chronicCenter" in e) chk("chronicCenter", comp?.expected?.chronic?.center, e.chronicCenter);
    if ("hhCalculated" in e) chk("hhCalculated", r.hh?.calculatedPh, e.hhCalculated);
    if ("agValue" in e) chk("agValue", r.ag?.value, e.agValue);
    if ("agCorrected" in e) chk("agCorrected", r.ag?.corrected, e.agCorrected);
    if ("agUsed" in e) chk("agUsed", r.ag?.used, e.agUsed);
    if ("agKey" in e) chk("agKey", r.ag?.key, e.agKey);
    if ("deltaRatio" in e) chk("deltaRatio", r.deltaRatio?.value, e.deltaRatio);
    if ("deltaKey" in e) chk("deltaKey", r.deltaRatio?.key, e.deltaKey);
    if ("disordersExact" in e) chk("disordersExact", sorted(r.disorders), sorted(e.disordersExact));
    if ("differentialsExact" in e) chk("differentialsExact", sorted(r.differentials), sorted(e.differentialsExact));
    if ("flagsExact" in e) chk("flagsExact", sorted(r.flags), sorted(e.flagsExact));
    for (const f of e.flagsInclude || []) if (!(r.flags || []).includes(f)) errs.push(`missing flag ${f}`);
    for (const f of e.flagsExclude || []) if ((r.flags || []).includes(f)) errs.push(`unexpected flag ${f}`);
    ok(`acid-base: ${c.name}`, !errs.length, errs.join("; "));
  }
  // Every key the engine emits for these cases must have copy in the module.
  const abg = byId["acid-base-analyzer"];
  if (abg) {
    const C = abg.toolContent;
    const missing = [];
    for (const c of cases) {
      const r = abgInterpret(c.input);
      if (r.status === "incomplete" && !C.statusMessages.incomplete) missing.push("incomplete");
      if (r.error && !C.statusMessages.errors[r.error]) missing.push(r.error);
      if (r.status !== "ok") continue;
      if (!C.phStatus[r.phStatus]) missing.push(`phStatus.${r.phStatus}`);
      if (!C.primary[r.primary]) missing.push(`primary.${r.primary}`);
      if (r.compensation && !C.compensation[r.compensation.key]) missing.push(`compensation.${r.compensation.key}`);
      if (r.compensation && !C.compensationRules[r.compensation.rule]) missing.push(`rule.${r.compensation.rule}`);
      if (r.deltaRatio && !C.deltaRatio.bands[r.deltaRatio.key]) missing.push(`delta.${r.deltaRatio.key}`);
      for (const f of r.flags) if (!C.flags[f]) missing.push(`flag.${f}`);
      for (const d of r.differentials) if (!C.differentials[d]) missing.push(`differential.${d}`);
    }
    ok("acid-base: module has copy for every engine key", !missing.length, [...new Set(missing)].join(", "));
  }
}

// ------------------------------- extubation decision tool (kit vignettes)
// The kit in Resources/Extubation/ is the only source of truth: every vignette
// must pass, served copies must be byte-identical, and no JSON text or
// clinical number may appear in the tool's code.
{
  const KIT = new URL("../Resources/Extubation/", import.meta.url);
  const logicBytes = readFileSync(new URL("extubation-logic.json", KIT));
  const logic = JSON.parse(logicBytes.toString("utf8"));
  const vig = JSON.parse(readFileSync(new URL("extubation-vignettes.json", KIT), "utf8"));
  eq("extubation: vignettes are for this logic version", vig.logicVersion, logic.version);
  for (const v of vig.vignettes) {
    const r = extubationEvaluate(logic, v.answers);
    const got = { ...r, alerts: r.alerts.map((a) => a.id) };
    for (const [k, want] of Object.entries(v.expect)) {
      eq(`extubation ${v.id} ${k}`, JSON.stringify(got[k]), JSON.stringify(want));
    }
  }
  eq("extubation: alertScreenId(ALERT_ICU_AIRWAY)", extubationAlertScreenId(logic, "ALERT_ICU_AIRWAY"), "icu_airway");
  eq("extubation: alertItemIds after checking secretions", JSON.stringify(extubationAlertItemIds(logic, { icu_airway: ["secr"] }, "ALERT_ICU_AIRWAY")), JSON.stringify(["cough", "mental"]));

  // Served copies (web/content after sync; tools/dist after deploy) match the kit byte for byte.
  for (const rel of ["../web/content/tools/extubation-logic.json", "dist/content/tools/extubation-logic.json"]) {
    const u = new URL(rel, import.meta.url);
    if (existsSync(u)) ok(`extubation: ${rel} is byte-identical to the kit`, readFileSync(u).equals(logicBytes));
  }
  // Local only: the repo kit matches the owner's kit folder beside the repo.
  const ownerKit = new URL("../../Resources/Extubation/", import.meta.url);
  if (existsSync(ownerKit)) {
    for (const f of ["extubation-logic.json", "extubation-vignettes.json", "extubation-engine-reference.js", "extubation-decision-protocol.html"]) {
      ok(`extubation: repo kit ${f} matches the owner kit`, readFileSync(new URL(f, ownerKit)).equals(readFileSync(new URL(f, KIT))));
    }
  }

  // No JSON text and no clinical numbers in the tool's code.
  const strings = [];
  (function walk(o) {
    if (typeof o === "string") { if (/\s/.test(o.trim()) && o.length >= 8) strings.push(o); }
    else if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === "object") Object.values(o).forEach(walk);
  })(logic);
  const codeFiles = [
    "../web/src/lib/extubationEngine.js",
    "../web/src/views/extubationTool.js",
    "../ios/Packages/ExtubationEngine/Sources/ExtubationEngine/ExtubationEngine.swift",
    "../ios/Packages/ExtubationEngine/Sources/ExtubationEngine/ExtubationLogic.swift",
    "../ios/Sources/Views/ExtubationToolView.swift",
    "../ios/Sources/Views/ExtubationCardView.swift",
  ];
  const clinicalNumber = /\b\d+(\.\d+)?\s?(%|mL|mg|cmH2O|mmHg|hours?|days?)\b|\b(19|20)\d\d;\d+/;
  for (const rel of codeFiles) {
    const u = new URL(rel, import.meta.url);
    if (!existsSync(u)) { ok(`extubation: ${rel} exists`, false); continue; }
    const src = readFileSync(u, "utf8");
    const leaked = strings.filter((s) => src.includes(s));
    ok(`extubation: no JSON text in ${rel}`, leaked.length === 0, leaked.slice(0, 3).join(" | "));
    const m = clinicalNumber.exec(src);
    ok(`extubation: no clinical number in ${rel}`, !m, m?.[0]);
  }
}

// ------------------------------------------ NEE calculator (kit vignettes)
// Same comparison rules as Resources/NEE/run-vignettes.js: absolute tolerance
// from the file; warning/info/error codes compared as sets.
{
  const KIT = new URL("../Resources/NEE/", import.meta.url);
  const logicBytes = readFileSync(new URL("nee-logic.json", KIT));
  const logic = JSON.parse(logicBytes.toString("utf8"));
  const suite = JSON.parse(readFileSync(new URL("nee-vignettes.json", KIT), "utf8"));
  eq("nee: vignettes are for this logic version", suite.logic_version, logic.logic_version);
  const tol = suite.tolerance;
  const sameCodes = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  const close = (a, b) => (a === null || b === null ? a === b : Math.abs(a - b) <= tol);
  for (const v of suite.vignettes) {
    const r = computeNEE(logic, v.input);
    const e = v.expect;
    const fails = [];
    if (r.status !== e.status) fails.push("status");
    if (e.status === "ok") {
      if (!close(r.nee_mcg_kg_min, e.nee_mcg_kg_min)) fails.push("nee_mcg_kg_min");
      if (!close(r.nee_mcg_min, e.nee_mcg_min)) fails.push("nee_mcg_min");
      if (!close(r.adjunct_mcg_kg_min, e.adjunct_mcg_kg_min)) fails.push("adjunct_mcg_kg_min");
      if (!sameCodes(r.warnings.map((w) => w.code), e.warnings)) fails.push("warnings");
      if (!sameCodes(r.info.map((i) => i.code), e.info)) fails.push("info");
      if (e.formula && r.formula !== e.formula) fails.push("formula");
    } else if (!sameCodes(r.errors.map((x) => x.code), e.errors)) fails.push("errors");
    ok(`nee ${v.id} ${v.title}`, fails.length === 0, fails.join(", "));
  }
  for (const rel of ["../web/content/tools/nee-logic.json", "dist/content/tools/nee-logic.json"]) {
    const u = new URL(rel, import.meta.url);
    if (existsSync(u)) ok(`nee: ${rel} is byte-identical to the kit`, readFileSync(u).equals(logicBytes));
  }
  const ownerKit = new URL("../../Resources/NEE/", import.meta.url);
  if (existsSync(ownerKit)) {
    for (const f of ["nee-logic.json", "nee-vignettes.json", "nee-engine-reference.js", "run-vignettes.js", "CODE-INSTRUCTIONS.md", "SOURCES-AND-VERIFICATION.md"]) {
      ok(`nee: repo kit ${f} matches the owner kit`, readFileSync(new URL(f, ownerKit)).equals(readFileSync(new URL(f, KIT))));
    }
  }
  // Kit acceptance grep: no factor, threshold or message text in engine/screen code.
  const strings = [];
  (function walk(o) {
    if (typeof o === "string") { if (/\s/.test(o.trim()) && o.length >= 8) strings.push(o); }
    else if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === "object") Object.values(o).forEach(walk);
  })(logic);
  const numbers = /(?<![\w.])(0\.06|0\.0025|2\.5|150|0\.125|0\.25|0\.02|0\.4|1440)(?![\w.])/;
  for (const rel of [
    "../web/src/lib/neeEngine.js", "../web/src/views/neeTool.js",
    "../ios/Packages/NEECore/Sources/NEECore/NEEEngine.swift", "../ios/Packages/NEECore/Sources/NEECore/NEELogic.swift",
    "../ios/Sources/Views/NEEToolView.swift",
  ]) {
    const u = new URL(rel, import.meta.url);
    if (!existsSync(u)) { ok(`nee: ${rel} exists`, false); continue; }
    const src = readFileSync(u, "utf8");
    const leaked = strings.filter((s) => src.includes(s));
    ok(`nee: no JSON text in ${rel}`, leaked.length === 0, leaked.slice(0, 3).join(" | "));
    const m = numbers.exec(src);
    ok(`nee: no factor/threshold number in ${rel}`, !m, m?.[0]);
  }
}

// ------------------------------- LA max dose calculator (kit vignettes)
// Same comparison rules as Resources/LAMaxDose/run-vignettes.js: absolute
// tolerance from the file; warning/info/error/risk codes compared as sets;
// max, limited_by, remaining and max-table codes checked for listed keys.
{
  const KIT = new URL("../Resources/LAMaxDose/", import.meta.url);
  const logicBytes = readFileSync(new URL("la-maxdose-logic.json", KIT));
  const logic = JSON.parse(logicBytes.toString("utf8"));
  const suite = JSON.parse(readFileSync(new URL("la-maxdose-vignettes.json", KIT), "utf8"));
  eq("la-max: vignettes are for this logic version", suite.logic_version, logic.logic_version);
  const tol = suite.tolerance;
  const sameCodes = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  const close = (a, b) => (a == null || b == null ? (a ?? null) === (b ?? null) : Math.abs(a - b) <= tol);
  const key = (x) => `${x.agent}/${x.variant}`;
  for (const v of suite.vignettes) {
    const r = computeLAMax(logic, v.input);
    const e = v.expect;
    const fails = [];
    if (r.status !== e.status) fails.push("status");
    if (e.status === "ok" && r.status === "ok") {
      if (!sameCodes(r.warnings.map((w) => w.code), e.warnings)) fails.push("warnings");
      if (!sameCodes(r.info.map((i) => i.code), e.info)) fails.push("info");
      if (!sameCodes(r.risk_notes.map((i) => i.code), e.risk_notes || [])) fails.push("risk_notes");
      if (!close(r.dosing_weight_kg, e.dosing_weight_kg)) fails.push("dosing_weight_kg");
      if ("total_fraction" in e && !close(r.total_fraction, e.total_fraction)) fails.push("total_fraction");
      if (e.basis_used && r.basis_used !== e.basis_used) fails.push("basis_used");
      if ("exparel_mg" in e && !close(r.exparel_mg, e.exparel_mg)) fails.push("exparel_mg");
      const mt = Object.fromEntries(r.max_table.map((t) => [key(t), t]));
      for (const [k, val] of Object.entries(e.max || {})) if (!mt[k] || !close(mt[k].max_mg, val)) fails.push(`max ${k}`);
      for (const [k, val] of Object.entries(e.limited_by || {})) if (mt[k]?.limited_by !== val) fails.push(`limited_by ${k}`);
      for (const [k, val] of Object.entries(e.max_table_warning_codes || {})) if (!mt[k] || !sameCodes(mt[k].warning_codes, val)) fails.push(`max_table_warning_codes ${k}`);
      const rem = Object.fromEntries(r.remaining.map((t) => [key(t), t.mg]));
      for (const [k, val] of Object.entries(e.remaining || {})) if (!close(rem[k], val)) fails.push(`remaining ${k}`);
      if ("remaining_count" in e && r.remaining.length !== e.remaining_count) fails.push("remaining_count");
    } else if (e.status === "error" && !sameCodes(r.errors.map((x) => x.code), e.errors)) fails.push("errors");
    ok(`la-max ${v.id} ${v.title}`, fails.length === 0, fails.join(", "));
  }
  for (const rel of ["../web/content/tools/la-maxdose-logic.json", "dist/content/tools/la-maxdose-logic.json"]) {
    const u = new URL(rel, import.meta.url);
    if (existsSync(u)) ok(`la-max: ${rel} is byte-identical to the kit`, readFileSync(u).equals(logicBytes));
  }
  // Kit acceptance grep: no dose, ceiling, threshold or message text in engine/screen code.
  const strings = [];
  (function walk(o) {
    if (typeof o === "string") { if (/\s/.test(o.trim()) && o.length >= 8) strings.push(o); }
    else if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === "object") Object.values(o).forEach(walk);
  })(logic);
  const numbers = /(?<![\w.])(4\.5|300|500|175|225|250|400|800|1000|266|13\.3|0\.7|0\.8)(?![\w.])/;
  for (const rel of [
    "../web/src/lib/laMaxEngine.js", "../web/src/views/laMaxTool.js",
    "../ios/Packages/LAMaxCore/Sources/LAMaxCore/LAMaxEngine.swift", "../ios/Packages/LAMaxCore/Sources/LAMaxCore/LAMaxLogic.swift",
    "../ios/Sources/Views/LAMaxToolView.swift",
  ]) {
    const u = new URL(rel, import.meta.url);
    if (!existsSync(u)) { ok(`la-max: ${rel} exists`, false); continue; }
    const src = readFileSync(u, "utf8");
    const leaked = strings.filter((s) => src.includes(s));
    ok(`la-max: no JSON text in ${rel}`, leaked.length === 0, leaked.slice(0, 3).join(" | "));
    const m = numbers.exec(src);
    ok(`la-max: no dose/ceiling/threshold number in ${rel}`, !m, m?.[0]);
  }
}

// --------------------------------------------- UTICalc link card (kit text)
// The card is text copied from Resources/Peds/UTICalc/uticalc-card.json; it
// must match word for word, and no UTICalc logic may exist in the codebase.
{
  const kit = JSON.parse(readFileSync(new URL("../Resources/Peds/UTICalc/uticalc-card.json", import.meta.url), "utf8"));
  const card = mods.find((m) => m.json.id === kit.id)?.json;
  ok("uticalc: card module exists", !!card);
  if (card) {
    eq("uticalc: title", card.title, kit.header.title);
    eq("uticalc: subtitle", card.subtitle, kit.header.subtitle);
    eq("uticalc: badge", card.badge, kit.header.badge);
    eq("uticalc: why this matters", card.whyThisMatters, kit.why_this_matters);
    eq("uticalc: takeaway", card.clinicalTakeaway, kit.clinical_takeaway);
    eq("uticalc: attribution", card.attribution, kit.attribution);
    eq("uticalc: link", JSON.stringify(card.link), JSON.stringify({ label: kit.link.label, url: kit.link.url, offlineText: kit.link.offline_text }));
    eq("uticalc: sources", JSON.stringify(card.sources), JSON.stringify(kit.citations));
    eq("uticalc: keywords", JSON.stringify(card.keywords), JSON.stringify(kit.search_keywords));
    const sections = kit.sections.flatMap((s) => [{ type: "heading", level: 2, text: s.heading }, { type: "list", items: s.bullets }]);
    eq("uticalc: sections in order", JSON.stringify(card.body), JSON.stringify(sections));
    const index = JSON.parse(readFileSync(new URL("../content/search-index.json", import.meta.url), "utf8"));
    const find = makeSearch(index.entries);
    for (const q of ["UTI", "UTICalc", "febrile infant"]) {
      ok(`uticalc: search "${q}" finds the card`, find(q).some((e) => e.id === kit.id));
    }
  }
  // No UTICalc model, inputs or scoring in the app code.
  const hits = [];
  (function scan(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) scan(p);
      else if (/\.(js|swift)$/.test(e.name) && /uticalc/i.test(readFileSync(p, "utf8"))) hits.push(p);
    }
  })(fileURLToPath(new URL("../web/src", import.meta.url)));
  (function scan(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) scan(p);
      else if (/\.swift$/.test(e.name) && /uticalc/i.test(readFileSync(p, "utf8"))) hits.push(p);
    }
  })(fileURLToPath(new URL("../ios/Sources", import.meta.url)));
  ok("uticalc: no UTICalc code in web/src or ios/Sources", hits.length === 0, hits.join(", "));
}

// ------------------------------------ ACS field-triage link card (kit text)
{
  const kit = JSON.parse(readFileSync(new URL("../Resources/TraumaActivation/acs-field-triage-link-card.json", import.meta.url), "utf8"));
  const card = mods.find((m) => m.json.id === kit.id)?.json;
  ok("acs: card module exists", !!card);
  if (card) {
    for (const [field, want] of [["title", kit.header.title], ["subtitle", kit.header.subtitle], ["badge", kit.header.badge],
      ["whyThisMatters", kit.why_this_matters], ["clinicalTakeaway", kit.clinical_takeaway], ["attribution", kit.attribution]]) {
      eq(`acs: ${field}`, card[field], want);
    }
    eq("acs: link", JSON.stringify(card.link), JSON.stringify({ label: kit.link.label, url: kit.link.url, offlineText: kit.link.offline_text }));
    eq("acs: sources", JSON.stringify(card.sources), JSON.stringify(kit.citations));
    eq("acs: keywords", JSON.stringify(card.keywords), JSON.stringify(kit.search_keywords));
    eq("acs: no body (the criteria are not reproduced)", card.body.length, 0);
  }
}

// ---------------------------------------------------------------- report
console.log(failures.join("\n"));
console.log(`\ntest: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
