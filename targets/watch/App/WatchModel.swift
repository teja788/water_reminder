// Today's water on the Watch. The phone is the source of truth: it sends its total, goal, cup
// size and units as the application context (modules/sip-watch). Drinks logged here go to the
// phone with transferUserInfo (queued, delivered even if Sip on the phone is closed) and count
// locally as `pending` until a context arrives whose `lastWatchT` shows the phone has them.
import Foundation
import WatchConnectivity
#if os(watchOS)
import WatchKit
#endif

struct Drink: Codable, Equatable {
    /// Epoch ms, the same clock the phone app logs with.
    var t: Double
    var ml: Double
}

final class WatchModel: NSObject, ObservableObject, WCSessionDelegate {
    @Published private(set) var day = ""
    @Published private(set) var phoneTotalMl = 0.0
    /// 0 until the phone has sent one.
    @Published private(set) var goalMl = 0.0
    @Published private(set) var cupMl = 250.0
    @Published private(set) var oz = false
    /// Logged here, not yet in the phone's total.
    @Published private(set) var pending: [Drink] = []
    /// Logged here before the session was active; sent on activation.
    private var outbox: [Drink] = []

    private let defaults = UserDefaults.standard
    private let stateKey = "sip.watch.state"

    init(connect: Bool = true) {
        super.init()
        load()
        if connect && WCSession.isSupported() {
            WCSession.default.delegate = self
            WCSession.default.activate()
        }
    }

    // MARK: - Today

    var todayMl: Double {
        let today = Self.dayKey(Date())
        let phone = day == today ? phoneTotalMl : 0
        return phone + pending.filter { Self.dayKey($0.t) == today }.reduce(0) { $0 + $1.ml }
    }

    var progress: Double { goalMl > 0 ? min(1, todayMl / goalMl) : 0 }
    var reached: Bool { goalMl > 0 && todayMl >= goalMl }

    func log() {
        let wasReached = reached
        let drink = Drink(t: (Date().timeIntervalSince1970 * 1000).rounded(), ml: cupMl)
        pending.append(drink)
        if WCSession.isSupported() && WCSession.default.activationState == .activated {
            WCSession.default.transferUserInfo(["t": drink.t, "ml": drink.ml])
        } else {
            outbox.append(drink)
        }
        save()
        #if os(watchOS)
        WKInterfaceDevice.current().play(!wasReached && reached ? .success : .click)
        #endif
    }

    // MARK: - Phone context

    func apply(_ c: [String: Any]) {
        guard let day = c["day"] as? String else { return }
        self.day = day
        phoneTotalMl = c["totalMl"] as? Double ?? 0
        goalMl = c["goalMl"] as? Double ?? goalMl
        cupMl = c["cupMl"] as? Double ?? cupMl
        oz = c["oz"] as? Bool ?? oz
        let lastWatchT = c["lastWatchT"] as? Double ?? 0
        // Drop what the phone already counts, and anything older than a week that it never took.
        let weekAgo = Date().timeIntervalSince1970 * 1000 - 7 * 86_400_000
        pending.removeAll { $0.t <= lastWatchT || $0.t < weekAgo }
        save()
    }

    func session(_ session: WCSession, activationDidCompleteWith state: WCSessionActivationState, error: Error?) {
        let context = session.receivedApplicationContext
        DispatchQueue.main.async {
            if state == .activated {
                for d in self.outbox { session.transferUserInfo(["t": d.t, "ml": d.ml]) }
                self.outbox = []
            }
            if !context.isEmpty { self.apply(context) } else { self.save() }
        }
    }

    func session(_ session: WCSession, didReceiveApplicationContext context: [String: Any]) {
        DispatchQueue.main.async { self.apply(context) }
    }

    // MARK: - Storage (survives the Watch app being closed)

    private struct Saved: Codable {
        var day: String
        var phoneTotalMl: Double
        var goalMl: Double
        var cupMl: Double
        var oz: Bool
        var pending: [Drink]
        var outbox: [Drink]
    }

    private func save() {
        let s = Saved(day: day, phoneTotalMl: phoneTotalMl, goalMl: goalMl, cupMl: cupMl, oz: oz,
                      pending: pending, outbox: outbox)
        if let data = try? JSONEncoder().encode(s) { defaults.set(data, forKey: stateKey) }
    }

    private func load() {
        guard let data = defaults.data(forKey: stateKey),
              let s = try? JSONDecoder().decode(Saved.self, from: data) else { return }
        day = s.day; phoneTotalMl = s.phoneTotalMl; goalMl = s.goalMl; cupMl = s.cupMl; oz = s.oz
        pending = s.pending; outbox = s.outbox
    }

    /// For the CI screenshot driver only.
    func preview(totalMl: Double, goalMl: Double, cupMl: Double, oz: Bool) {
        day = Self.dayKey(Date()); phoneTotalMl = totalMl
        self.goalMl = goalMl; self.cupMl = cupMl; self.oz = oz; pending = []
    }

    // MARK: - Formatting (mirrors src/logic/hydration.ts)

    /// Local-time day, "2026-11-27", same as the phone's dayKey.
    static func dayKey(_ date: Date) -> String {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f.string(from: date)
    }

    static func dayKey(_ epochMs: Double) -> String {
        dayKey(Date(timeIntervalSince1970: epochMs / 1000))
    }

    func format(_ ml: Double) -> String {
        if oz { return "\(Int((ml / 29.5735).rounded())) oz" }
        let n = NumberFormatter()
        n.numberStyle = .decimal
        return "\(n.string(from: NSNumber(value: Int(ml.rounded()))) ?? "\(Int(ml))") ml"
    }
}
