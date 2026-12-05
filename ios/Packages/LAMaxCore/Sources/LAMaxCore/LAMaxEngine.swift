import Foundation

// Local anesthetic max dose engine — a port of
// Resources/LAMaxDose/la-maxdose-engine-reference.js. Pure: no UI, no storage.
// Input and output mirror the JS shape field for field. Nothing is rounded
// here (display only). JS twin: web/src/lib/laMaxEngine.js.

public struct LARow: Equatable {
    public var agent: String
    public var variant: String?
    /// Not finite (e.g. .nan) marks a value that is not a number.
    public var amount: Double
    public var unit: String
    /// nil = not entered; .nan = not a number.
    public var concentrationPercent: Double?
    public init(agent: String, variant: String? = nil, amount: Double, unit: String, concentrationPercent: Double? = nil) {
        self.agent = agent; self.variant = variant; self.amount = amount; self.unit = unit; self.concentrationPercent = concentrationPercent
    }
}

/// nil = not entered; .nan = entered but not a number.
public struct LAInput: Equatable {
    public var weightKg: Double?
    public var ageYears: Double?
    public var heightCm: Double?
    public var sex: String?
    public var weightBasis: String?
    public var riskFactors: [String]
    public var rows: [LARow]
    public init(weightKg: Double? = nil, ageYears: Double? = nil, heightCm: Double? = nil, sex: String? = nil,
                weightBasis: String? = nil, riskFactors: [String] = [], rows: [LARow] = []) {
        self.weightKg = weightKg; self.ageYears = ageYears; self.heightCm = heightCm; self.sex = sex
        self.weightBasis = weightBasis; self.riskFactors = riskFactors; self.rows = rows
    }
}

public struct LAMessage: Equatable {
    public let code: String
    public let agent: String?
    public let text: String
    init(_ code: String, _ text: String, agent: String? = nil) { self.code = code; self.text = text; self.agent = agent }
}

public struct LAVolume: Equatable {
    /// nil for a fixed-concentration product.
    public let percent: Double?
    public let ml: Double
}

public struct LAMaxRow: Equatable {
    public let agent: String
    public let variant: String
    /// nil = no maximum is established at this age.
    public let maxMg: Double?
    /// "weight" | "ceiling" | "flat" | "not_established"
    public let limitedBy: String
    public let infantReduced: Bool
    public let mlAt: [LAVolume]
    public let countedInTotal: Bool
    public let warningCodes: [String]
}

public struct LABreakdownRow: Equatable {
    public let agent: String
    public let variant: String
    public let mg: Double
    public let maxMg: Double?
    public let fraction: Double?
    public let countedInTotal: Bool
}

public struct LARemaining: Equatable {
    public let agent: String
    public let variant: String
    public let mg: Double
    public let mlAt: [LAVolume]
}

public struct LAMaxResult: Equatable {
    public let status: String          // "ok" | "error"
    public let errors: [LAMessage]
    public let warnings: [LAMessage]
    public let info: [LAMessage]
    public let riskNotes: [LAMessage]
    public let basisUsed: String?
    public let basisWeightKg: Double?
    public let dosingWeightKg: Double?
    public let maxTable: [LAMaxRow]
    public let breakdown: [LABreakdownRow]
    public let totalFraction: Double?
    public let remaining: [LARemaining]
    public let exparelMg: Double?
    public let exparelMaxMg: Double?

    static func error(_ errors: [LAMessage]) -> LAMaxResult {
        LAMaxResult(status: "error", errors: errors, warnings: [], info: [], riskNotes: [], basisUsed: nil, basisWeightKg: nil,
                    dosingWeightKg: nil, maxTable: [], breakdown: [], totalFraction: nil, remaining: [], exparelMg: nil, exparelMaxMg: nil)
    }
}

/// Number as JavaScript's String(n) would print it (2 -> "2", 2.5 -> "2.5").
func jsNumber(_ v: Double) -> String {
    if v.isFinite, v == v.rounded(), abs(v) < 1e15 { return String(Int64(v)) }
    return String(v)
}

func fill(_ template: String, _ vars: [String: String]) -> String {
    var out = template
    for (k, v) in vars { out = out.replacingOccurrences(of: "{\(k)}", with: v) }
    return out
}

private func isNum(_ x: Double?) -> Bool { x.map(\.isFinite) ?? false }

