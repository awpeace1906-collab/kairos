import XCTest
@testable import LAMaxCore

/// Runs Resources/LAMaxDose/la-maxdose-vignettes.json against the Swift engine
/// with the same comparison rules as the kit's run-vignettes.js (absolute
/// tolerance from the file; codes compared as sets; max, limited_by,
/// remaining and max-table codes checked for the keys listed). Reads the kit
/// from the repo.
final class LAMaxCoreTests: XCTestCase {
    static let kitDir: URL = {
        var u = URL(fileURLWithPath: #filePath)
        for _ in 0..<6 { u.deleteLastPathComponent() } // file, LAMaxCoreTests, Tests, LAMaxCore, Packages, ios
        return u.appendingPathComponent("Resources/LAMaxDose")
    }()
    static func kitData(_ name: String) throws -> Data { try Data(contentsOf: kitDir.appendingPathComponent(name)) }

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

    /// Asserts every vignette; returns the number that passed.
    @discardableResult
    static func runVignettes(logic: LAMaxLogic, suiteData: Data, file: StaticString = #filePath, line: UInt = #line) throws -> Int {
        let suite = try XCTUnwrap(JSONSerialization.jsonObject(with: suiteData) as? [String: Any])
        XCTAssertEqual(suite["logic_version"] as? String, logic.logicVersion, "vignettes are for a different logic version", file: file, line: line)
        let tol = try XCTUnwrap((suite["tolerance"] as? NSNumber)?.doubleValue)
        let list = try XCTUnwrap(suite["vignettes"] as? [[String: Any]])
        var passed = 0
        for v in list {
            let fails = check(logic: logic, vignette: v, tolerance: tol)
            XCTAssertTrue(fails.isEmpty, "\(v["id"] ?? "?") failed: \(fails.joined(separator: ", "))", file: file, line: line)
            if fails.isEmpty { passed += 1 }
        }
        return passed
    }

    func testAllVignettes() throws {
        let logic = try LAMaxLogic.load(from: Self.kitData("la-maxdose-logic.json"))
        let suite = try XCTUnwrap(JSONSerialization.jsonObject(with: Self.kitData("la-maxdose-vignettes.json")) as? [String: Any])
        let count = (suite["vignettes"] as? [Any])?.count ?? 0
        XCTAssertGreaterThan(count, 0)
        XCTAssertEqual(try Self.runVignettes(logic: logic, suiteData: Self.kitData("la-maxdose-vignettes.json")), count)
    }

    /// A ceiling changed in the JSON changes the result with no code change:
    /// ropivacaine's ceiling halved halves a heavy adult's ropivacaine max.
    func testCeilingChangeInJSONChangesResult() throws {
        let data = try Self.kitData("la-maxdose-logic.json")
        var obj = try XCTUnwrap(JSONSerialization.jsonObject(with: data) as? [String: Any])
        let before = try LAMaxLogic.load(from: data)
        let input = LAInput(weightKg: 120, ageYears: 40)
        let ropi = { (l: LAMaxLogic) in computeLAMax(logic: l, input: input).maxTable.first { $0.agent == "ropivacaine" }?.maxMg }
        let a = try XCTUnwrap(ropi(before))
        var agents = try XCTUnwrap(obj["agents"] as? [[String: Any]])
        let i = try XCTUnwrap(agents.firstIndex { $0["id"] as? String == "ropivacaine" })
        var variants = try XCTUnwrap(agents[i]["variants"] as? [[String: Any]])
        let cap = try XCTUnwrap((variants[0]["ceiling_mg"] as? NSNumber)?.doubleValue)
        variants[0]["ceiling_mg"] = cap / 2
        agents[i]["variants"] = variants
        obj["agents"] = agents
        let after = try LAMaxLogic.load(from: JSONSerialization.data(withJSONObject: obj))
        XCTAssertEqual(try XCTUnwrap(ropi(after)), a / 2, accuracy: 1e-9)
    }

    func testSourcesStartWithAgentsAndEndWithStatics() throws {
        let logic = try LAMaxLogic.load(from: Self.kitData("la-maxdose-logic.json"))
        let r = computeLAMax(logic: logic, input: LAInput(weightKg: 70))
        let ids = laSourceIds(logic: logic, result: r, riskFactors: [])
        XCTAssertEqual(Set(ids).count, ids.count, "each source once")
        for a in logic.agents { if let c = a.citation { XCTAssertTrue(ids.contains(c)) } }
        for n in logic.staticNotes { if let c = n.citation { XCTAssertTrue(ids.contains(c)) } }
        if let first = logic.agents.first?.citation { XCTAssertEqual(ids.first, first) }
    }
}
