// Keep identical to targets/controls/LogWaterIntent.swift (Apple's pattern: the same intent compiled
// into each extension that runs it). The phone app collects the queued drink on launch/foreground
// (modules/sip-watch takeExternal), like widget taps.
import AppIntents
import Foundation

let sipAppGroup = "group.com.teja788.waterreminder"

struct LogWaterIntent: AppIntent {
    static var title: LocalizedStringResource = "Log water"
    static var description = IntentDescription("Adds your default cup to today's water in Sip.")

    func perform() async throws -> some IntentResult & ProvidesDialog {
        let shared = UserDefaults(suiteName: sipAppGroup)
        let saved = shared?.double(forKey: "sip.cupMl") ?? 0
        let cup = saved > 0 ? saved : 250
        var queue = shared?.array(forKey: "sip.extDrinks") as? [[String: Double]] ?? []
        queue.append(["t": (Date().timeIntervalSince1970 * 1000).rounded(), "ml": cup])
        shared?.set(queue, forKey: "sip.extDrinks")
        let oz = shared?.bool(forKey: "sip.oz") ?? false
        let amount = oz ? "\(Int((cup / 29.5735).rounded())) oz" : "\(Int(cup)) ml"
        return .result(dialog: "Logged \(amount)")
    }
}