private func basisWeight(_ opt: LAMaxLogic.WeightBasis.Option, _ w: Double, _ heightCm: Double?, _ sex: String?) -> Double {
    if let d = opt.devine, opt.formula == "devine", let h = heightCm {
        let inches = h / d.cmPerInch
        return d.baseKgMale - (sex == "female" ? d.femaleMinusKg : 0) + d.kgPerInchOver60 * (inches - d.inchesReference)
    }
    if let j = opt.janmahasatian, opt.formula == "janmahasatian", let h = heightCm, let s = sex, let c = j.bySex[s] {
        let m = h / 100
        let bmi = w / (m * m)
        return (c.numerator * w) / (c.a + c.b * bmi)
    }
    return w
}

private func agentMax(_ logic: LAMaxLogic, _ agent: LAMaxLogic.Agent, _ v: LAMaxLogic.Variant, _ dosingW: Double, _ age: Double?)
    -> (maxMg: Double?, limitedBy: String, infantReduced: Bool) {
    if let flat = v.adultFlatMg {
        if let age, let cut = v.noMaxBelowAgeYears, age < cut { return (nil, "not_established", false) }
        if let age, let p = v.peds, age >= p.fromAgeYears, age < p.belowAgeYears {
            let byW = p.mgPerKg * dosingW
            return byW < p.ceilingMg ? (byW, "weight", false) : (p.ceilingMg, "ceiling", false)
        }
        return (flat, "flat", false)
    }
    let ir = logic.infantReduction
    let infant = age.map { agent.agentClass == ir.appliesToClass && $0 < ir.belowAgeYears } ?? false
    let factor = infant ? ir.factor.value : 1
    let byW = (v.mgPerKg ?? 0) * dosingW * factor
    let cap = (v.ceilingMg ?? .infinity) * factor
    return byW < cap ? (byW, "weight", infant) : (cap, "ceiling", infant)
}

private func mlAt(_ logic: LAMaxLogic, _ agent: LAMaxLogic.Agent, _ mg: Double?) -> [LAVolume] {
    guard let mg else { return [] }
    if let fixed = agent.fixedMgPerMl { return [LAVolume(percent: nil, ml: mg / fixed)] }
    let k = logic.units.mgPerMlPerPercent
    return agent.concentrationsPercent.map { LAVolume(percent: $0, ml: mg / ($0 * k)) }
}

