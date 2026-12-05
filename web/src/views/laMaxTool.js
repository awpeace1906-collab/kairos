// Local anesthetic max dose calculator (engine: "builtin", tool: "la-max-dosing").
// Every agent, dose, ceiling, label, message, note and citation comes from the
// kit's la-maxdose-logic.json (served as content/tools/…); this file only lays
// it out in Kairos's skin, following Resources/LAMaxDose/CODE-INSTRUCTIONS.md.
// Values live in this closure only and update live; nothing is saved.
// Mirrors ios/Sources/Views/LAMaxToolView.swift.
import { el, tintStyle } from "../components.js";
import { computeLAMax } from "../lib/laMaxEngine.js";

const LOGIC_URL = "./content/tools/la-maxdose-logic.json";

export function renderLAMaxTool(mod, store) {
  const section = el("section", { class: "content calculator la-tool", style: tintStyle(mod) }, el("h1", {}, mod.title));
  const body = el("div", { class: "la-body" });
  section.append(body);
  fetch(LOGIC_URL)
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then((logic) => mountTool(logic, body, store))
    .catch(() => body.replaceChildren(el("p", { class: "band sev-moderate" }, "This tool could not load. Reconnect once to cache it for offline use.")));
  return section;
}

function mountTool(logic, body, store) {
  const ui = logic.ui;
  const dec = logic.output.display_decimals;
  const fmt = (v, d) => (v == null ? "" : Number(v).toFixed(d));
  const fill = (t, vars) => t.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
  const agent = (id) => logic.agents.find((a) => a.id === id);
  const variant = (aid, vid) => agent(aid).variants.find((v) => v.id === vid);
  const label = (aid, vid) => `${agent(aid).label} (${variant(aid, vid).label})`;
  const firstAgent = logic.agents[0];
  const newRow = () => ({ agent: firstAgent.id, variant: firstAgent.variants[0].id, amount: "", unit: logic.units.amount_units[0], conc: "" });
  const fresh = () => ({ weight: "", age: "", height: "", sex: "", basis: logic.weight_basis.default, risks: [], rows: [] });
  let st = fresh();

  const num = (s) => {
    const t = String(s ?? "").trim().replace(",", ".");
    if (t === "") return undefined;
    const n = Number(t);
    return Number.isFinite(n) ? n : NaN;
  };
  const input = () => ({
    weightKg: num(st.weight),
    ageYears: num(st.age),
    heightCm: num(st.height),
    sex: st.sex || undefined,
    weightBasis: st.basis,
    riskFactors: st.risks,
    rows: st.rows.filter((r) => num(r.amount) !== undefined).map((r) => ({
      agent: r.agent, variant: r.variant, amount: num(r.amount), unit: r.unit,
      concentrationPercent: agent(r.agent).fixed_mg_per_ml !== undefined ? undefined : num(r.conc),
    })),
  });
  const basisOpt = () => logic.weight_basis.options.find((o) => o.id === st.basis);
  const mlList = (mlAt) => mlAt.map((m) => (m.percent == null
    ? fill(ui.ml_fixed, { ml: fmt(m.ml, dec.ml) })
    : fill(ui.ml_at, { ml: fmt(m.ml, dec.ml), percent: m.percent }))).join(" · ");

  const inputsBox = el("div", { class: "la-inputs" });
  const tableBox = el("div", { class: "la-table", "aria-live": "polite" });
  const rowsBox = el("div", { class: "la-rows" });
  const resultBox = el("div", { class: "la-result", "aria-live": "polite" });
  const riskBox = el("div", { class: "la-risks" });
  const footer = el("div", { class: "la-footer" });

  function seg(groupLabel, options, value, onPick) {
    return el("div", { class: "axis-seg", role: "group", "aria-label": groupLabel },
      options.map((o) => el("button", {
        type: "button", class: "axis-seg-btn" + (o.id === value ? " selected" : ""), "aria-pressed": String(o.id === value),
        onClick: () => onPick(o.id),
      }, o.label)));
  }
  const field = (id, text, value, onInput, extra) => el("div", { class: "la-field" },
    el("label", { class: "field-label", for: id }, text, extra ? [" ", el("span", { class: "muted la-marker" }, extra)] : null),
    el("input", { id, type: "text", inputmode: "decimal", autocomplete: "off", value, onInput }));

  // ---------------------------------------------------------------- patient
  function renderInputs() {
    const needs = basisOpt().needs_height_sex;
    inputsBox.replaceChildren(
      field("la-weight", ui.weight_label, st.weight, (e) => { st.weight = e.target.value; compute(); }),
      field("la-age", ui.age_label, st.age, (e) => { st.age = e.target.value; compute(); }, ui.age_optional_marker),
      el("div", { class: "la-field" }, el("span", { class: "field-label" }, ui.weight_basis_label),
        seg(ui.weight_basis_label, logic.weight_basis.options, st.basis, (id) => { st.basis = id; renderInputs(); compute(); })),
      needs ? field("la-height", ui.height_label, st.height, (e) => { st.height = e.target.value; compute(); }) : null,
      needs ? el("div", { class: "la-field" }, el("span", { class: "field-label" }, ui.sex_label),
        seg(ui.sex_label, ui.sex_options, st.sex, (id) => { st.sex = id; renderInputs(); compute(); })) : null);
  }

  // ---------------------------------------------------------------- rows
  function renderRows() {
    rowsBox.replaceChildren(
      el("h3", { class: "la-heading" }, ui.rows_heading),
      ...st.rows.map((r, i) => {
        const a = agent(r.agent);
        const pick = el("select", { "aria-label": ui.agent_label, onChange: (e) => {
          const [aid, vid] = e.target.value.split("/");
          Object.assign(r, { agent: aid, variant: vid, conc: "" });
          renderRows(); compute();
        } }, logic.agents.flatMap((x) => x.variants.map((v) => el("option", { value: `${x.id}/${v.id}`, selected: x.id === r.agent && v.id === r.variant }, label(x.id, v.id)))));
        const amount = el("input", { type: "text", inputmode: "decimal", autocomplete: "off", "aria-label": ui.amount_label, placeholder: ui.amount_label, value: r.amount,
          onInput: (e) => { r.amount = e.target.value; compute(); } });
        const unit = seg(ui.amount_label, logic.units.amount_units.map((u) => ({ id: u, label: u })), r.unit, (u) => { r.unit = u; renderRows(); compute(); });
        const conc = r.unit === logic.units.amount_units[1] && a.fixed_mg_per_ml === undefined
          ? el("select", { "aria-label": ui.concentration_label, onChange: (e) => { r.conc = e.target.value; compute(); } },
              el("option", { value: "", selected: r.conc === "" }, ui.concentration_label),
              a.concentrations_percent.map((p) => el("option", { value: String(p), selected: String(p) === r.conc }, `${p}%`)))
          : null;
        return el("div", { class: "la-row" }, pick, el("div", { class: "la-row-controls" }, amount, unit, conc,
          el("button", { type: "button", class: "la-remove", onClick: () => { st.rows.splice(i, 1); renderRows(); compute(); } }, ui.remove_row)));
      }),
      el("button", { type: "button", class: "la-add", onClick: () => { st.rows.push(newRow()); renderRows(); compute(); } }, ui.add_row));
  }

  // ---------------------------------------------------------------- risks
  function renderRisks() {
    riskBox.replaceChildren(el("h3", { class: "la-heading" }, ui.risk_heading),
      ...logic.risk_factors.map((rf) => el("label", { class: "la-risk" },
        el("input", { type: "checkbox", checked: st.risks.includes(rf.id), onChange: (e) => {
          st.risks = e.target.checked ? [...st.risks, rf.id] : st.risks.filter((x) => x !== rf.id);
          compute();
        } }), " ", rf.label)));
  }

  // ---------------------------------------------------------------- result
  function compute() {
    const r = computeLAMax(logic, input());
    const errs = [], table = [], res = [];
    if (r.status === "error") {
      for (const e of r.errors) errs.push(el("p", { class: "band sev-high la-error", role: "alert" }, e.text));
    } else {
      table.push(el("p", { class: "muted la-dosing" }, fill(ui.dosing_weight_line, {
        dosing_weight: fmt(r.dosing_weight_kg, dec.weight_kg),
        basis: logic.weight_basis.options.find((o) => o.id === r.basis_used).label,
      })), el("h3", { class: "la-heading" }, ui.max_table_heading));
      const limited = { weight: ui.max_table_limited_by_weight, ceiling: ui.max_table_limited_by_ceiling, flat: ui.max_table_limited_by_flat };
      table.push(el("ul", { class: "la-max-list" }, r.max_table.map((t) => el("li", { class: "la-max" + (t.max_mg == null ? " la-max-none" : "") },
        el("div", { class: "la-max-head" },
          el("span", { class: "la-agent" }, label(t.agent, t.variant)),
          t.max_mg == null ? el("span", { class: "la-max-mg" }, ui.max_table_not_established)
            : el("strong", { class: "la-max-mg" }, fill(ui.mg_value, { mg: fmt(t.max_mg, dec.mg) }))),
        t.max_mg == null ? null : el("p", { class: "muted la-max-sub" }, `${limited[t.limited_by]} · ${mlList(t.ml_at)}`),
        ...t.warning_codes.map((c) => el("p", { class: "la-max-warn" }, logic.messages[`warning_${c}`]))))));

      if (r.total_fraction != null) {
        res.push(el("div", { class: "la-number" },
          el("span", { class: "la-label" }, ui.result_label),
          el("strong", { class: "la-value" }, fill(ui.result_value, { percent: fmt(r.total_fraction * 100, dec.percent) }))));
      }
      for (const w of r.warnings) res.push(el("p", { class: "band " + (w.code === "over_max" ? "sev-high" : "sev-moderate") }, w.text));
      for (const i of r.info) res.push(el("p", { class: "band sev-info" }, i.text));
      if (r.total_fraction != null && r.remaining.length) {
        res.push(el("h3", { class: "la-heading" }, ui.remaining_heading),
          el("ul", { class: "la-remaining" }, r.remaining.map((m) => el("li", {}, fill(ui.remaining_line, {
            agent: agent(m.agent).label, variant: variant(m.agent, m.variant).label, mg: fmt(m.mg, dec.mg), ml_list: mlList(m.ml_at),
          })))));
      }
      if (r.breakdown.length) {
        res.push(el("h3", { class: "la-heading" }, ui.breakdown_heading),
          el("ul", { class: "la-breakdown" }, r.breakdown.map((b) => el("li", {},
            el("strong", {}, label(b.agent, b.variant)), " ",
            fill(ui.mg_value, { mg: fmt(b.mg, dec.mg) }),
            b.fraction == null ? "" : ` · ${fill(ui.percent_of_max, { percent: fmt(b.fraction * 100, dec.percent) })}`))));
      }
      for (const n of r.risk_notes) res.push(el("p", { class: "band sev-info" }, n.text));
    }
    tableBox.replaceChildren(...errs, ...table);
    resultBox.replaceChildren(...res);
    resultBox.hidden = res.length === 0;

    // Footer: static notes, then sources per ui.sources_rule.
    const ids = [];
    const add = (c) => { if (c && !ids.includes(c)) ids.push(c); };
    logic.agents.forEach((a) => add(a.citation));
    if (r.status === "ok") {
      add(logic.weight_basis.options.find((o) => o.id === r.basis_used).citation);
      if (r.max_table.some((t) => t.infant_reduced)) add(logic.infant_reduction.citation);
      st.risks.forEach((id) => add(logic.risk_factors.find((x) => x.id === id)?.citation));
    }
    logic.static_notes.forEach((n) => add(n.citation));
    footer.replaceChildren(
      ...logic.static_notes.map((n) => {
        const linked = n.cross_link ? store?.searchEntries?.find((e) => e.id === n.cross_link) : null;
        return el("p", { class: "muted la-static" }, n.text, linked ? [" ", el("a", { href: `#${linked.route}` }, linked.title)] : null);
      }),
      el("section", { class: "sources-block" }, el("h2", {}, ui.sources_heading),
        el("ol", {}, ids.map((k) => el("li", {}, logic.citations[k])))));
  }

  const clear = el("button", { type: "button", class: "clear-all", onClick: () => { st = fresh(); renderInputs(); renderRows(); renderRisks(); compute(); } }, ui.clear_all);
  renderInputs();
  renderRows();
  renderRisks();
  compute();
  body.replaceChildren(inputsBox, tableBox, rowsBox, resultBox, riskBox, clear, footer);
}
