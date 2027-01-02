import Foundation
import SwiftUI

struct WorkBoard {
    static let ahead = 14
    let day: String
    let at: Int
    let slots: [WorkSlot]
    let laid: [String: WorkRule.Laid]

    func items(_ tag: String) -> [String] {
        guard let s = slots.first(where: { $0.id == tag }) else { return [] }
        return laid[s.work]?.each[tag] ?? []
    }
}

struct WorkOffer: Identifiable, Equatable {
    var title: String
    var pulse: String?
    var line = ""
    var ref: String?
    var id: String { pulse ?? ref ?? title }

    static let today = "On today's list"
    static func from(_ kind: String, _ all: [WorkOffer]) -> String {
        if all.allSatisfy({ $0.line == today }) { return today }
        return kind == "assigned" ? "Open on Pulse" : "Your to-dos"
    }
}

@MainActor
extension RoutineStore {
    var work: [WorkItem] { saved.work ?? [] }
    func item(_ id: String) -> WorkItem? { work.first { $0.id == id } }

    func workSlots(_ day: String, all: Bool = false) -> [WorkSlot] {
        let list = blocks(day), today = RTime.today(), said = answers(day), d = dayData(day), p = plan(day)
        return list.filter { $0.kind == "work" && !$0.work.isEmpty && $0.of.isEmpty }.compactMap { b in
            let a = said[b.key], pieces = list.filter { $0.key == b.key }, last = pieces.last ?? b
            let began = pieces.contains { startedAt(day, $0) != nil }, late = startedAt(day, last)
            if !all {
                if day < today || p.isOff(b) || a.map({ $0.choice != "going" }) == true || d.details?[b.key]?.instead.isEmpty == false { return nil }
                let another = late.map { begunAfter(day, last, RTime.rel($0), in: p) != nil } ?? false
                if day == today, d.finished?[last.id] != nil || another || (late == nil && missed(day, b)) { return nil }
            }
            let weekly = type(day) == "sunday" && b.key == "team" && d.works?[b.key] == nil
            let own = RtNextRule.asks(b, cur: 0) || weekly
            return WorkSlot(day: day, key: b.key, at: b.at, mins: pieces.map(\.mins).reduce(0, +), work: b.work,
                            fixed: own || began || a != nil || day < today)
        }
    }

    func workPiece(_ day: String, _ id: String) -> RBlock? {
        let list = blocks(day)
        guard let b = list.first(where: { $0.id == id }) ?? list.first(where: { $0.key == id }) else { return nil }
        let pieces = list.filter { $0.key == b.key }
        guard pieces.count > 1 else { return b }
        return pieces.first { onNow(day, $0) != nil } ?? pieces.first { dayData(day).finished?[$0.id] == nil } ?? b
    }

    var workBoard: WorkBoard {
        let today = RTime.today(), cur = RTime.nowRel()
        if let b = board, b.day == today, b.at == cur { return b }
        let slots = (0..<WorkBoard.ahead).flatMap { workSlots(RTime.add(today, $0)) }
        let made = WorkBoard(day: today, at: cur, slots: slots, laid: Dictionary(uniqueKeysWithValues: WorkRule.kinds.map { ($0, WorkRule.lay($0, work, slots)) }))
        board = made
        return made
    }

    func carried(_ tag: String) -> [WorkItem] {
        let l = work
        return workBoard.items(tag).compactMap { id in l.first { $0.id == id } }
    }
    func doneIn(_ tag: String) -> [WorkItem] { work.filter { $0.done == tag } }
    func nextSlot(_ work: String, after tag: String) -> WorkSlot? {
        let mine = workBoard.slots.filter { $0.work == work }
        guard let i = mine.firstIndex(where: { $0.id == tag }) else {
            let now = WorkRule.day(tag)
            return mine.first { $0.day >= now && $0.id != tag }
        }
        return i + 1 < mine.count ? mine[i + 1] : nil
    }

    func plannedWork(_ day: String) -> [String: String] {
        var d = dayData(day)
        d.works = nil
        let list = RoutinePlan(day: day, type: type(day), settings: settings, data: d, gymCancelled: gymCancelled(day)).blocks()
        return Dictionary(list.filter { $0.kind == "work" }.map { ($0.key, $0.work) }, uniquingKeysWith: { a, _ in a })
    }

