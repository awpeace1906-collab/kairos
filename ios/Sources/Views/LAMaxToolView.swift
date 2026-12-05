import SwiftUI
import LAMaxCore

/// Local anesthetic max dose calculator (engine: builtin, tool: la-max-dosing).
/// Every agent, dose, ceiling, label, message, note and citation comes from the
/// bundled kit file la-maxdose-logic.json at runtime; this view lays it out in
/// Kairos's skin following Resources/LAMaxDose/CODE-INSTRUCTIONS.md. Values
/// live in @State only (no SessionStore) and the result updates live. Mirrors
/// web/src/views/laMaxTool.js.
struct LAMaxToolView: View {
    @EnvironmentObject private var content: ContentStore
    @State private var logic: LAMaxLogic?
    @State private var loadFailed = false
    @State private var weight = ""
    @State private var age = ""
    @State private var height = ""
    @State private var sex = ""
    @State private var basis = ""
    @State private var risks: [String] = []
    @State private var rows: [RowState] = []
    @FocusState private var focus: String?

    struct RowState: Identifiable, Equatable {
        let id = UUID()
        var pick: String          // "agent/variant"
        var amount = ""
        var unit: String
        var conc = ""             // "" = not chosen
        var agent: String { String(pick.split(separator: "/").first ?? "") }
        var variant: String { String(pick.split(separator: "/").dropFirst().first ?? "") }
    }

    var body: some View {
        Group {
            if let logic {
                tool(logic)
            } else if loadFailed {
                Text("This tool could not load. Reinstall or update Kairos.")
                    .font(Theme.callout).modifier(BandStyle(severity: "moderate"))
            } else {
                ProgressView()
            }
        }
        .onAppear(perform: load)
    }

