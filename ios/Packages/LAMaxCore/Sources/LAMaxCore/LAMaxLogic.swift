import Foundation

// Decodable model of la-maxdose-logic.json (logic v1.1.0). Structure only:
// every dose, ceiling, threshold, age cut-off and word shown to the user is
// read from the JSON at runtime. Keys are mapped explicitly (no snake_case
// conversion).

public struct LAFraction: Decodable, Equatable {
    public let num: Double
    public let den: Double
    public var value: Double { num / den }
}

public struct LAMaxLogic: Decodable {
    public let logicVersion: String
    public let id: String
    public let title: String
    public let ui: UI
    public let output: Output
    public let units: Units
    public let weight: Bounds
    public let age: Age
    public let height: Bounds
    public let weightBasis: WeightBasis
    public let infantReduction: InfantReduction
    public let mixing: Mixing
    public let agents: [Agent]
    public let riskFactors: [RiskFactor]
    public let messages: [String: String]
    public let staticNotes: [StaticNote]
    public let citations: [String: String]

    enum CodingKeys: String, CodingKey {
        case logicVersion = "logic_version", id, title, ui, output, units, weight, age, height
        case weightBasis = "weight_basis", infantReduction = "infant_reduction", mixing, agents
        case riskFactors = "risk_factors", messages, staticNotes = "static_notes", citations
    }

    public static func load(from data: Data) throws -> LAMaxLogic { try JSONDecoder().decode(LAMaxLogic.self, from: data) }

    public func agent(_ id: String) -> Agent? { agents.first { $0.id == id } }
    public func basisOption(_ id: String?) -> WeightBasis.Option? { weightBasis.options.first { $0.id == id } }
    public func message(_ key: String) -> String { messages[key] ?? key }

    public struct UI: Decodable {
        public let weightLabel, ageLabel, ageOptionalMarker, heightLabel, sexLabel: String
        public let sexOptions: [Choice]
        public let weightBasisLabel, dosingWeightLine, maxTableHeading: String
        public let maxTableLimitedByCeiling, maxTableLimitedByWeight, maxTableLimitedByFlat, maxTableNotEstablished: String
        public let rowsHeading, addRow, amountLabel, concentrationLabel, resultLabel: String
        public let remainingHeading, remainingLine, riskHeading, breakdownHeading, sourcesHeading, clearAll, sourcesRule: String
        public let agentLabel, removeRow, mgValue, mlAt, mlFixed, resultValue, percentOfMax: String
        enum CodingKeys: String, CodingKey {
            case weightLabel = "weight_label", ageLabel = "age_label", ageOptionalMarker = "age_optional_marker"
            case heightLabel = "height_label", sexLabel = "sex_label", sexOptions = "sex_options"
            case weightBasisLabel = "weight_basis_label", dosingWeightLine = "dosing_weight_line", maxTableHeading = "max_table_heading"
            case maxTableLimitedByCeiling = "max_table_limited_by_ceiling", maxTableLimitedByWeight = "max_table_limited_by_weight"
            case maxTableLimitedByFlat = "max_table_limited_by_flat", maxTableNotEstablished = "max_table_not_established"
            case rowsHeading = "rows_heading", addRow = "add_row", amountLabel = "amount_label"
            case concentrationLabel = "concentration_label", resultLabel = "result_label"
            case remainingHeading = "remaining_heading", remainingLine = "remaining_line", riskHeading = "risk_heading"
            case breakdownHeading = "breakdown_heading", sourcesHeading = "sources_heading", clearAll = "clear_all"
            case sourcesRule = "sources_rule", agentLabel = "agent_label", removeRow = "remove_row", mgValue = "mg_value"
            case mlAt = "ml_at", mlFixed = "ml_fixed", resultValue = "result_value", percentOfMax = "percent_of_max"
        }
    }

    public struct Choice: Decodable, Identifiable, Equatable {
        public let id: String
        public let label: String
    }

    public struct Output: Decodable {
        public let displayDecimals: Decimals
        enum CodingKeys: String, CodingKey { case displayDecimals = "display_decimals" }
        public struct Decimals: Decodable {
            public let mg, ml, percent, weightKg: Int
            enum CodingKeys: String, CodingKey { case mg, ml, percent, weightKg = "weight_kg" }
        }
    }

    public struct Units: Decodable {
        public let mgPerMlPerPercent: Double
        public let amountUnits: [String]
        enum CodingKeys: String, CodingKey { case mgPerMlPerPercent = "mg_per_ml_per_percent", amountUnits = "amount_units" }
    }

    public struct Bounds: Decodable {
        public let minInclusive: Double
        public let maxInclusive: Double
        enum CodingKeys: String, CodingKey { case minInclusive = "min_inclusive", maxInclusive = "max_inclusive" }
    }

    public struct Age: Decodable {
        public let minInclusive: Double
        public let maxInclusive: Double
        public let adultFromYears: Double
        enum CodingKeys: String, CodingKey {
            case minInclusive = "min_inclusive", maxInclusive = "max_inclusive", adultFromYears = "adult_from_years"
        }
    }

    public struct WeightBasis: Decodable {
        public let defaultId: String
        public let adultOnlyBases: [String]
        public let options: [Option]
        enum CodingKeys: String, CodingKey { case defaultId = "default", adultOnlyBases = "adult_only_bases", options }

        public struct Option: Decodable, Identifiable {
            public let id: String
            public let label: String
            public let needsHeightSex: Bool
            public let formula: String?
            public let devine: Devine?
            public let janmahasatian: Janmahasatian?
            public let citation: String?
            enum CodingKeys: String, CodingKey {
                case id, label, needsHeightSex = "needs_height_sex", formula, devine, janmahasatian, citation
            }
        }

