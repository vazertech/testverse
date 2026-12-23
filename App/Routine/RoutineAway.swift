import SwiftUI
import UIKit

extension RoutineStore {
    var gymPlace: Bool { settings.gymPlace != false && Places.shared.hasHome && Places.shared.always }

    private func gymBlock(_ day: String) -> RBlock? { blocks(day).first { $0.kind == "gym" && $0.of.isEmpty && !isOff($0, day) } }
    private func gymWaits(_ day: String, _ b: RBlock) -> Bool { answers(day)[b.key].map { $0.choice == "going" } ?? true }

    func isOut(_ day: String, _ now: Date = Date()) -> Bool {
        guard day == RTime.today(now), !gymCancelled(day), let a = dayData(day).away, a.back == nil else { return false }
        let n = RTime.nowRel(now) - RTime.rel(a.left)
        return n >= 0 && n < Routine.longest
    }

    func openEnd(_ day: String, _ b: RBlock, _ now: Date) -> String {
        if b.kind == "gym" { return isOut(day, now) ? "out" : "" }
        if b.kind == "game" { return day == RTime.today(now) && answers(day)[b.key] == nil && RoutinePlay.shared.on(now) ? "game" : "" }
        guard b.kind == "call", day == RTime.today(now), let c = dayData(day).call, c.back == nil, RoutineCalls.shared.since != nil else { return "" }
        return "call"
    }

    func neverLeft(_ day: String) -> Bool {
        gymPlace && dayData(day).away == nil && Places.shared.atHome == true && !GymBook.shared.doneToday && GymBook.shared.live == nil
    }

    func waitsHome(_ day: String, _ b: RBlock, _ now: Date) -> Int? {
        guard !Routine.fixed.contains(b.kind), isOut(day, now), let gym = gymBlock(day), gymWaits(day, gym),
              b.start > gym.start, b.start < gym.end + 65 else { return nil }
        return b.start + 65
    }

    func ringsAt(_ day: String, _ b: RBlock, _ now: Date) -> Int? {
        if let h = waitsHome(day, b, now) { return h }
        guard let h = dayData(day).held?[b.key].map({ RTime.rel($0) }), h > b.start else { return nil }
        return h
    }

    func nudges(_ now: Date = Date()) -> [(at: Date, title: String, body: String)] {
        let day = RTime.today(now)
        guard gymPlace, Places.shared.atHome == true, dayData(day).away == nil, let b = gymBlock(day), gymWaits(day, b), !ticked(day, b),
              !GymBook.shared.doneToday, GymBook.shared.live == nil else { return [] }
        let walls: [Int] = blocks(day).filter { Routine.fixed.contains($0.kind) && $0.start > b.start && !isOff($0, day) }.map { $0.start }
        let last = (walls.min() ?? 1440) - 60
        let edit = dayData(day).alarmChange(b)
        if let edit, edit.fire == nil { return [] }
        let earliest = edit?.fire ?? .distantPast
        let rings = b.ring && answers(day)[b.key] == nil
        var out: [(at: Date, title: String, body: String)] = []
        for m in Routine.nudges where m > 0 || !rings {
            let t = b.start + m
            guard t <= last, let at = RTime.moment(day, RTime.clock(t)), at >= earliest, at > now.addingTimeInterval(5) else { continue }
            out.append((at, m == 0 ? "Time for the gym" : "Still home", gymLine + ". Leave now and you're back by " + RTime.clock(t + b.mins) + "."))
        }
        return out
    }
    private var gymLine: String {
        let book = GymBook.shared
        guard book.onPlan else { return "Your workout" }
        return book.nextDay.name + ", about \(book.about(book.nextDay)) min"
    }

    func leftHome(_ now: Date = Date()) -> String? {
        let day = RTime.today(now), cur = RTime.nowRel(now), at = RTime.clock(cur)
        guard gymPlace, !isOut(day, now), let b = gymBlock(day), gymWaits(day, b), !GymBook.shared.doneToday,
              cur >= b.start - Routine.leave, cur < b.end else { return nil }
        let was: [String] = on(now).filter { $0.block.id != b.id }.map { $0.block.id }
        quietly {
            if answers(day)[b.key] == nil { start(day, id: b.id, at: now) }
            let ended = was.filter { dayData(day).finished?[$0] != nil }
            setAway(day, RoutineAway(left: at, ended: ended.isEmpty ? nil : ended), started: at)
        }
        return "Gym started " + at + ". It ends when you're back home."
    }

