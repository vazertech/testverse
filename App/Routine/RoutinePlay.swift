import Foundation
import SwiftUI
import UIKit

@MainActor
final class RoutinePlay: ObservableObject {
    static let shared = RoutinePlay()
    struct Sitting: Codable, Equatable { var from: Date; var to: Date }
    @Published private(set) var sittings: [Sitting] = []
    private var asked = Date.distantPast
    private var heard = Date.distantPast
    private var tried = Date.distantPast

    var enabled: Bool {
        get { UserDefaults.standard.object(forKey: "routine.play") as? Bool ?? true }
        set { objectWillChange.send(); UserDefaults.standard.set(newValue, forKey: "routine.play"); asked = .distantPast }
    }

    func on(_ now: Date = Date()) -> Bool {
        guard enabled, let last = sittings.last else { return false }
        return now.timeIntervalSince(last.to) < Double(Routine.playGap) * 60
    }

    func fresh(_ now: Date = Date()) -> Sitting? {
        guard enabled, let s = sittings.last, now.timeIntervalSince(s.to) < 180,
              s.to.timeIntervalSince(s.from) < Double(Routine.playLeast) * 60 else { return nil }
        return s
    }

    func pcHere(_ now: Date = Date()) -> Bool { enabled && now.timeIntervalSince(heard) < 1800 }

    func over(_ to: Date) -> Bool {
        heard.timeIntervalSince(to) >= Double(Routine.playGap) * 60 || tried.timeIntervalSince(to) >= 1800
    }

    func look(_ now: Date = Date()) async {
        #if targetEnvironment(simulator)
        if Shots.on { return }
        #endif
        guard enabled, MooLink.shared.paired else { return }
        let front = UIApplication.shared.applicationState == .active && MooLink.shared.on
        let near = front || on(now) || RoutineStore.shared.gameNear(now)
        guard now.timeIntervalSince(asked) >= (near ? 55 : 290) else { return }
        asked = now
        let answer = await MooLink.shared.getJSON("/api/routine/games")
        tried = Date()
        guard let list = answer?["games"] as? [[String: Any]] else { return }
        heard = tried
        let got: [Sitting] = list.compactMap { x in
            guard let a = x["from"] as? NSNumber, let b = x["to"] as? NSNumber, b.doubleValue >= a.doubleValue else { return nil }
            return Sitting(from: Date(timeIntervalSince1970: a.doubleValue / 1000), to: Date(timeIntervalSince1970: b.doubleValue / 1000))
        }
        if got != sittings { sittings = got }
    }

    private static let offKey = "routine.play.off"
    func forget(_ day: String, _ id: String) {
        let was = UserDefaults.standard.stringArray(forKey: Self.offKey) ?? []
        UserDefaults.standard.set(Array((was + [day + "|" + id]).suffix(40)), forKey: Self.offKey)
    }
    func forgot(_ day: String, _ id: String) -> Bool { UserDefaults.standard.stringArray(forKey: Self.offKey)?.contains(day + "|" + id) == true }

    #if targetEnvironment(simulator)
    func pretend(_ s: [Sitting]) { sittings = s; heard = Date() }
    #endif
}

extension RoutineStore {
    private static let eventsMost = 12

    private func game(_ day: String) -> RBlock? { blocks(day).first { $0.kind == "game" && $0.of.isEmpty && !isOff($0, day) } }

    func gameNear(_ now: Date = Date()) -> Bool {
        let day = RTime.today(now), cur = RTime.nowRel(now)
        guard let b = game(day), answers(day)[b.key] == nil else { return false }
        return cur >= b.start - Routine.playEarly && cur < b.end + 60
    }

