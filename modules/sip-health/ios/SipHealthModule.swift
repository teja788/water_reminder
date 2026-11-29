import ExpoModulesCore
import HealthKit

/// One drink as Sip stores it.
struct HealthDrink: Record {
  @Field var id: String = ""
  /// Epoch ms.
  @Field var t: Double = 0
  @Field var ml: Double = 0
}

/// Mirrors Sip's drinks into Apple Health as dietary water. Each sample carries the drink's id as its
/// sync identifier, so a drink deleted in Sip can be found and deleted in Health. Write-only: Sip
/// never reads Health data.
public class SipHealthModule: Module {
  private let store = HKHealthStore()
  private let water = HKQuantityType.quantityType(forIdentifier: .dietaryWater)!

  public func definition() -> ModuleDefinition {
    Name("SipHealth")

    /// False on devices without Health (older iPads).
    Function("isAvailable") {
      HKHealthStore.isHealthDataAvailable()
    }

    /// Shows Apple's permission sheet (once); resolves whether Sip may write water.
    AsyncFunction("requestAccess") { (promise: Promise) in
      guard HKHealthStore.isHealthDataAvailable() else {
        promise.resolve(false)
        return
      }
      self.store.requestAuthorization(toShare: [self.water], read: []) { _, _ in
        promise.resolve(self.store.authorizationStatus(for: self.water) == .sharingAuthorized)
      }
    }

    AsyncFunction("save") { (drinks: [HealthDrink], promise: Promise) in
      guard !drinks.isEmpty, self.store.authorizationStatus(for: self.water) == .sharingAuthorized else {
        promise.resolve(false)
        return
      }
      let samples = drinks.map { d -> HKQuantitySample in
        let date = Date(timeIntervalSince1970: d.t / 1000)
        return HKQuantitySample(
          type: self.water,
          quantity: HKQuantity(unit: .literUnit(with: .milli), doubleValue: d.ml),
          start: date,
          end: date,
          metadata: [HKMetadataKeySyncIdentifier: d.id, HKMetadataKeySyncVersion: 1]
        )
      }
      self.store.save(samples) { ok, _ in promise.resolve(ok) }
    }

    AsyncFunction("remove") { (ids: [String], promise: Promise) in
      guard !ids.isEmpty, self.store.authorizationStatus(for: self.water) == .sharingAuthorized else {
        promise.resolve(false)
        return
      }
      let match = HKQuery.predicateForObjects(withMetadataKey: HKMetadataKeySyncIdentifier, allowedValues: ids)
      self.store.deleteObjects(of: self.water, predicate: match) { ok, _, _ in promise.resolve(ok) }
    }
  }
}
