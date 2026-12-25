import Foundation
import SwiftUI

@MainActor
final class RoutinePlay: ObservableObject {
    static let shared = RoutinePlay()
    struct Sitting: Codable, Equatable { var from: Date; var to: Date }
    @Published private(set) var sittings: [Sitting] = []
    private var asked = Date.distantPast

    var enabled: Bool {
        get { UserDefaults.standard.object(forKey: "routine.play") as? Bool ?? true }
        set { objectWillChange.send(); UserDefaults.standard.set(newValue, forKey: "routine.play"); asked = .distantPast }
    }

    func on(_ now: Date = Date()) -> Bool {
        guard enabled, let last = sittings.last else { return false }
        return now.timeIntervalSince(last.to) < Double(Routine.playGap) * 60
    }

    func look(_ now: Date = Date()) async {
        #if targetEnvironment(simulator)
        if Shots.on { return }
        #endif
        guard enabled, MooLink.shared.paired else { return }
        let near = on(now) || RoutineStore.shared.gameNear(now)
        guard now.timeIntervalSince(asked) >= (near ? 55 : 290) else { return }
        asked = now
        guard let j = await MooLink.shared.getJSON("/api/routine/games"), let list = j["games"] as? [[String: Any]] else { return }
        let got: [Sitting] = list.compactMap { x in
            guard let a = x["from"] as? NSNumber, let b = x["to"] as? NSNumber, b.doubleValue >= a.doubleValue else { return nil }
            return Sitting(from: Date(timeIntervalSince1970: a.doubleValue / 1000), to: Date(timeIntervalSince1970: b.doubleValue / 1000))
        }
        if got != sittings { sittings = got }
    }

    #if targetEnvironment(simulator)
    func pretend(_ s: [Sitting]) { sittings = s }
    #endif
}

extension RoutineStore {
    private func game(_ day: String) -> RBlock? { blocks(day).first { $0.kind == "game" && $0.of.isEmpty && !isOff($0, day) } }

    func gameNear(_ now: Date = Date()) -> Bool {
        let day = RTime.today(now), cur = RTime.nowRel(now)
        guard let b = game(day), answers(day)[b.key] == nil else { return false }
        return cur >= b.start - Routine.playEarly && cur < b.end + 60
    }

    func played(_ now: Date = Date()) {
        let day = RTime.today(now), play = RoutinePlay.shared
        guard play.enabled, let b = game(day), answers(day)[b.key] == nil else { return }
        let list: [(from: Int, to: Int)] = play.sittings.filter { RTime.today($0.from) == day && RTime.today($0.to) == day }
            .map { (from: RTime.nowRel($0.from), to: RTime.nowRel($0.to)) }
        guard let s = Routine.sitting(list, for: b, begun: startedAt(day, b).map { RTime.rel($0) }) else { return }
        let at = RTime.clock(s.from)
        quietly {
            if startedAt(day, b) == nil {
                let early = s.from / 5 * 5
                if early < b.start { move(day, b, to: RTime.clock(early), every: false, push: true) }
                start(day, id: b.id, at: RTime.moment(day, at) ?? now)
            }
            guard !play.on(now), let x = game(day), answers(day)[x.key] == nil else { return }
            let mins = max(5, (s.to - x.start + 4) / 5 * 5)
            if mins != x.mins { length(day, x, mins, every: false) }
            finish(day, x, at: RTime.clock(s.to))
        }
    }
}

struct RtPlayRow: View {
    @ObservedObject private var play = RoutinePlay.shared

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Toggle("Game follows my PC", isOn: Binding(get: { play.enabled }, set: { play.enabled = $0 })).tint(Skin.on)
            Text("Starts and ends when you really play. What comes after moves along.")
                .font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }
}
