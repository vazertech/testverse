import SwiftUI

struct V2Now: Equatable {
    var icon: String
    var title: String
    var word = ""
    var note = ""
    var from: Date?
    var to: Date?
    var waits = false
    var link: String
    var day = ""
    var block = ""

    @MainActor static func chip(_ now: Date, away: String, gymAway: String) -> V2Now? {
        if let s = GymBook.shared.live { return Nudge.gymTag(s) == gymAway ? at(now) : nil }
        guard let m = RoutineStore.shared.mini(now) else { return nil }
        let bar = TabState.shared, off = bar.gym && bar.lit == "health" && m.kind != .night
        return m.tag == away || off ? at(now) : nil
    }

    @MainActor static func at(_ now: Date) -> V2Now? {
        if let s = GymBook.shared.live {
            return V2Now(icon: "dumbbell.fill", title: "Workout", from: s.start, link: "gymlive")
        }
        guard let m = RoutineStore.shared.mini(now) else { return nil }
        var x = V2Now(icon: Routine.icon(m.block), title: m.line, link: m.link, day: m.day, block: m.block.id)
        switch m.kind {
        case .on:
            guard let o = m.on else { return nil }
            if !o.open.isEmpty || o.long(now) { x.from = o.start } else { x.to = o.to }
        case .wait:
            x.waits = true
        case .night:
            x.title = "Bed"
            x.note = m.line
            x.icon = "moon.fill"
            x.word = m.word.hasPrefix("Bed at ") ? m.block.at : "Bed"
            x.waits = !m.word.hasPrefix("Bed at ")
        }
        return x
    }

    func words(_ now: Date) -> String {
        if !word.isEmpty { return word }
        if waits { return title }
        if let to { return LiveTimer.clock(max(0, to.timeIntervalSince(now))) }
        return from.map { LiveTimer.clock(now.timeIntervalSince($0), up: true) } ?? title
    }

    var said: String { waits ? title + " waits" : word.isEmpty ? title + (to == nil ? ", so far" : ", left") : title + " at " + word }
}

struct V2NowChip: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var gym = GymBook.shared
    @ObservedObject private var play = RoutinePlay.shared
    @AppStorage(Nudge.dayKey) private var away = ""
    @AppStorage(Nudge.gymKey) private var gymAway = ""
    @Environment(\.topKind) private var kind

    var body: some View {
        TimelineView(.periodic(from: .now, by: 20)) { c in
            if let x = V2Now.chip(c.date, away: away, gymAway: gymAway) { button(x, c.date) }
        }
    }

    @ViewBuilder private func button(_ x: V2Now, _ now: Date) -> some View {
        if x.waits || !x.note.isEmpty, let b = block(x) {
            Menu { choices(x, b) } label: { face(x) }
                .accessibilityLabel(x.said)
        } else {
            Button { V2.haptic(); MooRoute.open(x.link) } label: { face(x) }
                .buttonStyle(PressStyle())
                .accessibilityLabel(x.said + ", " + x.words(now))
        }
    }

    private func block(_ x: V2Now) -> RBlock? { store.blocks(x.day).first { $0.id == x.block } }

    @ViewBuilder private func choices(_ x: V2Now, _ b: RBlock) -> some View {
        if b.id == "bed" {
            Section(x.note) {
                Button { goToBed(x, b) } label: { Label("Going to bed", systemImage: "moon.fill") }
            }
        } else {
            Button { if !store.startNow(x.day, id: b.id) { MooRoute.open(x.link) } } label: { Label(store.step(x.day, b).title, systemImage: "play") }
        }
        Button { MooRoute.open(x.link) } label: { Label("Open", systemImage: "arrow.up.forward.square") }
        if b.id != "bed" {
            Button(role: .destructive) { if store.drop(x.day, b) { store.askWhy(x.day, b) } } label: { Label("Cancel", systemImage: "xmark") }
        }
    }

    private func goToBed(_ x: V2Now, _ b: RBlock) {
        store.toBed(x.day, b, at: RTime.hhmm(rtMinutes(Date())))
        Haptic.done()
        Task { await RoutineSync.shared.hush(x.day, b.key) }
    }

    @ViewBuilder private func time(_ x: V2Now) -> some View {
        if x.from == nil && x.to == nil {
            Text(x.words(Date()))
        } else {
            TimelineView(.periodic(from: .now, by: 1)) { c in Text(x.words(c.date)) }
        }
    }

    private func face(_ x: V2Now) -> some View {
        let red = kind == .opened
        let ink: Color = x.waits ? (red ? .black : .white) : red ? .white : Skin.ink
        let ground: Color = x.waits ? (red ? .white : Skin.red) : red ? Color.white.opacity(0.2) : Skin.soft
        return HStack(spacing: 6) {
            Image(systemName: x.icon).font(.system(size: 13, weight: .semibold))
            time(x).font(.system(size: 15, weight: .semibold)).monospacedDigit().lineLimit(1)
        }
        .foregroundStyle(ink)
        .frame(maxWidth: 104)
        .fixedSize()
        .padding(.horizontal, 11)
        .frame(height: 40)
        .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(ground))
        .contentShape(Rectangle())
    }
}

struct V2NowFeed: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var gym = GymBook.shared
    @AppStorage(Nudge.dayKey) private var away = ""
    @AppStorage(Nudge.gymKey) private var gymAway = ""

    var body: some View {
        TimelineView(.periodic(from: .now, by: 20)) { c in
            let x = V2Now.chip(c.date, away: away, gymAway: gymAway)
            Color.clear.onChange(of: x, initial: true) { _, _ in Self.tell() }
        }
        .frame(width: 0, height: 0)
        .accessibilityHidden(true)
    }

    @MainActor static func tell() {
        guard Skin.v2, let web = TabState.shared.web else { return }
        var d: [String: Any] = [:]
        let keep = UserDefaults.standard
        if let x = V2Now.chip(Date(), away: keep.string(forKey: Nudge.dayKey) ?? "", gymAway: keep.string(forKey: Nudge.gymKey) ?? "") {
            d = ["title": x.title, "word": x.word, "waits": x.waits, "said": x.said, "open": x.link]
            if let from = x.from { d["from"] = from.timeIntervalSince1970 * 1000 }
            if let to = x.to { d["to"] = to.timeIntervalSince1970 * 1000 }
        }
        guard let data = try? JSONSerialization.data(withJSONObject: d), let json = String(data: data, encoding: .utf8) else { return }
        web.evaluateJavaScript("window.KV2 && window.KV2.now(\(json))", completionHandler: nil)
    }
}
