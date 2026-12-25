import CoreMotion
import Foundation
import HealthKit

@MainActor
final class HealthSync: ObservableObject {
    static let shared = HealthSync()
    @Published private(set) var note = ""
    @Published private(set) var sent = UserDefaults.standard.string(forKey: "moo.health.sent") ?? ""
    private let store = HKHealthStore()
    private let pedo = CMPedometer()
    private var sentAt = Date.distantPast
    private var readAt = Date.distantPast
    private let cal = Calendar.current
    private static let dayF: DateFormatter = { let f = DateFormatter(); f.locale = Locale(identifier: "en_US_POSIX"); f.dateFormat = "yyyy-MM-dd"; return f }()
    private static let hmF: DateFormatter = { let f = DateFormatter(); f.locale = Locale(identifier: "en_US_POSIX"); f.dateFormat = "HH:mm"; return f }()

    private var asked: Bool { UserDefaults.standard.bool(forKey: "moo.health.asked") }
    private var blocked: Bool {
        get { UserDefaults.standard.bool(forKey: "moo.health.blocked") }
        set { UserDefaults.standard.set(newValue, forKey: "moo.health.blocked") }
    }
    var connected: Bool { asked && !blocked && HKHealthStore.isHealthDataAvailable() && Self.entitled != false }

    var status: String {
        let how = connected ? "Apple Health" : (blocked || Self.entitled == false ? "the step counter only (Apple Health not allowed)" : "not connected yet")
        return "Reads from \(how)" + (sent.isEmpty ? "" : " · sent \(sent)")
    }

    static let entitled: Bool? = {
        guard let url = Bundle.main.url(forResource: "embedded", withExtension: "mobileprovision"),
              let raw = try? Data(contentsOf: url),
              let a = raw.range(of: Data("<?xml".utf8)), let b = raw.range(of: Data("</plist>".utf8), in: a.lowerBound..<raw.endIndex),
              let plist = try? PropertyListSerialization.propertyList(from: raw[a.lowerBound..<b.upperBound], format: nil) as? [String: Any],
              let ents = plist["Entitlements"] as? [String: Any] else { return nil }
        return (ents["com.apple.developer.healthkit"] as? Bool) == true
    }()

    var why: String {
        switch Self.entitled {
        case false?:
            return "This install was signed without Apple Health (SideStore's free signing leaves HealthKit out), so iOS can't show its Health sheet or list Kosmos under Settings › Health › Data Access. Steps, walking distance and flights come from the phone's step counter instead."
        case true?:
            return "This install may read Apple Health."
        case nil:
            return ""
        }
    }

    private static let sums: [(HKQuantityTypeIdentifier, String, HKUnit)] = [
        (.stepCount, "steps", .count()), (.distanceWalkingRunning, "distance_km", .meterUnit(with: .kilo)),
        (.activeEnergyBurned, "active_kcal", .kilocalorie()), (.appleExerciseTime, "exercise_min", .minute()),
        (.flightsClimbed, "flights", .count())]
    private static let avgs: [(HKQuantityTypeIdentifier, String, HKUnit)] = [
        (.restingHeartRate, "resting_hr", HKUnit.count().unitDivided(by: .minute())),
        (.heartRateVariabilitySDNN, "hrv_ms", .secondUnit(with: .milli))]

    private var reads: Set<HKObjectType> {
        var s: Set<HKObjectType> = [HKObjectType.workoutType(), HKCategoryType(.sleepAnalysis), HKQuantityType(.bodyMass)]
        (Self.sums + Self.avgs).forEach { s.insert(HKQuantityType($0.0)) }
        return s
    }

    func connect() async {
        guard HKHealthStore.isHealthDataAvailable() else { note = "Apple Health isn't on this device."; return }
        if Self.entitled == false {
            blocked = true
            note = ""
            await sync(now: true)
            return
        }
        do {
            try await store.requestAuthorization(toShare: [], read: reads)
            UserDefaults.standard.set(true, forKey: "moo.health.asked")
            blocked = false
            note = ""
        } catch {
            blocked = true
            note = "iOS didn't let Kosmos read Apple Health (\(error.localizedDescription)). Steps and walking come from the phone's step counter instead."
        }
        await sync(now: true)
    }