public func computeLAMax(logic: LAMaxLogic, input: LAInput) -> LAMaxResult {
    let msg: (String) -> String = { logic.message($0) }
    var errors: [LAMessage] = [], warnings: [LAMessage] = [], info: [LAMessage] = [], riskNotes: [LAMessage] = []

    // --- patient inputs ---
    let w = input.weightKg
    if w == nil { errors.append(LAMessage("weight_required", msg("error_weight_required"))) }
    else if !isNum(w) || w! < logic.weight.minInclusive || w! > logic.weight.maxInclusive {
        errors.append(LAMessage("weight_out_of_range", msg("error_weight_out_of_range")))
    }

    let age = input.ageYears
    if let a = age, !a.isFinite || a < logic.age.minInclusive || a > logic.age.maxInclusive {
        errors.append(LAMessage("age_out_of_range", msg("error_age_out_of_range")))
    }

    let wb = logic.weightBasis
    let requested = (input.weightBasis?.isEmpty ?? true) ? wb.defaultId : input.weightBasis!
    guard let basisOpt = logic.basisOption(requested) ?? logic.basisOption(wb.defaultId) else {
        return .error(errors)
    }
    var basisUsed = basisOpt.id
    let isChild = isNum(age) && age! < logic.age.adultFromYears
    if wb.adultOnlyBases.contains(basisUsed) && isChild {
        warnings.append(LAMessage("lean_basis_adult_only", msg("warning_lean_basis_adult_only")))
        basisUsed = wb.defaultId
    }
    let usedOpt = logic.basisOption(basisUsed) ?? basisOpt
    if usedOpt.needsHeightSex {
        let sexIds = logic.ui.sexOptions.map(\.id)
        if input.heightCm == nil || !sexIds.contains(input.sex ?? "") {
            errors.append(LAMessage("height_sex_required", fill(msg("error_height_sex_required"), ["basis": usedOpt.label])))
        } else if let h = input.heightCm, !h.isFinite || h < logic.height.minInclusive || h > logic.height.maxInclusive {
            errors.append(LAMessage("height_out_of_range", msg("error_height_out_of_range")))
        }
    }

    // --- rows ---
    var rows: [(a: LAMaxLogic.Agent, v: LAMaxLogic.Variant, mg: Double)] = []
    for r in input.rows {
        guard let a = logic.agent(r.agent) else {
            errors.append(LAMessage("unknown_agent", fill(msg("error_unknown_agent"), ["agent": r.agent]), agent: r.agent)); continue
        }
        guard let v = a.variant(r.variant ?? a.variants.first?.id ?? "") else {
            errors.append(LAMessage("unknown_variant", fill(msg("error_unknown_variant"), ["agent": a.label, "variant": r.variant ?? ""]), agent: a.id)); continue
        }
        if !r.amount.isFinite { errors.append(LAMessage("non_numeric_amount", fill(msg("error_non_numeric_amount"), ["agent": a.label]), agent: a.id)); continue }
        if r.amount < 0 { errors.append(LAMessage("negative_amount", fill(msg("error_negative_amount"), ["agent": a.label]), agent: a.id)); continue }
        let units = logic.units.amountUnits
        if !units.contains(r.unit) {
            errors.append(LAMessage("unknown_unit", fill(msg("error_unknown_unit"), ["agent": a.label, "unit": r.unit]), agent: a.id)); continue
        }
        var mg = r.amount
        if units.count > 1, r.unit == units[1] {
            if let fixed = a.fixedMgPerMl { mg = r.amount * fixed }
            else if r.concentrationPercent == nil {
                errors.append(LAMessage("concentration_required", fill(msg("error_concentration_required"), ["agent": a.label]), agent: a.id)); continue
            } else if let c = r.concentrationPercent, !c.isFinite || c <= 0 || c > (a.maxConcentrationPercent ?? .infinity) {
                errors.append(LAMessage("concentration_out_of_range", fill(msg("error_concentration_out_of_range"),
                    ["agent": a.label, "max": a.maxConcentrationPercent.map(jsNumber) ?? ""]), agent: a.id)); continue
            } else { mg = r.amount * r.concentrationPercent! * logic.units.mgPerMlPerPercent }
        }
        if mg == 0 { continue } // zero rows are ignored silently
        rows.append((a, v, mg))
    }

    if !errors.isEmpty { return .error(errors) }
    let weight = w!

    // --- dosing weight ---
    let bw = basisWeight(usedOpt, weight, input.heightCm, input.sex)
    let dosingW = min(bw, weight)

    // --- age notes ---
    if age == nil { info.append(LAMessage("age_not_entered", msg("info_age_not_entered"))) }
    let ir = logic.infantReduction
    if let a = age, a < ir.belowAgeYears { warnings.append(LAMessage("infant_reduction", msg("warning_infant_reduction"))) }

    // --- max table ---
    var maxTable: [LAMaxRow] = []
    var maxOf: [String: Double?] = [:]
    for a in logic.agents {
        var pedsWarn: [String] = []
        if let pw = a.pedsWarning, let ag = age, ag < pw.belowAgeYears { pedsWarn = [pw.code] }
        for v in a.variants {
            let m = agentMax(logic, a, v, dosingW, age)
            maxOf["\(a.id)/\(v.id)"] = .some(m.maxMg)
            maxTable.append(LAMaxRow(agent: a.id, variant: v.id, maxMg: m.maxMg, limitedBy: m.limitedBy, infantReduced: m.infantReduced,
                                     mlAt: mlAt(logic, a, m.maxMg), countedInTotal: a.countedInTotal, warningCodes: pedsWarn))
        }
    }

    // --- rows: totals ---
    var breakdown: [LABreakdownRow] = []
    let ex = logic.agents.first { !$0.countedInTotal }
    let partnerId = ex?.sameSyringeBupivacaineRatio?.partnerAgent
    var total = 0.0, counted = 0
    var exparelMg: Double? = nil, exparelMax: Double? = nil
    var bupiHclMg = 0.0, otherNonBupi = false
    var seenPedsWarn = Set<String>()
    for (a, v, mg) in rows {
        let max = maxOf["\(a.id)/\(v.id)"] ?? nil
        let fraction = max.map { mg / $0 }
        breakdown.append(LABreakdownRow(agent: a.id, variant: v.id, mg: mg, maxMg: max, fraction: fraction, countedInTotal: a.countedInTotal))
        if let pw = a.pedsWarning, let ag = age, ag < pw.belowAgeYears, !seenPedsWarn.contains(a.id) {
            seenPedsWarn.insert(a.id)
            warnings.append(LAMessage(pw.code, msg("warning_\(pw.code)"), agent: a.id))
        }
        if a.countedInTotal && max == nil {
            warnings.append(LAMessage("no_max_for_age", fill(msg("warning_no_max_for_age"), ["agent": a.label]), agent: a.id))
        } else if a.countedInTotal {
            total += fraction ?? 0; counted += 1
        } else {
            exparelMg = (exparelMg ?? 0) + mg; exparelMax = max
        }
        if a.id == partnerId { bupiHclMg += mg }
        else if a.countedInTotal { otherNonBupi = true }
    }

    let mix = logic.mixing
    var totalFraction: Double? = nil
    var remaining: [LARemaining] = []
    if counted > 0 {
        totalFraction = total
        let pct = jsNumber((total * 100).rounded())
        if total > mix.overFraction { warnings.append(LAMessage("over_max", fill(msg("warning_over_max"), ["percent": pct]))) }
        else if total >= mix.cautionFraction { warnings.append(LAMessage("near_max", fill(msg("warning_near_max"), ["percent": pct]))) }
    }
    let left = 1 - (totalFraction ?? 0)
    if left > 0 {
        for t in maxTable where t.countedInTotal {
            guard let m = t.maxMg, let a = logic.agent(t.agent) else { continue }
            let mg = m * left
            remaining.append(LARemaining(agent: t.agent, variant: t.variant, mg: mg, mlAt: mlAt(logic, a, mg)))
        }
    }

    // --- Exparel ---
    if let exMg = exparelMg, let ex {
        info.append(LAMessage("exparel_not_in_total", msg("info_exparel_not_in_total")))
        info.append(LAMessage("exparel_96h", msg("info_exparel_96h")))
        if let exMax = exparelMax, exMg > exMax {
            warnings.append(LAMessage("exparel_over_max", fill(msg("warning_exparel_over_max"), ["max": jsNumber(exMax.rounded())]), agent: ex.id))
        }
        if let ratio = ex.sameSyringeBupivacaineRatio, bupiHclMg > 0, bupiHclMg / exMg > ratio.value {
            warnings.append(LAMessage("exparel_ratio", msg("warning_exparel_ratio"), agent: ex.id))
        }
        if otherNonBupi { warnings.append(LAMessage("exparel_other_la", msg("warning_exparel_other_la"), agent: ex.id)) }
    }

    if rows.isEmpty { info.append(LAMessage("no_rows", msg("info_no_rows"))) }

    // --- risk factors (notes only, never change the numbers) ---
    for id in input.riskFactors {
        if let rf = logic.riskFactors.first(where: { $0.id == id }) { riskNotes.append(LAMessage(rf.id, msg(rf.message))) }
    }

    return LAMaxResult(status: "ok", errors: [], warnings: warnings, info: info, riskNotes: riskNotes,
                       basisUsed: basisUsed, basisWeightKg: bw, dosingWeightKg: dosingW,
                       maxTable: maxTable, breakdown: breakdown, totalFraction: totalFraction, remaining: remaining,
                       exparelMg: exparelMg, exparelMaxMg: exparelMax)
}

/// Citation ids in the order ui.sources_rule gives: every agent, then the
/// weight basis used, then the infant reduction when it applied, then each
/// checked risk factor, then each static note; each once.
public func laSourceIds(logic: LAMaxLogic, result: LAMaxResult, riskFactors: [String]) -> [String] {
    var ids: [String] = []
    func add(_ c: String?) { if let c, !ids.contains(c) { ids.append(c) } }
    logic.agents.forEach { add($0.citation) }
    if result.status == "ok" {
        add(logic.basisOption(result.basisUsed)?.citation)
        if result.maxTable.contains(where: \.infantReduced) { add(logic.infantReduction.citation) }
        riskFactors.forEach { id in add(logic.riskFactors.first { $0.id == id }?.citation) }
    }
    logic.staticNotes.forEach { add($0.citation) }
    return ids
}