    func plannedNote(_ day: String, _ b: RBlock) -> String {
        guard b.kind == "work", !work.isEmpty else { return "" }
        let tag = WorkRule.tag(day, b.key)
        return Self.note(doneIn(tag) + carried(tag))
    }
    func workSaid(_ day: String, _ b: RBlock) -> String? {
        guard b.kind == "work", detail(day, b).note.isEmpty else { return nil }
        let did = doneIn(WorkRule.tag(day, b.key))
        return did.isEmpty ? wasUp(day, b).map { Self.note([$0]) } : Self.note(did)
    }
    private func wasUp(_ day: String, _ b: RBlock) -> WorkItem? {
        let tag = WorkRule.tag(day, b.key)
        guard day == RTime.today(), let s = workSlots(day, all: true).first(where: { $0.id == tag }) else { return nil }
        let l = work.filter { $0.pin == nil || $0.pin == tag }
        guard let id = WorkRule.lay(b.work, l, [s]).each[tag]?.first else { return nil }
        return l.first { $0.id == id }
    }
    func aboutWork(_ day: String, _ b: RBlock) -> String {
        b.kind == "work" && answers(day)[b.key] == nil ? RtNextRule.parts(noteOn(day, b)).joined(separator: ", ") : ""
    }
    private static func note(_ items: [WorkItem]) -> String {
        var out: [String] = [], size = 0
        for t in items.map({ RtInputsRule.short($0.title) }) where !out.contains(t) {
            size += t.count + RtInputsRule.sep.count
            if size > RtNextRule.room { break }
            out.append(t)
        }
        return RtInputsRule.join(out, "")
    }
    private func retell(_ tag: String) {
        let day = WorkRule.day(tag), key = String(tag.dropFirst(day.count + 1))
        guard let a = answers(day)[key], a.choice == "done", let b = blocks(day).first(where: { $0.id == key }), ours(a.note) else { return }
        quietly {
            answer(day, b, "done", project: a.project, rating: a.rating, items: a.items, note: Self.note(doneIn(tag)), at: a.at, reason: a.reason ?? "", filed: true)
        }
    }

    private func ours(_ note: String) -> Bool {
        let names = Set(work.map { RtInputsRule.short($0.title) })
        return RtNextRule.parts(note).allSatisfy { names.contains($0) }
    }

    private static func clean(_ t: String) -> String {
        String(t.replacingOccurrences(of: "\n", with: " ").trimmingCharacters(in: .whitespacesAndNewlines).prefix(200))
    }

    @discardableResult func addWork(_ title: String, _ kind: String, from day: String, tag: String? = nil, pulse: String? = nil, line: String? = nil, mins: Int? = nil) -> String? {
        let t = Self.clean(title)
        guard !t.isEmpty else { return nil }
        var new = WorkItem(title: t, work: kind, from: day, mins: mins, pulse: pulse, line: line)
        let over = tag.map { x in !workBoard.slots.contains { $0.id == x } } ?? false
        if over, let tag, WorkRule.day(tag) <= RTime.today() { new.done = tag } else { new.pin = tag }
        if new.done == nil, let tag { stay(tag) }
        if let old = work.first(where: { $0.done == nil && ((pulse != nil && $0.pulse == pulse) || (line != nil && $0.line == line)) }) {
            changeWork(old.id) { $0.work = kind; $0.pin = tag; $0.after = nil }
            return old.id
        }
        setWork { $0.append(new) }
        if let d = new.done { retell(d) }
        return new.id
    }
    private func stay(_ tag: String) {
        let b = workBoard
        guard let s = b.slots.first(where: { $0.id == tag }), let up = b.items(tag).first, let i = item(up), i.pin != tag,
              b.slots.first(where: { $0.work == s.work && b.items($0.id).contains(up) })?.id == tag else { return }
        changeWork(up) { $0.pin = tag }
    }

    func changeWork(_ id: String, _ fn: (inout WorkItem) -> Void) {
        setWork { l in if let i = l.firstIndex(where: { $0.id == id }) { fn(&l[i]) } }
    }

    func setDone(_ id: String, _ on: Bool, in tag: String = "") {
        guard let i = item(id) else { return }
        let at = on ? spot(i.work, tag) : i.done ?? tag
        changeWork(id) { $0.done = on ? at : nil }
        retell(at)
        if let r = i.line?.split(separator: ":", maxSplits: 1).map(String.init), r.count == 2, PulseKey.ready { PulseStore.shared.tick(r[0], r[1], on) }
    }
    private func spot(_ kind: String, _ tag: String) -> String {
        let today = RTime.today(), day = WorkRule.day(tag), key = String(tag.dropFirst(day.count + 1))
        if !key.isEmpty {
            guard let b = workPiece(day, key) else { return tag }
            if day < today || (day == today && (b.start <= RTime.nowRel() || startedAt(day, b) != nil)) { return tag }
        }
        let on = on().first { $0.day == today && $0.block.kind == "work" && $0.block.work == kind && $0.instead.isEmpty }
        return WorkRule.tag(today, on?.block.key ?? "")
    }
    func doneToday(_ kind: String) -> [WorkItem] {
        let today = RTime.today()
        return work.filter { i in i.work == kind && i.done.map { WorkRule.day($0) == today } == true }
    }

    func later(_ id: String, _ tag: String) { changeWork(id) { $0.pin = nil; $0.after = tag } }

    func first(_ id: String, _ tag: String) {
        setWork { l in
            guard let i = l.firstIndex(where: { $0.id == id }) else { return }
            var x = l.remove(at: i)
            x.pin = tag; x.after = nil
            l.insert(x, at: 0)
        }
    }