    func reachedGym(_ now: Date = Date()) {
        let day = RTime.today(now), cur = RTime.nowRel(now), at = RTime.clock(cur)
        guard settings.gymPlace != false, let b = gymBlock(day), gymWaits(day, b) else { return }
        if var a = dayData(day).away, a.back == nil {
            a.gym = true
            setAway(day, a)
            return
        }
        guard cur >= b.start - 60, cur < b.end else { return }
        quietly {
            if answers(day)[b.key] == nil { start(day, id: b.id, at: now) }
            if gymPlace { setAway(day, RoutineAway(left: at, gym: true), started: startedAt(day, b) ?? at) }
        }
    }

    func backHome(_ now: Date = Date(), seen: Bool = true) -> String? {
        let day = RTime.today(now)
        guard var a = dayData(day).away, a.back == nil else { return nil }
        let book = GymBook.shared, left = RTime.rel(a.left)
        guard let b = gymBlock(day), gymWaits(day, b) else {
            a.back = RTime.clock(RTime.nowRel(now))
            setAway(day, a)
            return nil
        }
        var cur = RTime.nowRel(now)
        if !seen {
            var likely = b.end
            if let t = book.live?.lastMove ?? book.finished.first?.end, RTime.today(t) == day { likely = max(likely, RTime.nowRel(t) + 30) }
            cur = max(left + 1, min(cur, likely))
        }
        let at = RTime.clock(cur), out = cur - left
        let trained = a.gym || book.doneToday || (book.live?.doneSets ?? 0) > 0
        a.back = at
        if !trained && out < Routine.errand {
            let ended = a.ended ?? []
            quietly {
                setAway(day, nil)
                unstart(day, b)
                for x in blocks(day) where ended.contains(x.id) {
                    if let said = answers(day)[x.key], said.choice == "done" { undo(said) }
                }
            }
            return nil
        }
        if !trained && Places.shared.places.contains(where: { $0.isGym }) {
            quietly { setAway(day, a); unstart(day, b) }
            return "Back home. Were you at the gym? Tap to say."
        }
        if let s = book.live { book.finish(at: s.lastMove) }
        quietly {
            setAway(day, a)
            settle(day, b, cur)
            finish(day, b, at: at)
        }
        let next = upcoming(now).map { " " + Self.head($0.title) + " at " + $0.at + "." } ?? ""
        return "Back home. Gym done, " + Routine.span(max(1, out)) + "." + next
    }
    static func head(_ title: String) -> String { title.components(separatedBy: " · ")[0] }

    private func settle(_ day: String, _ b: RBlock, _ cur: Int) {
        let walls: [Int] = blocks(day).filter { Routine.fixed.contains($0.kind) && $0.start >= cur && !isOff($0, day) }.map { $0.start }
        let wall = walls.min() ?? 1440, end = min((cur + Routine.settle + 4) / 5 * 5, wall)
        if end - b.start >= 5 && end != b.end { length(day, b, end - b.start, every: false) }
        let said = answers(day)
        guard let next = blocks(day).first(where: { $0.start >= b.end && $0.kind == "meal" && said[$0.key] == nil && !isOff($0, day) }),
              next.start > end, next.start < wall, next.start - end <= 90 else { return }
        move(day, next, to: RTime.clock(end), every: false, push: true)
    }

    func homeSaid(inside: Bool) {
        if inside { _ = backHome(seen: false) } else { _ = leftHome() }
        RoutineAlarms.shared.reschedule()
    }

    func callOn(_ since: Date, _ now: Date = Date()) {
        let day = RTime.today(now), cur = RTime.nowRel(now)
        guard RTime.today(since) == day, let b = blocks(day).first(where: { $0.kind == "call" && !isOff($0, day) }), answers(day)[b.key] == nil,
              dayData(day).finished?[b.id] == nil, RTime.nowRel(since) >= b.start - 15, cur < b.end else { return }
        quietly {
            if !begun(day, b) { start(day, id: b.id, at: since) }
            setCall(day, RoutineAway(left: dayData(day).call?.left ?? RTime.clock(RTime.nowRel(since))))
        }
    }