    func played(_ now: Date = Date()) {
        let day = RTime.today(now), play = RoutinePlay.shared
        guard play.enabled, !play.sittings.isEmpty else { return }
        let list: [(from: Int, to: Int)] = play.sittings.filter { RTime.today($0.from) == day && RTime.today($0.to) == day }
            .map { (from: RTime.nowRel($0.from), to: RTime.nowRel($0.to)) }
        var had: (from: Int, to: Int)?
        if let b = game(day) {
            let begun: Int? = startedAt(day, b).map { RTime.rel($0) }
            if let a = answers(day)[b.key] {
                let over: Int = dayData(day).finished?[b.id].map { RTime.rel($0) } ?? b.end
                if begun != nil || a.choice != Routine.cancelChoice(b.kind) { had = (from: min(b.start, begun ?? b.start), to: max(b.end, over)) }
            } else if let s = Routine.sitting(list, for: b, begun: begun, busy: lastBegun(day, but: b.key)) {
                had = s
                quietly { follow(day, b, s, now, moves: true) }
            }
        }
        for s in Routine.sittings(list, beside: had) { own(day, s, now) }
    }

    private func lastBegun(_ day: String, but key: String) -> Int {
        let main = blocks(day).filter { $0.key != key && $0.kind != "wake" && $0.kind != "bed" && !RoutinePlan.isSmall($0) && !isOff($0, day) }
        return main.compactMap { b -> Int? in startedAt(day, b).map { RTime.rel($0) } }.max() ?? 0
    }

    private func own(_ day: String, _ s: (from: Int, to: Int), _ now: Date) {
        let id = Routine.playID + RTime.clock(s.from).replacingOccurrences(of: ":", with: "")
        let free = lastBegun(day, but: id) <= s.from
        quietly {
            if !blocks(day).contains(where: { $0.id == id }) {
                guard !RoutinePlay.shared.forgot(day, id), (dayData(day).events ?? []).count < Self.eventsMost else { return }
                saveEvent(day, RoutineEvent(id: id, name: "Game", at: RTime.clock(s.from / 5 * 5), mins: Routine.playRoom, covers: []), told: false)
                if free, let b = blocks(day).first(where: { $0.id == id }) { length(day, b, Routine.playRoom, every: false) }
            }
            if let b = blocks(day).first(where: { $0.id == id }) { follow(day, b, s, now, moves: free) }
        }
    }

    private func follow(_ day: String, _ b: RBlock, _ s: (from: Int, to: Int), _ now: Date, moves: Bool) {
        guard answers(day)[b.key] == nil else { return }
        if startedAt(day, b) == nil {
            let early = s.from / 5 * 5
            if early < b.start {
                if b.start - early > Routine.playEarly && b.mins > Routine.playRoom { length(day, b, Routine.playRoom, every: false) }
                move(day, b, to: RTime.clock(early), every: false, push: true)
            }
            start(day, id: b.id, at: RTime.moment(day, RTime.clock(s.from)) ?? now)
        }
        guard let end = RTime.moment(day, RTime.clock(s.to)), RoutinePlay.shared.over(end), let x = blocks(day).first(where: { $0.id == b.id }), answers(day)[x.key] == nil else { return }
        let mins = max(5, (s.to - x.start + 4) / 5 * 5)
        if mins != x.mins {
            if moves { length(day, x, mins, every: false) } else if var e = (dayData(day).events ?? []).first(where: { $0.id == x.id }) {
                e.mins = mins
                saveEvent(day, e, told: false)
            }
        }
        finish(day, x, at: RTime.clock(s.to))
    }
}

struct RtPlayRow: View {
    @ObservedObject private var play = RoutinePlay.shared
    @ObservedObject private var keep = RoutineKeep.shared

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Toggle("Games follow my PC", isOn: Binding(get: { play.enabled }, set: { play.enabled = $0 })).tint(Skin.on)
            Text("A game on your PC goes into your day by itself, from when you start to when you stop. What comes after moves along."
                 + (play.enabled && !keep.allowed ? " With Kosmos closed, this needs Location set to Always." : ""))
                .font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }
}
