import ExpoModulesCore

/// Also in targets/intents + targets/controls, and expo-widgets' fallback group for the widget.
let sipAppGroup = "group.com.teja788.waterreminder"

public class SipWatchModule: Module {
  public func definition() -> ModuleDefinition {
    Name("SipWatch")

    Events("onDrinks")

    OnStartObserving {
      SipWatchSession.shared.onDrinks = { [weak self] in
        self?.sendEvent("onDrinks", [:])
      }
    }

    OnStopObserving {
      SipWatchSession.shared.onDrinks = nil
    }

    Function("take") { () -> [[String: Double]] in
      SipWatchSession.shared.take()
    }

    Function("send") { (context: [String: Any]) in
      SipWatchSession.shared.send(context)
    }

    // Siri / Shortcuts / Control Center (targets/intents, targets/controls) log into the App Group
    // the widget already shares; these two functions are the app's end of that.
    Function("setShared") { (cupMl: Double, oz: Bool) in
      let shared = UserDefaults(suiteName: sipAppGroup)
      shared?.set(cupMl, forKey: "sip.cupMl")
      shared?.set(oz, forKey: "sip.oz")
    }

    /// Drinks the extensions queued since the last call, as [{t, ml}]; clears them.
    Function("takeExternal") { () -> [[String: Double]] in
      let shared = UserDefaults(suiteName: sipAppGroup)
      let drinks = shared?.array(forKey: "sip.extDrinks") as? [[String: Double]] ?? []
      shared?.removeObject(forKey: "sip.extDrinks")
      return drinks
    }
  }
}

/// Starts the Watch session at launch, before JS runs.
public class SipWatchAppDelegateSubscriber: ExpoAppDelegateSubscriber {
  public func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    SipWatchSession.shared.activate()
    return true
  }
}