    func callOff(from: Date, _ now: Date = Date()) {
        let day = RTime.today(now), cur = RTime.nowRel(now), since = RTime.today(from) == day ? RTime.nowRel(from) : 0
        var c = dayData(day).call
        if c != nil && c?.back == nil { c?.back = RTime.clock(cur) }
        let due = toAnswer(now).filter { $0.kind != "call" && $0.start >= since - 30 }
        var held: [String: String] = [:]
        for (i, b) in due.enumerated() { held[b.key] = RTime.clock(cur + 1 + i * 5) }
        quietly {
            for b in due where cur - b.start > Routine.onTime && !(dayData(day).delays ?? []).contains(where: { $0.block == b.key }) {
                explain(day, b, reason: "call", note: "")
            }
            setCall(day, c, held: held)
        }
    }

    func closeCall(_ now: Date = Date()) {
        let day = RTime.today(now)
        guard let c = dayData(day).call, let back = c.back, RoutineCalls.shared.since == nil, RTime.nowRel(now) >= RTime.rel(back) + Routine.redial,
              let o = on(now).first(where: { $0.block.kind == "call" }) else { return }
        quietly {
            if RTime.rel(back) < o.block.start + Routine.redial {
                setCall(day, nil)
                unstart(day, o.block)
            } else { finish(day, o.block, at: back) }
        }
    }

    func callSoon(_ now: Date = Date()) -> Bool {
        let day = RTime.today(now), cur = RTime.nowRel(now)
        return RoutineCalls.shared.enabled && blocks(day).contains { $0.kind == "call" && !isOff($0, day) && cur >= $0.start - 30 && cur < $0.end + 45 }
    }
}

struct RtGymPlace: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var places = Places.shared
    @State private var picking = false

    private var on: Bool { store.settings.gymPlace != false }
    private func names(_ kind: String) -> String { places.places.filter { $0.kindID == kind }.map(\.name).joined(separator: ", ") }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 26) {
                Toggle("Go by where I am", isOn: Binding(get: { on }, set: { store.setGymPlace($0) }))
                    .font(.body.weight(.semibold)).tint(.green).rtCard(22)
                VStack(alignment: .leading, spacing: 18) {
                    step("iphone.radiowaves.left.and.right", "Still home at gym time", "Your phone vibrates every few minutes until you leave.")
                    step("figure.walk", "You leave home", "The gym is on from that moment. The shake and dinner wait.")
                    step("house.fill", "You're back home", "The gym is done. What's next starts 10 minutes later.")
                }
                .padding(.horizontal, 4)
                if on {
                    VStack(alignment: .leading, spacing: 12) {
                        RtHeading(text: "What it needs")
                        need("Home", names("home"), "Save it", "Where you leave from and come back to") { picking = true }
                        need("Gym", names("gym"), "Save it", "So another trip isn't taken for a workout") { picking = true }
                        need("Location set to Always", places.always ? "On" : "", "Turn on", "Tells Kosmos you left or arrived while it's closed") { places.askAlways() }
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20).padding(.top, 12).padding(.bottom, 24)
        }
        .background(Paper.page)
        .navigationTitle("Gym by location")
        .navigationBarTitleDisplayMode(.inline)
        .sheet(isPresented: $picking) { PlacePicker() }
    }

    private func step(_ icon: String, _ title: String, _ line: String) -> some View {
        HStack(alignment: .top, spacing: 14) {
            Image(systemName: icon).font(.subheadline.weight(.semibold)).frame(width: 40, height: 40).background(Circle().fill(RtFill.chip))
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.body.weight(.semibold))
                Text(line).font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
        .accessibilityElement(children: .combine)
    }

    private func need(_ title: String, _ have: String, _ button: String, _ why: String, _ go: @escaping () -> Void) -> some View {
        HStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.body)
                Text(have.isEmpty ? why : have).font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 8)
            if have.isEmpty { RtChip(title: button, on: true) { go() } } else {
                Image(systemName: "checkmark.circle.fill").font(.title3).foregroundStyle(Color.green).accessibilityLabel("Ready")
            }
        }
        .rtCard(20)
    }
}