    func sync(now force: Bool = false) async {
        let on = MooLink.shared.on
        guard force || Date().timeIntervalSince(on ? sentAt : readAt) > 15 * 60 else { return }
        readAt = Date()
        let today = day(of: Date())
        let days = (0..<7).compactMap { cal.date(byAdding: .day, value: -$0, to: today) }.reversed().map { $0 }
        var out: [Date: [String: Any]] = [:]
        var source = "motion"
        if connected {
            do {
                try await healthDays(days, into: &out)
                source = "health"
            } catch {
                note = "Apple Health is locked until the phone is unlocked."
                return
            }
        }
        await motionDays(days, into: &out)
        let list: [[String: Any]] = days.compactMap { d in
            guard var x = out[d], !x.isEmpty else { return nil }
            x["day"] = Self.dayF.string(from: d)
            return x
        }
        if !list.isEmpty, let kept = try? JSONSerialization.data(withJSONObject: list) {
            UserDefaults.standard.set(kept, forKey: "moo.health.days")
        }
        guard on, !list.isEmpty, let body = try? JSONSerialization.data(withJSONObject: ["source": source, "days": list]) else { return }
        sentAt = Date()
        if await MooLink.shared.healthCall(body) {
            sent = Self.hmF.string(from: Date()) + (source == "health" ? " · Apple Health" : " · step counter")
            UserDefaults.standard.set(sent, forKey: "moo.health.sent")
            if note.hasPrefix("Apple Health is locked") { note = "" }
        }
    }

    private func day(of d: Date) -> Date { cal.startOfDay(for: d.addingTimeInterval(-LifeDay.start)) }
    private func begins(_ day: Date) -> Date { cal.date(bySettingHour: 6, minute: 0, second: 0, of: day) ?? day.addingTimeInterval(LifeDay.start) }

    private func healthDays(_ days: [Date], into out: inout [Date: [String: Any]]) async throws {
        guard let oldest = days.first, let end = cal.date(byAdding: .day, value: 1, to: begins(day(of: Date()))) else { return }
        let first = begins(oldest)
        let span = HKQuery.predicateForSamples(withStart: first, end: end)
        for (id, key, unit) in Self.sums + Self.avgs {
            let avg = Self.avgs.contains { $0.0 == id }
            let q = HKStatisticsCollectionQueryDescriptor(
                predicate: .quantitySample(type: HKQuantityType(id), predicate: span),
                options: avg ? .discreteAverage : .cumulativeSum, anchorDate: first, intervalComponents: DateComponents(day: 1))
            for s in try await q.result(for: store).statistics() {
                let v = avg ? s.averageQuantity()?.doubleValue(for: unit) : s.sumQuantity()?.doubleValue(for: unit)
                if let v, v > 0 { out[day(of: s.startDate), default: [:]][key] = v }
            }
        }
        let wq = HKStatisticsCollectionQueryDescriptor(
            predicate: .quantitySample(type: HKQuantityType(.bodyMass), predicate: span),
            options: .mostRecent, anchorDate: first, intervalComponents: DateComponents(day: 1))
        for s in try await wq.result(for: store).statistics() {
            if let v = s.mostRecentQuantity()?.doubleValue(for: .gramUnit(with: .kilo)) { out[day(of: s.startDate), default: [:]]["weight_kg"] = v }
        }
        try await nights(days, into: &out)
        try await workouts(span, into: &out)
    }

    private func nights(_ days: [Date], into out: inout [Date: [String: Any]]) async throws {
        guard let first = days.first, let from = cal.date(byAdding: .hour, value: -6, to: first) else { return }
        let q = HKSampleQueryDescriptor(
            predicates: [.categorySample(type: HKCategoryType(.sleepAnalysis), predicate: HKQuery.predicateForSamples(withStart: from, end: Date()))],
            sortDescriptors: [SortDescriptor(\.startDate)])
        let all = try await q.result(for: store)
        let asleep = HKCategoryValueSleepAnalysis.allAsleepValues.map(\.rawValue)
        for d in days {
            guard let lo = cal.date(byAdding: .hour, value: -6, to: d), let hi = cal.date(byAdding: .hour, value: 18, to: d) else { continue }
            let night = all.filter { $0.endDate > lo && $0.endDate <= hi }
            guard !night.isEmpty else { continue }
            func hours(_ vals: [Int]) -> Double { Self.union(night.filter { vals.contains($0.value) }) / 3600 }
            var s: [String: Any] = [:]
            let a = hours(asleep), b = hours([HKCategoryValueSleepAnalysis.inBed.rawValue])
            if a > 0 { s["asleep_h"] = a }
            if b > 0 { s["inbed_h"] = b }
            let stages: [(HKCategoryValueSleepAnalysis, String)] = [(.asleepDeep, "deep_h"), (.asleepCore, "core_h"), (.asleepREM, "rem_h"), (.awake, "awake_h")]
            for (v, k) in stages {
                let h = hours([v.rawValue])
                if h > 0 { s[k] = h }
            }
            let main = night.filter { asleep.contains($0.value) || $0.value == HKCategoryValueSleepAnalysis.inBed.rawValue }
            if let b0 = main.map(\.startDate).min(), let w0 = main.map(\.endDate).max() {
                s["bed"] = Self.hmF.string(from: b0)
                s["wake"] = Self.hmF.string(from: w0)
            }
            if s["asleep_h"] != nil || s["inbed_h"] != nil { out[d, default: [:]]["sleep"] = s }
        }
    }

