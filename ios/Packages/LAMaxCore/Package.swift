// swift-tools-version: 5.9
// Local anesthetic max dose engine. Foundation only, no UI, so AnesCalc can
// adopt it later with its own skin. Tests read the kit from the repo's
// Resources/LAMaxDose/ folder rather than keeping another copy of the JSON.
import PackageDescription

let package = Package(
    name: "LAMaxCore",
    platforms: [.iOS(.v16), .macOS(.v13)],
    products: [.library(name: "LAMaxCore", targets: ["LAMaxCore"])],
    targets: [
        .target(name: "LAMaxCore"),
        .testTarget(name: "LAMaxCoreTests", dependencies: ["LAMaxCore"]),
    ]
)
