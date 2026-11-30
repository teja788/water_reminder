// CI only (scripts/ci/watch/shots.sh, built with -D SIP_DEMO): the Watch app's real view with
// set amounts. At each screen it prints "SHOT <name>" and waits for the shell to touch
// $ACK_DIR/ack-<name> after `simctl io screenshot`.
import SwiftUI

@main
struct DemoApp: App {
    @StateObject private var model = WatchModel(connect: false)
    var body: some Scene {
        WindowGroup { RootView(model: model).task { await Driver(m: model).run() } }
    }
}

@MainActor
struct Driver {
    let m: WatchModel
    let ack = ProcessInfo.processInfo.environment["ACK_DIR"] ?? NSTemporaryDirectory()
    let oz = ProcessInfo.processInfo.environment["SIP_OZ"] == "1"

    func wait(_ s: Double) async { try? await Task.sleep(nanoseconds: UInt64(s * 1_000_000_000)) }

    func mark(_ name: String) async {
        print("SHOT \(name)"); fflush(stdout)
        let f = (ack as NSString).appendingPathComponent("ack-\(name)")
        for _ in 0..<150 where !FileManager.default.fileExists(atPath: f) { await wait(0.1) }
    }

    func run() async {
        // The same day the phone screenshots show: 1,750 of 2,600 ml (67%).
        m.preview(totalMl: 1750, goalMl: 2600, cupMl: oz ? 237 : 250, oz: oz)
        await wait(2)
        await mark("1-progress")
        m.preview(totalMl: 2600, goalMl: 2600, cupMl: oz ? 237 : 250, oz: oz)
        await wait(1.5)
        await mark("2-goal")
        print("DONE"); fflush(stdout)
    }
}
