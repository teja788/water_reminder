import Foundation
import WatchConnectivity

/// The phone end of the Watch link. Drinks logged on the Watch arrive as
/// `transferUserInfo` (queued by iOS, delivered even if Sip was closed) and wait
/// in UserDefaults until JS takes them. Today's progress goes back to the Watch
/// as the application context (only the latest one is kept, which is all the
/// Watch needs).
final class SipWatchSession: NSObject, WCSessionDelegate {
  static let shared = SipWatchSession()

  private let queueKey = "sipWatch.drinks"
  private let lastTakenKey = "sipWatch.lastTaken"
  private let defaults = UserDefaults.standard
  private let lock = NSLock()
  /// Sent again once activation finishes: JS can push before it does.
  private var pendingContext: [String: Any]?
  var onDrinks: (() -> Void)?

  /// Called at launch, so drinks waiting in iOS's queue are delivered early.
  func activate() {
    guard WCSession.isSupported() else { return }
    WCSession.default.delegate = self
    WCSession.default.activate()
  }

  /// Drinks received since the last call, as [{t: epoch ms, ml}]; clears them.
  func take() -> [[String: Double]] {
    lock.lock()
    defer { lock.unlock() }
    let drinks = defaults.array(forKey: queueKey) as? [[String: Double]] ?? []
    defaults.removeObject(forKey: queueKey)
    if let newest = drinks.compactMap({ $0["t"] }).max() {
      defaults.set(max(newest, defaults.double(forKey: lastTakenKey)), forKey: lastTakenKey)
    }
    return drinks
  }

  /// Today's progress for the Watch. `lastWatchT` tells it which of its own
  /// drinks the total already includes (every drink JS has taken).
  func send(_ context: [String: Any]) {
    guard WCSession.isSupported() else { return }
    var c = context
    lock.lock()
    c["lastWatchT"] = defaults.double(forKey: lastTakenKey)
    lock.unlock()
    let session = WCSession.default
    guard session.activationState == .activated else {
      lock.lock()
      pendingContext = c
      lock.unlock()
      return
    }
    guard session.isPaired, session.isWatchAppInstalled else { return }
    try? session.updateApplicationContext(c)
  }

  func session(_ session: WCSession, didReceiveUserInfo userInfo: [String: Any] = [:]) {
    guard let t = userInfo["t"] as? Double, let ml = userInfo["ml"] as? Double, ml > 0 else {
      return
    }
    lock.lock()
    var drinks = defaults.array(forKey: queueKey) as? [[String: Double]] ?? []
    drinks.append(["t": t, "ml": ml])
    defaults.set(drinks, forKey: queueKey)
    lock.unlock()
    onDrinks?()
  }

  func session(
    _ session: WCSession,
    activationDidCompleteWith activationState: WCSessionActivationState,
    error: Error?
  ) {
    lock.lock()
    let c = pendingContext
    pendingContext = nil
    lock.unlock()
    if activationState == .activated, let c {
      send(c)
    }
  }

  func sessionDidBecomeInactive(_ session: WCSession) {}

  /// The user switched to another Watch: start talking to the new one.
  func sessionDidDeactivate(_ session: WCSession) {
    session.activate()
  }
}
