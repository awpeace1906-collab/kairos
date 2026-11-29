import SwiftUI

/// Plain-language definitions for the import flow's dropdowns. These describe
/// what the app does with each choice (per the kit's engine and assembly
/// rules); they hold no clinical content.
enum ImportHelp {
    static let roles: [(id: String, name: String, help: String)] = [
        ("criterion", "Criterion", "A checkable item on the checklist. Give it a tier here and a kind on the next step."),
        ("tier_header", "Tier header", "The heading above a tier's list (e.g., the tier's name). For your confirmation only; tier names and colors come from the Tiers section of the Details step."),
        ("group_header", "Group header", "A subheading. Criteria below it are grouped under this text until the next group header. With a tier set, it applies to that tier only; with none, to all tiers."),
        ("team_response", "Team response", "One entry in a tier's team list. Needs a tier. Each line becomes one bullet in the result."),
        ("response_time", "Response time", "The tier's response-time line. Needs a tier. Several lines are joined into one."),
        ("note", "Note", "A footnote for the criterion just above it. Shown in the result when that criterion is met."),
        ("metadata", "Metadata", "Card details such as a revision date, footer, or page number. Confirmed, but nothing is created from it."),
        ("ignore", "Ignore", "Not part of the protocol (logos, stray text). Skipped; no confirmation needed."),
    ]

    static let kinds: [(id: String, name: String, help: String)] = [
        ("criterion", "Criterion", "Standard. Met when tapped, or automatically when its auto-rule is true from the vitals. Only this kind counts for a compound requirement."),
        ("discretion", "Discretion", "A judgment call. Met only when tapped, never automatically, and never counts for a compound requirement."),
        ("compound", "Compound", "Met only when its base is true and at least one standard criterion of the chosen tier is met. Otherwise the result shows your \"not met\" hint. The base is true when tapped or from its base auto-rule."),
        ("advisory", "Advisory", "Not checkable and never sets the tier. Its text is shown when the final result is the tier you pick."),
    ]

    static let tier = "Which tier this line belongs to (from the Tiers section). Needed for criteria, team response, and response time; leave None for headers, notes, and metadata."
    static let group = "Optional. Overrides the group header for this line only."
    static let autoRule = "Optional. The only way a criterion is met from vitals. Type every number from the card, then check the sentence below. A blank vital never makes a rule true; with no rule, the criterion is met only by tapping."
    static let compoundTier = "The tier whose standard criteria satisfy the requirement."
    static let compoundBase = "The part of the line that is tapped (or set by the base auto-rule)."
    static let compoundHint = "Shown in the result when the base is true but the requirement is not met."
    static let advisoryTier = "The result tier that makes this text appear."
    static let vital = "Choose a vital from your list. Its label, unit, and range are yours to type under \"Vitals for auto-rules\" on the Details step."

    static func role(_ id: String?) -> String? { roles.first { $0.id == id }?.help }
    static func kind(_ id: String?) -> String? { kinds.first { $0.id == id }?.help }
}

/// One-line help under a dropdown.
struct HelpLine: View {
    let text: String?
    init(_ text: String?) { self.text = text }
    var body: some View {
        if let text {
            Text(text).font(Theme.caption).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }
}

/// The full list, opened from the ⓘ button.
struct ImportHelpSheet: View {
    @Environment(\.dismiss) private var dismiss
    let templates: [JSONValueLite]

    var body: some View {
        NavigationStack {
            List {
                Section("Role (line review)") { ForEach(ImportHelp.roles, id: \.id) { row($0.name, $0.help) } }
                Section("Tier and group") {
                    row("Tier", ImportHelp.tier)
                    row("Group", ImportHelp.group)
                }
                Section("Kind (kinds and rules)") { ForEach(ImportHelp.kinds, id: \.id) { row($0.name, $0.help) } }
                Section("Compound and advisory settings") {
                    row("Also needs any criterion of", ImportHelp.compoundTier)
                    row("Base text", ImportHelp.compoundBase)
                    row("Hint when not met", ImportHelp.compoundHint)
                    row("Show when the result is", ImportHelp.advisoryTier)
                }
                Section {
                    row("Auto-rule", ImportHelp.autoRule)
                    ForEach(templates, id: \.label) { row($0.label, $0.plain) }
                } header: { Text("Auto-rules") }
            }
            .navigationTitle("Import definitions")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
        }
    }

    private func row(_ name: String, _ help: String) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(name).font(Theme.semibold(15))
            Text(help).font(Theme.footnote).foregroundStyle(.secondary)
        }
        .padding(.vertical, 2)
    }
}

/// A template's label and its `plain` pattern, for the help sheet.
struct JSONValueLite { let label: String; let plain: String }