        public struct Devine: Decodable {
            public let baseKgMale, femaleMinusKg, kgPerInchOver60, inchesReference, cmPerInch: Double
            enum CodingKeys: String, CodingKey {
                case baseKgMale = "base_kg_male", femaleMinusKg = "female_minus_kg", kgPerInchOver60 = "kg_per_inch_over_60"
                case inchesReference = "inches_reference", cmPerInch = "cm_per_inch"
            }
        }

        /// Coefficients keyed by sex id; any non-coefficient key (such as the
        /// formula's written form) is skipped.
        public struct Janmahasatian: Decodable {
            public let bySex: [String: Coefficients]
            public struct Coefficients: Decodable { public let numerator, a, b: Double }
            struct AnyKey: CodingKey {
                var stringValue: String
                var intValue: Int? { nil }
                init?(stringValue: String) { self.stringValue = stringValue }
                init?(intValue: Int) { nil }
            }
            public init(from decoder: Decoder) throws {
                let c = try decoder.container(keyedBy: AnyKey.self)
                var out: [String: Coefficients] = [:]
                for k in c.allKeys { if let v = try? c.decode(Coefficients.self, forKey: k) { out[k.stringValue] = v } }
                bySex = out
            }
        }
    }

    public struct InfantReduction: Decodable {
        public let appliesToClass: String
        public let belowAgeYears: Double
        public let factor: LAFraction
        public let citation: String?
        enum CodingKeys: String, CodingKey {
            case appliesToClass = "applies_to_class", belowAgeYears = "below_age_years", factor, citation
        }
    }

    public struct Mixing: Decodable {
        public let cautionFraction: Double
        public let overFraction: Double
        enum CodingKeys: String, CodingKey { case cautionFraction = "caution_fraction", overFraction = "over_fraction" }
    }

    public struct Agent: Decodable, Identifiable {
        public let id: String
        public let label: String
        public let agentClass: String
        public let countedInTotal: Bool
        public let concentrationsPercent: [Double]
        public let maxConcentrationPercent: Double?
        public let fixedMgPerMl: Double?
        public let variants: [Variant]
        public let pedsWarning: PedsWarning?
        public let sameSyringeBupivacaineRatio: Ratio?
        public let citation: String?
        enum CodingKeys: String, CodingKey {
            case id, label, agentClass = "class", countedInTotal = "counted_in_total"
            case concentrationsPercent = "concentrations_percent", maxConcentrationPercent = "max_concentration_percent"
            case fixedMgPerMl = "fixed_mg_per_ml", variants, pedsWarning = "peds_warning"
            case sameSyringeBupivacaineRatio = "same_syringe_bupivacaine_ratio", citation
        }
        public init(from decoder: Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            id = try c.decode(String.self, forKey: .id)
            label = try c.decode(String.self, forKey: .label)
            agentClass = try c.decode(String.self, forKey: .agentClass)
            countedInTotal = try c.decodeIfPresent(Bool.self, forKey: .countedInTotal) ?? true
            concentrationsPercent = try c.decodeIfPresent([Double].self, forKey: .concentrationsPercent) ?? []
            maxConcentrationPercent = try c.decodeIfPresent(Double.self, forKey: .maxConcentrationPercent)
            fixedMgPerMl = try c.decodeIfPresent(Double.self, forKey: .fixedMgPerMl)
            variants = try c.decode([Variant].self, forKey: .variants)
            pedsWarning = try c.decodeIfPresent(PedsWarning.self, forKey: .pedsWarning)
            sameSyringeBupivacaineRatio = try c.decodeIfPresent(Ratio.self, forKey: .sameSyringeBupivacaineRatio)
            citation = try c.decodeIfPresent(String.self, forKey: .citation)
        }
        public func variant(_ id: String) -> Variant? { variants.first { $0.id == id } }
    }

    public struct Variant: Decodable, Identifiable {
        public let id: String
        public let label: String
        public let mgPerKg: Double?
        public let ceilingMg: Double?
        public let adultFlatMg: Double?
        public let noMaxBelowAgeYears: Double?
        public let peds: Peds?
        enum CodingKeys: String, CodingKey {
            case id, label, mgPerKg = "mg_per_kg", ceilingMg = "ceiling_mg", adultFlatMg = "adult_flat_mg"
            case noMaxBelowAgeYears = "no_max_below_age_years", peds
        }
    }

    public struct Peds: Decodable {
        public let fromAgeYears, belowAgeYears, mgPerKg, ceilingMg: Double
        enum CodingKeys: String, CodingKey {
            case fromAgeYears = "from_age_years", belowAgeYears = "below_age_years", mgPerKg = "mg_per_kg", ceilingMg = "ceiling_mg"
        }
    }

    public struct PedsWarning: Decodable {
        public let belowAgeYears: Double
        public let code: String
        enum CodingKeys: String, CodingKey { case belowAgeYears = "below_age_years", code }
    }

    public struct Ratio: Decodable {
        public let num: Double
        public let den: Double
        public let partnerAgent: String
        public var value: Double { num / den }
        enum CodingKeys: String, CodingKey { case num, den, partnerAgent = "partner_agent" }
    }

    public struct RiskFactor: Decodable, Identifiable {
        public let id: String
        public let label: String
        public let message: String
        public let citation: String?
    }

    public struct StaticNote: Decodable, Identifiable {
        public let id: String
        public let text: String
        public let citation: String?
        public let crossLink: String?
        enum CodingKeys: String, CodingKey { case id, text, citation, crossLink = "cross_link" }
    }
}