    private static func union(_ xs: [HKCategorySample]) -> TimeInterval {
        var total: TimeInterval = 0, cur: (Date, Date)?
        for x in xs.sorted(by: { $0.startDate < $1.startDate }) {
            if let c = cur, x.startDate <= c.1 { cur = (c.0, max(c.1, x.endDate)) }
            else { if let c = cur { total += c.1.timeIntervalSince(c.0) }; cur = (x.startDate, x.endDate) }
        }
        if let c = cur { total += c.1.timeIntervalSince(c.0) }
        return total
    }

    private func workouts(_ span: NSPredicate, into out: inout [Date: [String: Any]]) async throws {
        let q = HKSampleQueryDescriptor(predicates: [.workout(span)], sortDescriptors: [SortDescriptor(\.startDate)])
        for w in try await q.result(for: store) {
            var x: [String: Any] = ["kind": Self.name(w.workoutActivityType), "at": Self.hmF.string(from: w.startDate),
                                    "minutes": w.duration / 60]
            if let k = w.statistics(for: HKQuantityType(.activeEnergyBurned))?.sumQuantity()?.doubleValue(for: .kilocalorie()) { x["kcal"] = k }
            if let m = w.statistics(for: HKQuantityType(.distanceWalkingRunning))?.sumQuantity()?.doubleValue(for: .meterUnit(with: .kilo)) { x["km"] = m }
            let d = day(of: w.startDate)
            var list = out[d]?["workouts"] as? [[String: Any]] ?? []
            if list.count < 12 { list.append(x) }
            out[d, default: [:]]["workouts"] = list
        }
    }

    private static func name(_ t: HKWorkoutActivityType) -> String {
        switch t {
        case .traditionalStrengthTraining: return "Strength training"
        case .functionalStrengthTraining: return "Functional strength"
        case .highIntensityIntervalTraining: return "HIIT"
        case .coreTraining: return "Core"
        case .walking: return "Walk"
        case .running: return "Run"
        case .cycling: return "Cycling"
        case .yoga: return "Yoga"
        case .swimming: return "Swim"
        case .elliptical: return "Elliptical"
        case .rowing: return "Rowing"
        case .stairClimbing, .stairs: return "Stairs"
        case .hiking: return "Hike"
        case .flexibility: return "Stretching"
        case .cooldown: return "Cooldown"
        case .badminton: return "Badminton"
        case .cricket: return "Cricket"
        case .soccer: return "Football"
        case .tennis: return "Tennis"
        case .mixedCardio: return "Cardio"
        default: return "Workout"
        }
    }

    private func motionDays(_ days: [Date], into out: inout [Date: [String: Any]]) async {
        guard CMPedometer.isStepCountingAvailable(), CMPedometer.authorizationStatus() == .authorized else { return }
        for d in days {
            guard let end = cal.date(byAdding: .day, value: 1, to: begins(d)) else { continue }
            let got: CMPedometerData? = await withCheckedContinuation { k in
                pedo.queryPedometerData(from: begins(d), to: min(end, Date())) { data, _ in k.resume(returning: data) }
            }
            guard let p = got else { continue }
            var x = out[d] ?? [:]
            if x["steps"] == nil, p.numberOfSteps.intValue > 0 { x["steps"] = p.numberOfSteps.intValue }
            if x["distance_km"] == nil, let m = p.distance?.doubleValue, m > 0 { x["distance_km"] = m / 1000 }
            if x["flights"] == nil, let f = p.floorsAscended?.intValue, f > 0 { x["flights"] = f }
            out[d] = x
        }
    }
}