    func turnWork(_ id: String, _ kind: String) { changeWork(id) { $0.work = kind; $0.pin = nil; $0.after = nil } }
    func dropWork(_ id: String) { setWork { $0.removeAll { $0.id == id } } }

    func offers(_ kind: String, made: [WorkOffer]? = nil) -> [WorkOffer] {
        let pulse = PulseStore.shared
        var all: [WorkOffer] = made ?? []
        if made == nil {
            let today = (pulse.lists?.today ?? []).filter { !$0.done }.map { WorkOffer(title: $0.text, line: WorkOffer.today, ref: "today:" + $0.id) }
            if kind == "assigned" {
                let open = (pulse.stats?.mine ?? []).filter { PulseStates.open($0.state) }
                let first = open.filter { $0.overdue || $0.hot }, rest = open.filter { !($0.overdue || $0.hot) }
                all = (first + rest).map { i in
                    WorkOffer(title: i.title, pulse: i.key, line: [i.key, i.overdue ? "late" : i.hot ? i.priority : ""].filter { !$0.isEmpty }.joined(separator: ", "))
                }
            } else if kind == "mixed" {
                all = (pulse.lists?.todos ?? []).filter { !$0.done }.map { WorkOffer(title: $0.text, ref: "todo:" + $0.id) }
            }
            all += today
        }
        let old = RTime.add(RTime.today(), -7)
        let mine = work.filter { $0.done.map { WorkRule.day($0) >= old } ?? true }
        let keys = Set(mine.compactMap(\.pulse)), names = Set(mine.map { RtInputsRule.short($0.title) })
        var seen = Set<String>()
        return all.filter { o in
            let n = RtInputsRule.short(o.title)
            return !n.isEmpty && !names.contains(n) && !(o.pulse.map { keys.contains($0) } ?? false) && seen.insert(n).inserted
        }
    }

    func tidy(_ s: PulseStats) {
        guard !s.mine.isEmpty, s.mine.count >= s.mineTotal, work.contains(where: { $0.pulse != nil }) else { return }
        let mine = Set(s.mine.filter { PulseStates.open($0.state) }.map(\.key)), others = Set(s.open.filter { PulseStates.open($0.state) }.map(\.key))
        let still = Set(s.mine.map(\.key)), all = s.open.count >= s.openTotal
        let out = WorkRule.tag(RTime.today(), WorkRule.pulse)
        setWork { l in
            for n in l.indices where Self.closed(l[n]) {
                if let p = l[n].pulse, mine.contains(p) { l[n].done = nil }
            }
            l.removeAll { i in i.done == nil && i.pulse.map { !mine.contains($0) && others.contains($0) } == true }
            for n in l.indices where l[n].done == nil {
                if let p = l[n].pulse, !mine.contains(p), all || still.contains(p) { l[n].done = out }
            }
        }
    }

    private static func closed(_ i: WorkItem) -> Bool { i.done?.hasSuffix("|" + WorkRule.pulse) == true }

    func tidy(_ s: PulseLists) {
        guard work.contains(where: { $0.line != nil }) else { return }
        let all = s.today.map { ("today:" + $0.id, $0.done) } + s.todos.map { ("todo:" + $0.id, $0.done) }
        let did = Dictionary(all, uniquingKeysWith: { a, _ in a }), out = WorkRule.tag(RTime.today(), WorkRule.pulse)
        setWork { l in
            for n in l.indices {
                guard let r = l[n].line, let on = did[r] else { continue }
                if on, l[n].done == nil { l[n].done = out } else if !on, Self.closed(l[n]) { l[n].done = nil }
            }
        }
    }

    func hours(_ kind: String, made: [String: [WorkOffer]]? = nil) -> Int {
        let l = work, mine = l.filter { $0.work == kind && $0.done == nil }.map { WorkRule.need($0, l) }.reduce(0, +)
        guard kind == "assigned" || kind == "mixed" else { return mine }
        let all = made.map { offers(kind, made: $0[kind] ?? []) } ?? offers(kind)
        return mine + all.filter { $0.line != WorkOffer.today }.count * WorkRule.guess(kind, l)
    }

    func clear(_ kind: String, made: [String: [WorkOffer]]? = nil) -> WorkSlot? {
        var left = hours(kind, made: made), last: WorkSlot?
        for s in workBoard.slots where s.work == kind {
            if left <= 0 { break }
            left -= s.mins
            last = s
        }
        return left <= 0 ? last : nil
    }

    func needs(_ day: String, made: [String: [WorkOffer]]? = nil) -> [String: Int] {
        let before = workBoard.slots.filter { $0.day < day }
        return Dictionary(uniqueKeysWithValues: WorkRule.kinds.map { k in
            (k, max(0, hours(k, made: made) - before.filter { $0.work == k }.map(\.mins).reduce(0, +)))
        })
    }
}
