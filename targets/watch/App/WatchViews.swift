// The Watch screen: the day's water as a ring (the app's water blue, green once the goal is
// met), the amount, "of <goal>", and one button that logs the phone's default cup.
// watchOS 9 APIs only.
import SwiftUI

#if os(watchOS) && !SIP_DEMO
@main
struct SipWatchApp: App {
    @StateObject private var model = WatchModel()

    var body: some Scene {
        WindowGroup { RootView(model: model) }
    }
}
#endif

private func rgb(_ v: UInt32) -> Color {
    Color(red: Double((v >> 16) & 0xFF) / 255, green: Double((v >> 8) & 0xFF) / 255, blue: Double(v & 0xFF) / 255)
}

/// src/theme.ts (dark): waterLight/waterDeep, waterDoneLight/waterDoneDeep, accent.
private enum Palette {
    static let water = [rgb(0x4FC3F7), rgb(0x1E7AD4)]
    static let done = [rgb(0x6FDDAC), rgb(0x2E9E6B)]
    static let accent = rgb(0x4DA8F0)
}

/// Strings come from the phone app's catalogs (scripts/gen-watch-strings.ts).
private func L(_ key: String, _ arg: String) -> String {
    String(format: NSLocalizedString(key, comment: ""), arg)
}

private struct RingWidth: PreferenceKey {
    static var defaultValue: CGFloat = 150
    static func reduce(value: inout CGFloat, nextValue: () -> CGFloat) { value = nextValue() }
}

struct RootView: View {
    @ObservedObject var model: WatchModel
    @State private var ringWidth: CGFloat = 150

    var body: some View {
        let colors = model.reached ? Palette.done : Palette.water
        VStack(spacing: 8) {
            ZStack {
                Circle().stroke(colors[1].opacity(0.25), lineWidth: 10)
                Circle()
                    .trim(from: 0, to: model.progress)
                    .stroke(AngularGradient(colors: colors, center: .center),
                            style: StrokeStyle(lineWidth: 10, lineCap: .round))
                    .rotationEffect(.degrees(-90))
                    .animation(.easeOut(duration: 0.4), value: model.progress)
                VStack(spacing: 2) {
                    Text(model.format(model.todayMl))
                        .font(.system(size: 26, weight: .bold, design: .rounded))
                        .lineLimit(1)
                        .minimumScaleFactor(0.5)
                    if model.goalMl > 0 {
                        Text(model.reached ? NSLocalizedString("done", comment: "")
                                           : L("goal.of", model.format(model.goalMl)))
                            .font(.footnote)
                            .foregroundColor(.secondary)
                            .lineLimit(1)
                            .minimumScaleFactor(0.6)
                    }
                }
                // A width cap is what makes minimumScaleFactor shrink wide amounts ("1,750 ml") to
                // stay inside the ring; padding alone lets the text overflow. The ring is a circle, so its
                // size is the smaller side of the stack. 68% fits every watch size.
                .frame(width: ringWidth * 0.68)
            }
            .background(GeometryReader { g in Color.clear.preference(key: RingWidth.self, value: min(g.size.width, g.size.height)) })
            .onPreferenceChange(RingWidth.self) { ringWidth = $0 }
            .accessibilityElement(children: .combine)

            Button(action: model.log) {
                Text(L("add", model.format(model.cupMl)))
                    .font(.system(.headline, design: .rounded))
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .tint(Palette.accent)
        }
        .padding(.horizontal, 4)
    }
}
