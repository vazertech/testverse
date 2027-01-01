import SwiftUI

struct RtMini: Equatable {
    enum Kind { case on, wait, night }
    var kind: Kind
    var tag: String
    var word: String
    var line: String
    var day: String
    var block: RBlock
    var on: RoutineOn?
    var fresh = false
    var link: String { fresh ? "updates" : "routine/" + day + "/" + block.id }
}

extension RoutineStore {
    private static func playTag(_ day: String, _ from: String) -> String { day + "|play|" + from }

    private func justPlaying(_ day: String, _ now: Date) -> RtMini? {
        guard let s = RoutinePlay.shared.fresh(now), RTime.today(s.from) == day else { return nil }
        let from = RTime.nowRel(s.from), at = RTime.clock(from)
        let b = RBlock(id: Routine.playID + "now", at: at, mins: Routine.playRoom, kind: "game", title: "Game")
        var o = RoutineOn(day: day, block: b, from: from, until: from + Routine.playRoom)
        o.open = "game"
        return RtMini(kind: .on, tag: Self.playTag(day, at), word: RtOnFace.word(o), line: b.title, day: day, block: b, on: o, fresh: true)
    }

    static let nightfall = 60

    func mini(_ now: Date = Date()) -> RtMini? {
        let day = RTime.today(now), cur = RTime.nowRel(now)
        if let b = blocks(day).first(where: { $0.id == "bed" }), cur >= b.start - Self.nightfall || sleepDelayed(now) != nil,
           answers(day)["bed"] == nil, !isOff(b, day), !ticked(day, b), let s = sleepNow(day, now) {
            let late = sleepDelayed(now)
            let by: Int = late.map { max(0, cur - RTime.rel($0.since)) } ?? 0
            let word: String = late != nil ? "Sleep delayed, " + Routine.span(by) : cur >= b.start ? "Time for bed" : "Bed at " + b.at
            return RtMini(kind: .night, tag: day + "|bed|" + (late != nil ? "late" : cur >= b.start ? "now" : "soon"), word: word,
                          line: Routine.span(s.left) + ", up at " + s.up, day: day, block: b)
        }
        if let b = waiting(now) { return RtMini(kind: .wait, tag: day + "|" + b.id + "|" + b.at, word: "Since " + b.at, line: b.bare, day: day, block: b) }
        let first = on(now).first
        if first?.open != "game", let m = justPlaying(day, now) { return m }
        guard let o = first else { return nil }
        return RtMini(kind: .on, tag: o.open == "game" ? Self.playTag(o.day, RTime.clock(o.from)) : o.tag, word: RtOnFace.word(o), line: o.title, day: o.day, block: o.block, on: o)
    }
}

struct RtMiniBar: View {
    var activity = false
    var gymPage = false
    var asleep: RtMini?
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var look = Look.shared
    @AppStorage(Nudge.dayKey) private var away = ""
    @State private var gone: RtMini?
    @State private var was: RoutineLate?

    private var tone: Color { Skin.v2 ? Skin.mut : look.accent.color }
    private var mark: Color { Skin.v2 ? Skin.ink : look.accent.color }

    private func shown(_ now: Date) -> RtMini? {
        guard let m = store.mini(now), m.tag != away else { return nil }
        if activity && !m.fresh && (Skin.v2 || m.kind != .night || store.sleepDelayed(now) != nil) { return nil }
        if gymPage && m.kind != .night { return nil }
        return m
    }

    var body: some View {
        TimelineView(.periodic(from: .now, by: 20)) { c in
            let m = gone == nil ? shown(c.date) : nil
            ZStack {
                if let g = gone { night(g).transition(.move(edge: .bottom).combined(with: .opacity)) } else if let m {
                    pill(m).transition(.move(edge: .bottom).combined(with: .opacity))
                }
            }
            .animation(.snappy(duration: 0.3), value: gone != nil ? "gone" : m?.tag ?? "")
            .onChange(of: m != nil || gone != nil, initial: true) { _, on in TabState.shared.pill("day", on) }
        }
        .onAppear { if let asleep { gone = asleep } }
        .onDisappear { TabState.shared.pill("day", false) }
    }

