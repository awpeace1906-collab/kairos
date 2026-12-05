import XCTest
import LAMaxCore
@testable import Kairos

/// The app ships the LA max dose kit's la-maxdose-logic.json byte for byte
/// and, as linked into the app, passes every kit vignette (same rules as
/// Resources/LAMaxDose/run-vignettes.js). The module stub decodes as the
/// la-max-dosing builtin tool.
final class LAMaxBundleTests: XCTestCase {
    static let repo: URL = {
        var u = URL(fileURLWithPath: #filePath)
        for _ in 0..<3 { u.deleteLastPathComponent() } // file, Tests, ios
        return u
    }()

    private func bundled() throws -> Data {
        try Data(contentsOf: XCTUnwrap(Bundle.main.url(forResource: "la-maxdose-logic", withExtension: "json")))
    }

    func testBundledLogicIsByteIdenticalToKit() throws {
        XCTAssertEqual(try bundled(), try Data(contentsOf: Self.repo.appendingPathComponent("Resources/LAMaxDose/la-maxdose-logic.json")))
    }

    func testAllVignettes() throws {
        let logic = try LAMaxLogic.load(from: bundled())
        let suite = try XCTUnwrap(JSONSerialization.jsonObject(with: Data(contentsOf: Self.repo.appendingPathComponent("Resources/LAMaxDose/la-maxdose-vignettes.json"))) as? [String: Any])
        XCTAssertEqual(suite["logic_version"] as? String, logic.logicVersion)
        let tol = try XCTUnwrap((suite["tolerance"] as? NSNumber)?.doubleValue)
        let list = try XCTUnwrap(suite["vignettes"] as? [[String: Any]])
        XCTAssertFalse(list.isEmpty)
        var passed = 0
        for v in list {
            let fails = Self.check(logic: logic, vignette: v, tolerance: tol)
            XCTAssertTrue(fails.isEmpty, "\(v["id"] ?? "?") failed: \(fails.joined(separator: ", "))")
            if fails.isEmpty { passed += 1 }
        }
        XCTAssertEqual(passed, list.count)
    }

    func testModuleStubDecodes() throws {
        let calc = try JSONDecoder().decode(Calculator.self, from: Data(contentsOf: XCTUnwrap(ContentAssets.bundledURL("modules/calculators/anesthesia-airway-or/la-max-dosing.json"))))
        XCTAssertEqual(calc.tool, "la-max-dosing")
        XCTAssertEqual(calc.engine, .builtin)
    }

    /// Absent or null → nil; a number → its value; anything else → .nan.
    static func num(_ x: Any?) -> Double? {
        guard let x, !(x is NSNull) else { return nil }
        if let n = x as? NSNumber, !(x is String) { return n.doubleValue }
        return .nan
    }

    static func input(_ raw: [String: Any]) -> LAInput {
        var i = LAInput()
        i.weightKg = num(raw["weightKg"])
        i.ageYears = num(raw["ageYears"])
        i.heightCm = num(raw["heightCm"])
        i.sex = raw["sex"] as? String
        i.weightBasis = raw["weightBasis"] as? String
        i.riskFactors = raw["riskFactors"] as? [String] ?? []
        for r in raw["rows"] as? [[String: Any]] ?? [] {
            i.rows.append(LARow(agent: r["agent"] as? String ?? "", variant: r["variant"] as? String,
                                amount: num(r["amount"]) ?? .nan, unit: r["unit"] as? String ?? "",
                                concentrationPercent: num(r["concentrationPercent"])))
        }
        return i
    }

    /// Checks one vignette; returns the failed checks (empty = pass).
    static func check(logic: LAMaxLogic, vignette v: [String: Any], tolerance tol: Double) -> [String] {
        let e = v["expect"] as? [String: Any] ?? [:]
        let r = computeLAMax(logic: logic, input: input(v["input"] as? [String: Any] ?? [:]))
        func close(_ a: Double?, _ b: Any?) -> Bool {
            let x = num(b)
            if a == nil || x == nil { return a == nil && x == nil }
            return abs(a! - x!) <= tol
        }
        func same(_ a: [String], _ b: Any?) -> Bool { Set(a) == Set(b as? [String] ?? []) && a.count == (b as? [String] ?? []).count }
        var f: [String] = []
        if r.status != e["status"] as? String { f.append("status \(r.status)") }
        if e["status"] as? String == "ok", r.status == "ok" {
            if !same(r.warnings.map(\.code), e["warnings"]) { f.append("warnings \(r.warnings.map(\.code))") }
            if !same(r.info.map(\.code), e["info"]) { f.append("info \(r.info.map(\.code))") }
            if !same(r.riskNotes.map(\.code), e["risk_notes"]) { f.append("risk_notes") }
            if !close(r.dosingWeightKg, e["dosing_weight_kg"]) { f.append("dosing_weight_kg \(r.dosingWeightKg ?? -1)") }
            if e.keys.contains("total_fraction"), !close(r.totalFraction, e["total_fraction"]) { f.append("total_fraction \(String(describing: r.totalFraction))") }
            if let b = e["basis_used"] as? String, r.basisUsed != b { f.append("basis_used") }
            if e.keys.contains("exparel_mg"), !close(r.exparelMg, e["exparel_mg"]) { f.append("exparel_mg") }
            let mt = Dictionary(uniqueKeysWithValues: r.maxTable.map { ("\($0.agent)/\($0.variant)", $0) })
            for (k, val) in e["max"] as? [String: Any] ?? [:] where mt[k] == nil || !close(mt[k]!.maxMg, val) { f.append("max \(k)") }
            for (k, val) in e["limited_by"] as? [String: String] ?? [:] where mt[k]?.limitedBy != val { f.append("limited_by \(k)") }
            for (k, val) in e["max_table_warning_codes"] as? [String: Any] ?? [:] where mt[k] == nil || !same(mt[k]!.warningCodes, val) {
                f.append("max_table_warning_codes \(k)")
            }
            let rem = Dictionary(uniqueKeysWithValues: r.remaining.map { ("\($0.agent)/\($0.variant)", $0.mg) })
            for (k, val) in e["remaining"] as? [String: Any] ?? [:] where !close(rem[k], val) { f.append("remaining \(k)") }
            if let n = e["remaining_count"] as? Int, r.remaining.count != n { f.append("remaining_count \(r.remaining.count)") }
        } else if e["status"] as? String == "error", !same(r.errors.map(\.code), e["errors"]) {
            f.append("errors \(r.errors.map(\.code))")
        }
        return f
    }

}