    private func load() {
        guard logic == nil else { return }
        guard let url = Bundle.main.url(forResource: "la-maxdose-logic", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let parsed = try? LAMaxLogic.load(from: data) else { loadFailed = true; return }
        logic = parsed
        reset(parsed)
    }

    private func reset(_ logic: LAMaxLogic) {
        weight = ""; age = ""; height = ""; sex = ""
        basis = logic.weightBasis.defaultId
        risks = []; rows = []
    }

    private func newRow(_ logic: LAMaxLogic) -> RowState {
        let a = logic.agents.first
        return RowState(pick: "\(a?.id ?? "")/\(a?.variants.first?.id ?? "")", unit: logic.units.amountUnits.first ?? "")
    }

    // MARK: - Input mapping

    /// Blank → nil (not entered); unparseable → .nan (engine reports it).
    private func parse(_ s: String?) -> Double? {
        let t = (s ?? "").trimmingCharacters(in: .whitespaces).replacingOccurrences(of: ",", with: ".")
        if t.isEmpty { return nil }
        return Double(t) ?? .nan
    }

    private func input(_ logic: LAMaxLogic) -> LAInput {
        LAInput(weightKg: parse(weight), ageYears: parse(age), heightCm: parse(height), sex: sex.isEmpty ? nil : sex,
                weightBasis: basis, riskFactors: risks,
                rows: rows.compactMap { r in
                    guard let amount = parse(r.amount) else { return nil }
                    let fixed = logic.agent(r.agent)?.fixedMgPerMl != nil
                    return LARow(agent: r.agent, variant: r.variant, amount: amount, unit: r.unit,
                                 concentrationPercent: fixed ? nil : parse(r.conc))
                })
    }

    private func fmt(_ v: Double?, _ d: Int) -> String { v.map { String(format: "%.\(d)f", $0) } ?? "" }
    private func pct(_ p: Double) -> String { String(format: "%g", p) }
    private func fill(_ t: String, _ vars: [String: String]) -> String {
        vars.reduce(t) { $0.replacingOccurrences(of: "{\($1.key)}", with: $1.value) }
    }
    private func label(_ logic: LAMaxLogic, _ agent: String, _ variant: String) -> String {
        let a = logic.agent(agent)
        return "\(a?.label ?? agent) (\(a?.variant(variant)?.label ?? variant))"
    }
    private func mlList(_ logic: LAMaxLogic, _ ml: [LAVolume]) -> String {
        let dec = logic.output.displayDecimals
        return ml.map { m in
            m.percent.map { fill(logic.ui.mlAt, ["ml": fmt(m.ml, dec.ml), "percent": pct($0)]) }
                ?? fill(logic.ui.mlFixed, ["ml": fmt(m.ml, dec.ml)])
        }.joined(separator: " · ")
    }

    // MARK: - Layout

    @ViewBuilder private func tool(_ logic: LAMaxLogic) -> some View {
        let r = computeLAMax(logic: logic, input: input(logic))
        VStack(alignment: .leading, spacing: 16) {
            patient(logic)
            if r.status == "error" {
                ForEach(Array(r.errors.enumerated()), id: \.offset) { _, e in
                    Text(e.text).font(Theme.callout).modifier(BandStyle(severity: "high"))
                }
            } else {
                maxTable(logic, r)
            }
            rowsSection(logic)
            if r.status == "ok" { result(logic, r) }
            riskSection(logic)
            Button(logic.ui.clearAll) { reset(logic); focus = nil }
                .buttonStyle(.bordered).tint(.secondary)
                .accessibilityIdentifier("la-clear")
            footer(logic, r)
        }
        .toolbar {
            ToolbarItemGroup(placement: .keyboard) {
                Spacer()
                Button { focus = nil } label: { Image(systemName: "checkmark.circle.fill").foregroundStyle(Theme.accent) }
                    .accessibilityLabel("Done")
            }
        }
    }

    private func field(_ key: String, text: Binding<String>, label: String, width: CGFloat = 160) -> some View {
        TextField("", text: text)
            .keyboardType(.decimalPad)
            .focused($focus, equals: key)
            .font(Theme.mono(16))
            .padding(.horizontal, 10).padding(.vertical, 8)
            .frame(maxWidth: width)
            .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 8))
            .accessibilityLabel(label)
            .accessibilityIdentifier("la-field-\(key)")
    }

    private func caption(_ s: String) -> some View { Text(s).font(Theme.caption).foregroundStyle(.secondary) }

    @ViewBuilder private func patient(_ logic: LAMaxLogic) -> some View {
        let ui = logic.ui
        let needs = logic.basisOption(basis)?.needsHeightSex ?? false
        VStack(alignment: .leading, spacing: 10) {
            VStack(alignment: .leading, spacing: 4) {
                caption(ui.weightLabel)
                field("weight", text: $weight, label: ui.weightLabel)
            }
            VStack(alignment: .leading, spacing: 4) {
                HStack(spacing: 6) {
                    caption(ui.ageLabel)
                    Text(ui.ageOptionalMarker).font(Theme.mono(11)).foregroundStyle(.secondary)
                }
                field("age", text: $age, label: ui.ageLabel)
            }
            VStack(alignment: .leading, spacing: 4) {
                caption(ui.weightBasisLabel)
                Picker(ui.weightBasisLabel, selection: $basis) {
                    ForEach(logic.weightBasis.options) { Text($0.label).tag($0.id) }
                }
                .pickerStyle(.menu).tint(Theme.accent)
                .accessibilityIdentifier("la-basis")
            }
            if needs {
                VStack(alignment: .leading, spacing: 4) {
                    caption(ui.heightLabel)
                    field("height", text: $height, label: ui.heightLabel)
                }
                VStack(alignment: .leading, spacing: 4) {
                    caption(ui.sexLabel)
                    Picker(ui.sexLabel, selection: $sex) {
                        ForEach(ui.sexOptions) { Text($0.label).tag($0.id) }
                    }
                    .pickerStyle(.segmented)
                    .accessibilityIdentifier("la-sex")
                }
            }
        }
    }

    @ViewBuilder private func maxTable(_ logic: LAMaxLogic, _ r: LAMaxResult) -> some View {
        let ui = logic.ui
        let dec = logic.output.displayDecimals
        VStack(alignment: .leading, spacing: 8) {
            Text(fill(ui.dosingWeightLine, ["dosing_weight": fmt(r.dosingWeightKg, dec.weightKg),
                                            "basis": logic.basisOption(r.basisUsed)?.label ?? ""]))
                .font(Theme.footnote).foregroundStyle(.secondary)
            Text(ui.maxTableHeading).font(Theme.headline)
            ForEach(Array(r.maxTable.enumerated()), id: \.offset) { _, t in
                VStack(alignment: .leading, spacing: 2) {
                    HStack(alignment: .firstTextBaseline) {
                        Text(label(logic, t.agent, t.variant)).font(Theme.footnote)
                        Spacer()
                        if let m = t.maxMg {
                            Text(fill(ui.mgValue, ["mg": fmt(m, dec.mg)])).font(Theme.mono(15)).bold().monospacedDigit()
                        } else {
                            Text(ui.maxTableNotEstablished).font(Theme.caption).foregroundStyle(.secondary)
                        }
                    }
                    if t.maxMg != nil {
                        Text("\(limitedText(ui, t.limitedBy)) · \(mlList(logic, t.mlAt))")
                            .font(Theme.caption).foregroundStyle(.secondary)
                    }
                    ForEach(t.warningCodes, id: \.self) { c in
                        Text(logic.message("warning_\(c)")).font(Theme.caption).foregroundStyle(Theme.severityColor("moderate"))
                    }
                }
                .padding(.vertical, 4)
                .opacity(t.maxMg == nil ? 0.6 : 1)
                Divider()
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier("la-max-table")
    }

    private func limitedText(_ ui: LAMaxLogic.UI, _ by: String) -> String {
        switch by {
        case "weight": return ui.maxTableLimitedByWeight
        case "ceiling": return ui.maxTableLimitedByCeiling
        case "flat": return ui.maxTableLimitedByFlat
        default: return ui.maxTableNotEstablished
        }
    }

    @ViewBuilder private func rowsSection(_ logic: LAMaxLogic) -> some View {
        let ui = logic.ui
        let units = logic.units.amountUnits
        VStack(alignment: .leading, spacing: 10) {
            Text(ui.rowsHeading).font(Theme.headline)
            ForEach($rows) { $row in
                let a = logic.agent(row.agent)
                VStack(alignment: .leading, spacing: 8) {
                    Picker(ui.agentLabel, selection: Binding(get: { row.pick }, set: { row.pick = $0; row.conc = "" })) {
                        ForEach(logic.agents) { x in
                            ForEach(x.variants) { v in Text(label(logic, x.id, v.id)).tag("\(x.id)/\(v.id)") }
                        }
                    }
                    .pickerStyle(.menu).tint(Theme.accent)
                    HStack(spacing: 8) {
                        field("amount-\(row.id.uuidString)", text: $row.amount, label: ui.amountLabel, width: 110)
                        Picker(ui.amountLabel, selection: $row.unit) {
                            ForEach(units, id: \.self) { Text($0).tag($0) }
                        }
                        .pickerStyle(.segmented).frame(maxWidth: 120)
                    }
                    if units.count > 1, row.unit == units[1], let a, a.fixedMgPerMl == nil {
                        Picker(ui.concentrationLabel, selection: $row.conc) {
                            Text(ui.concentrationLabel).tag("")
                            ForEach(a.concentrationsPercent, id: \.self) { p in Text("\(pct(p))%").tag(pct(p)) }
                        }
                        .pickerStyle(.menu).tint(Theme.accent)
                    }
                    Button(ui.removeRow, role: .destructive) { rows.removeAll { $0.id == row.id } }
                        .font(Theme.caption)
                }
                .padding(10)
                .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 10))
            }
            Button { rows.append(newRow(logic)) } label: { Label(ui.addRow, systemImage: "plus.circle") }
                .tint(Theme.accent)
                .accessibilityIdentifier("la-add")
        }
    }

    @ViewBuilder private func result(_ logic: LAMaxLogic, _ r: LAMaxResult) -> some View {
        let ui = logic.ui
        let dec = logic.output.displayDecimals
        let hasContent = r.totalFraction != nil || !r.warnings.isEmpty || !r.info.isEmpty || !r.breakdown.isEmpty || !r.riskNotes.isEmpty
        if hasContent {
            VStack(alignment: .leading, spacing: 10) {
                if let f = r.totalFraction {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(ui.resultLabel).font(Theme.mono(11)).tracking(0.6).foregroundStyle(.secondary)
                        Text(fill(ui.resultValue, ["percent": fmt(f * 100, dec.percent)]))
                            .font(Theme.display(34, relativeTo: .largeTitle)).monospacedDigit()
                    }
                    .accessibilityElement(children: .combine)
                    .accessibilityIdentifier("la-result")
                }
                ForEach(Array(r.warnings.enumerated()), id: \.offset) { _, w in
                    Text(w.text).font(Theme.callout).modifier(BandStyle(severity: w.code == "over_max" ? "high" : "moderate"))
                }
                ForEach(Array(r.info.enumerated()), id: \.offset) { _, i in
                    Text(i.text).font(Theme.callout).modifier(BandStyle(severity: nil))
                }
                if r.totalFraction != nil, !r.remaining.isEmpty {
                    Text(ui.remainingHeading).font(Theme.headline)
                    ForEach(Array(r.remaining.enumerated()), id: \.offset) { _, m in
                        Text(fill(ui.remainingLine, [
                            "agent": logic.agent(m.agent)?.label ?? m.agent,
                            "variant": logic.agent(m.agent)?.variant(m.variant)?.label ?? m.variant,
                            "mg": fmt(m.mg, dec.mg), "ml_list": mlList(logic, m.mlAt),
                        ])).font(Theme.footnote).monospacedDigit()
                    }
                }
                if !r.breakdown.isEmpty {
                    Text(ui.breakdownHeading).font(Theme.headline)
                    ForEach(Array(r.breakdown.enumerated()), id: \.offset) { _, b in
                        let tail = b.fraction.map { " · " + fill(ui.percentOfMax, ["percent": fmt($0 * 100, dec.percent)]) } ?? ""
                        (Text(label(logic, b.agent, b.variant)).bold() + Text(" " + fill(ui.mgValue, ["mg": fmt(b.mg, dec.mg)]) + tail))
                            .font(Theme.footnote).monospacedDigit()
                            .foregroundStyle(b.countedInTotal ? Color.primary : Color.secondary)
                    }
                }
                ForEach(Array(r.riskNotes.enumerated()), id: \.offset) { _, n in
                    Text(n.text).font(Theme.callout).modifier(BandStyle(severity: nil))
                }
            }
            .padding(12)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 12))
            .overlay(alignment: .leading) { Rectangle().fill(Theme.accent).frame(width: 3) }
        }
    }

    @ViewBuilder private func riskSection(_ logic: LAMaxLogic) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(logic.ui.riskHeading).font(Theme.headline)
            ForEach(logic.riskFactors) { rf in
                Toggle(rf.label, isOn: Binding(
                    get: { risks.contains(rf.id) },
                    set: { on in if on { if !risks.contains(rf.id) { risks.append(rf.id) } } else { risks.removeAll { $0 == rf.id } } }))
                    .font(Theme.footnote)
                    .tint(Theme.accent)
            }
        }
    }

    // MARK: Footer: static notes, then sources per ui.sources_rule

    @ViewBuilder private func footer(_ logic: LAMaxLogic, _ r: LAMaxResult) -> some View {
        let ids = laSourceIds(logic: logic, result: r, riskFactors: risks)
        VStack(alignment: .leading, spacing: 8) {
            ForEach(logic.staticNotes) { n in
                VStack(alignment: .leading, spacing: 2) {
                    Text(n.text).font(Theme.footnote).foregroundStyle(.secondary)
                    if let id = n.crossLink, let e = content.searchIndex.entries.first(where: { $0.itemID == id }) {
                        NavigationLink(value: Route.content(e.route)) { Text(e.title).font(Theme.footnote) }
                            .tint(Theme.accent)
                    }
                }
            }
            Text(logic.ui.sourcesHeading.uppercased()).font(Theme.mono(11)).tracking(0.6).foregroundStyle(.secondary).padding(.top, 4)
            ForEach(Array(ids.enumerated()), id: \.offset) { i, k in
                Text("\(i + 1). \(logic.citations[k] ?? k)").font(Theme.caption)
            }
        }
    }
}
