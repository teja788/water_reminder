// Control Center / Lock Screen button (iOS 18+): one tap logs the default cup.
import AppIntents
import SwiftUI
import WidgetKit

@main
struct SipControlsBundle: WidgetBundle {
    var body: some Widget {
        if #available(iOS 18.0, *) {
            SipLogControl()
        }
    }
}

@available(iOS 18.0, *)
struct SipLogControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "com.teja788.waterreminder.log") {
            ControlWidgetButton(action: LogWaterIntent()) {
                Label("Log water", systemImage: "drop.fill")
            }
        }
        .displayName("Log water")
        .description("Adds your default cup to today's water in Sip.")
    }
}
