// Siri, Shortcuts, Spotlight and the Action Button: "Log water in Sip".
import AppIntents

@main
struct SipIntentsExtension: AppIntentsExtension {}

struct SipShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(
            intent: LogWaterIntent(),
            phrases: [
                "Log water in \(.applicationName)",
                "Log a glass in \(.applicationName)",
                "\(.applicationName) log water",
            ],
            shortTitle: "Log water",
            systemImageName: "drop.fill"
        )
    }
}
