// Runs la-maxdose-vignettes.json against la-maxdose-engine-reference.js.
// Usage: node run-vignettes.js   (from this folder)
"use strict";
const fs = require("fs");
const path = require("path");
const { computeLAMax } = require("./la-maxdose-engine-reference.js");

const logic = JSON.parse(fs.readFileSync(path.join(__dirname, "la-maxdose-logic.json"), "utf8"));
const suite = JSON.parse(fs.readFileSync(path.join(__dirname, "la-maxdose-vignettes.json"), "utf8"));
if (suite.logic_version !== logic.logic_version) {
  console.error(`Version mismatch: vignettes ${suite.logic_version} vs logic ${logic.logic_version}`);
  process.exit(1);
}
const tol = suite.tolerance;
const sameCodes = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
const close = (a, b) => (a === null || b === null || a === undefined || b === undefined ? a === b || (a ?? null) === (b ?? null) : Math.abs(a - b) <= tol);
const key = (x) => `${x.agent}/${x.variant}`;

let pass = 0;
for (const v of suite.vignettes) {
  const r = computeLAMax(logic, v.input);
  const e = v.expect;
  const f = [];
  if (r.status !== e.status) f.push(`status ${r.status} != ${e.status}`);
  if (e.status === "ok" && r.status === "ok") {
    if (!sameCodes(r.warnings.map((w) => w.code), e.warnings)) f.push(`warnings ${JSON.stringify(r.warnings.map((w) => w.code))}`);
    if (!sameCodes(r.info.map((i) => i.code), e.info)) f.push(`info ${JSON.stringify(r.info.map((i) => i.code))}`);
    if (!sameCodes(r.risk_notes.map((i) => i.code), e.risk_notes || [])) f.push(`risk_notes ${JSON.stringify(r.risk_notes.map((i) => i.code))}`);
    if (!close(r.dosing_weight_kg, e.dosing_weight_kg)) f.push(`dosing_weight_kg ${r.dosing_weight_kg} != ${e.dosing_weight_kg}`);
    if ("total_fraction" in e && !close(r.total_fraction, e.total_fraction)) f.push(`total_fraction ${r.total_fraction} != ${e.total_fraction}`);
    if (e.basis_used && r.basis_used !== e.basis_used) f.push(`basis_used ${r.basis_used} != ${e.basis_used}`);
    if ("exparel_mg" in e && !close(r.exparel_mg, e.exparel_mg)) f.push(`exparel_mg ${r.exparel_mg} != ${e.exparel_mg}`);
    const mt = Object.fromEntries(r.max_table.map((t) => [key(t), t]));
    for (const [k, val] of Object.entries(e.max || {})) if (!mt[k] || !close(mt[k].max_mg, val)) f.push(`max ${k} ${mt[k] && mt[k].max_mg} != ${val}`);
    for (const [k, val] of Object.entries(e.limited_by || {})) if (!mt[k] || mt[k].limited_by !== val) f.push(`limited_by ${k} ${mt[k] && mt[k].limited_by} != ${val}`);
    for (const [k, val] of Object.entries(e.max_table_warning_codes || {})) if (!mt[k] || !sameCodes(mt[k].warning_codes, val)) f.push(`max_table_warning_codes ${k}`);
    const rem = Object.fromEntries(r.remaining.map((t) => [key(t), t.mg]));
    for (const [k, val] of Object.entries(e.remaining || {})) if (!close(rem[k], val)) f.push(`remaining ${k} ${rem[k]} != ${val}`);
    if ("remaining_count" in e && r.remaining.length !== e.remaining_count) f.push(`remaining_count ${r.remaining.length} != ${e.remaining_count}`);
  } else if (e.status === "error") {
    if (!sameCodes(r.errors.map((x) => x.code), e.errors)) f.push(`errors ${JSON.stringify(r.errors.map((x) => x.code))}`);
  }
  if (f.length) console.log(`FAIL ${v.id} ${v.title}\n   ${f.join("\n   ")}`);
  else { pass++; console.log(`pass ${v.id} ${v.title}`); }
}
console.log(`\n${pass}/${suite.vignettes.length} vignettes passed`);
process.exit(pass === suite.vignettes.length ? 0 : 1);