    private func pill(_ m: RtMini) -> some View {
        let due = m.kind == .wait || m.tag.hasSuffix("|late")
        return HStack(spacing: 10) {
            Button { open(m) } label: { text(m.word, m.line, due && !Skin.v2 ? .orange : tone) }.buttonStyle(.plain)
            switch m.kind {
            case .on: if let o = m.on { clock(o) }
            case .wait:
                button(store.step(m.day, m.block).title) { start(m) }
                Button { cancel(m) } label: {
                    Image(systemName: "xmark").font(.system(size: 14, weight: .semibold)).foregroundStyle(Color.secondary)
                        .frame(width: 46, height: 46).background(Circle().fill(RtFill.chip)).contentShape(Circle())
                }
                .buttonStyle(ToolPress()).accessibilityLabel("Cancel " + m.line)
            case .night: button("Going to bed") { bed(m) }
            }
        }
        .modifier(RtPill(tight: m.kind == .on))
        .modifier(NudgeSwipe { away = m.tag })
    }

    private func night(_ m: RtMini) -> some View {
        HStack(spacing: 10) {
            text("Good night", store.wakeTime(after: m.day).map { "Up at " + $0 } ?? "In bed", tone)
            button("Undo", strong: false) { undo(m) }
        }
        .modifier(RtPill(tight: false))
    }

    private func text(_ word: String, _ line: String, _ tone: Color) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(word).font(.system(size: 13, weight: .semibold)).monospacedDigit().foregroundStyle(tone)
            Text(line).font(.system(size: 16, weight: .medium)).monospacedDigit().foregroundStyle(Color.primary)
        }
        .lineLimit(1).minimumScaleFactor(0.8)
        .frame(maxWidth: .infinity, alignment: .leading)
        .contentShape(Rectangle())
    }

    private func button(_ title: String, strong: Bool = true, _ go: @escaping () -> Void) -> some View {
        Button(action: go) {
            Text(title).font(.subheadline.weight(.semibold)).lineLimit(1).fixedSize()
                .foregroundStyle(strong ? Skin.onMain : Color.primary)
                .padding(.horizontal, 18).frame(height: 46)
                .background(Pill().fill(strong ? Skin.main : RtFill.chip))
                .contentShape(Pill())
        }
        .buttonStyle(ToolPress())
    }

    private func clock(_ o: RoutineOn) -> some View {
        TimelineView(.periodic(from: .now, by: 1)) { c in
            let up = !o.open.isEmpty || o.long(c.date)
            ZStack {
                Circle().fill(Skin.v2 ? RtFill.chip : mark.opacity(0.13))
                if !up {
                    Circle().trim(from: 0, to: RtOnFace.part(o, c.date)).stroke(mark, style: StrokeStyle(lineWidth: 2.5, lineCap: .round))
                        .rotationEffect(.degrees(-90)).padding(1.25)
                }
                Text(LiveTimer.clock(up ? c.date.timeIntervalSince(o.start) : max(0, o.to.timeIntervalSince(c.date)), up: up))
                    .font(.system(size: 13, weight: .semibold)).monospacedDigit().foregroundStyle(mark)
                    .lineLimit(1).minimumScaleFactor(0.6).padding(.horizontal, 6)
            }
            .frame(width: 50, height: 50)
        }
    }

    private func open(_ m: RtMini) {
        Haptic.tap()
        MooRoute.open(m.link)
    }

    private func hush(_ m: RtMini) { Task { await RoutineSync.shared.hush(m.day, m.block.key) } }

    private func start(_ m: RtMini) { if !store.startNow(m.day, id: m.block.id) { open(m) } }

    private func cancel(_ m: RtMini) {
        Haptic.done()
        if store.drop(m.day, m.block) { store.askWhy(m.day, m.block) }
    }

    private func bed(_ m: RtMini) {
        was = store.dayData(RTime.add(m.day, 1)).late
        store.toBed(m.day, m.block, at: RTime.hhmm(rtMinutes(Date())))
        Haptic.done()
        hush(m)
        gone = m
        Task {
            try? await Task.sleep(nanoseconds: 8_000_000_000)
            if gone == m { gone = nil }
        }
    }

    private func undo(_ m: RtMini) {
        if let a = store.answers(m.day)["bed"] { store.undo(a) }
        if let was { store.lateStart(RTime.add(m.day, 1), was) }
        Haptic.tap()
        gone = nil
    }
}

private struct RtPill: ViewModifier {
    let tight: Bool
    func body(content: Content) -> some View {
        content
            .padding(.leading, 20).padding(.trailing, tight ? 7 : 9)
            .frame(height: 64)
            .background(Pill().fill(Nudge.card(Paper.card)).shadow(color: Color.black.opacity(0.16), radius: 18, x: 0, y: 8))
            .padding(.horizontal, 14)
    }
}
