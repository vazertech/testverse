import SwiftUI

@MainActor
enum GymRoom {
    static func opens(_ day: String, _ b: RBlock) -> Bool {
        guard b.kind == "gym", day == RTime.today(), MooLink.shared.paired else { return false }
        let store = RoutineStore.shared
        return !store.isOff(b,day) && (store.answers(day)[b.key].map { $0.choice == "going" } ?? true) && store.phase(day, b) != .over
    }
}

struct RtGymCard: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var places = Places.shared
    @ObservedObject private var look = Look.shared
    @State private var sheet: String?

    private struct Named: Identifiable { let name: String; var id: String { name } }

    var body: some View {
        Group {
            if today(Date()) != nil {
                TimelineView(.periodic(from: .now, by: 20)) { c in
                    if let t = today(c.date) { card(t.day, t.b, c.date) }
                }
            }
        }
        .sheet(item: Binding(get: { sheet.map { Named(name: $0) } }, set: { sheet = $0?.name })) { s in opened(s.name) }
    }

    private func today(_ now: Date) -> (day: String, b: RBlock)? {
        let day = RTime.today(now)
        guard let b = store.blocks(day).first(where: { $0.kind == "gym" && $0.of.isEmpty }), !store.isOff(b, day) else { return nil }
        return (day, b)
    }

    private func card(_ day: String, _ b: RBlock, _ now: Date) -> some View {
        let a = store.answers(day)[b.key], on = store.onNow(day, b, now), told = on == nil && a != nil && a?.choice != "going"
        let tracked = store.dayData(day).away != nil || (store.gymPlace && !told)
        return VStack(alignment: .leading, spacing: 16) {
            Group {
                if let on { RtOnFace(on: on, compact: true, lined: !tracked) } else if told, let a { answered(day, b, a) } else { waits(day, b, now) }
            }
            .contentShape(Rectangle())
            .onTapGesture { if told { sheet = "seen" } }
            .overlay(alignment: .topTrailing) {
                if !told { menu(day, b, on) } else {
                    Image(systemName: "chevron.right").font(.system(size: 14, weight: .semibold)).foregroundStyle(.tertiary)
                }
            }
            if tracked { track(day, b) }
            buttons(day, b, on, told, now)
        }
        .gymCard(16, radius: 18)
    }

    private func answered(_ day: String, _ b: RBlock, _ a: RoutineAnswer) -> some View {
        let w = RtDone.word(a, b)
        return RtNowTop(word: "Today", tone: Color.secondary, title: w.text, sub: store.ranLine(day, b) ?? "")
    }

    private func waits(_ day: String, _ b: RBlock, _ now: Date) -> some View {
        let to = b.start - RTime.nowRel(now), over = store.phase(day, b, now) == .over
        let word: String = over ? "Not answered" : to > 90 ? "Today" : to > 0 ? "In " + Routine.span(to) : to > -10 ? "Time to go" : Routine.span(-to) + " late"
        let sub: String = over ? "It was " + b.at + " to " + b.endClock : store.gymPlace ? "Starts by itself when you leave home, until " + b.endClock + "." : "Until " + b.endClock
        return RtNowTop(word: word, tone: over || to <= -10 ? Color.orange : to <= 0 ? look.accent.color : Color.secondary, title: "Gym", time: over ? "" : b.at, sub: sub)
    }

    private func track(_ day: String, _ b: RBlock) -> some View {
        let w = store.dayData(day).away, out = w != nil, there = w?.gym == true || (out && places.atGym), back = w?.back != nil
        return HStack(alignment: .top, spacing: 0) {
            stop("house.fill", out ? "Left " + (w?.left ?? "") : "Home", on: true, line: nil)
            stop("dumbbell.fill", there ? "At the gym" : "Gym", on: there, line: out)
            stop("house.fill", back ? "Back " + (w?.back ?? "") : "Back home", on: back, line: back)
        }
        .padding(.top, 2)
    }

    private func stop(_ icon: String, _ text: String, on: Bool, line: Bool?) -> some View {
        let tone = look.accent.color
        return VStack(spacing: 7) {
            Image(systemName: icon).font(.system(size: 13, weight: .semibold))
                .foregroundStyle(on ? Color.white : Color.secondary)
                .frame(width: 34, height: 34)
                .background(Circle().fill(on ? tone : GymLook.well))
                .frame(maxWidth: .infinity)
                .background(alignment: .leading) {
                    if let line {
                        GeometryReader { g in
                            Capsule().fill(line ? tone : GymLook.well).frame(width: max(0, g.size.width - 46), height: 3)
                                .position(x: 0, y: g.size.height / 2)
                        }
                    }
                }
            Text(text).font(.footnote.monospacedDigit()).foregroundStyle(on ? Color.primary : Color.secondary).lineLimit(1).minimumScaleFactor(0.8)
        }
        .accessibilityElement(children: .combine)
    }

    @ViewBuilder private func buttons(_ day: String, _ b: RBlock, _ on: RoutineOn?, _ told: Bool, _ now: Date) -> some View {
        if let on {
            if on.over(now) {
                RtDuo {
                    RtButton(title: "Done") { done(day, b) }
                    if store.canAdd(on) { RtButton(title: "+15 min", strong: false) { store.more(day, id: b.id) } }
                }
            }
        } else if !told {
            if store.phase(day, b, now) == .over { RtButton(title: "Answer") { sheet = "seen" } } else if b.start - RTime.nowRel(now) <= 60 {
                RtDuo {
                    RtButton(title: "Going") { go(day, b) }
                    RtButton(title: "Not now", strong: false) {
                        if b.start <= RTime.nowRel() { store.stop(day, id: b.id); hush(day, b) }
                        sheet = "why"
                    }
                }
            }
        }
    }

    private func menu(_ day: String, _ b: RBlock, _ on: RoutineOn?) -> some View {
        Menu {
            Button { sheet = "edit" } label: { Label("Edit", systemImage: "pencil") }
            if let on {
                if !on.over() { Button { done(day, b) } label: { Label("End it now", systemImage: "stop.fill") } }
                Button { store.unstart(day, b); Haptic.tap() } label: { Label("Not started yet", systemImage: "arrow.uturn.backward") }
            } else {
                if b.start - RTime.nowRel() > 60 { Button { go(day, b) } label: { Label("Going now", systemImage: "figure.walk") } }
                Button { sheet = "why" } label: { Label("Another time", systemImage: "clock") }
                Button(role: .destructive) { sheet = "cancel" } label: { Label("Cancel it", systemImage: "xmark") }
            }
            Button { sheet = "place" } label: { Label("Gym by location", systemImage: "location") }
        } label: {
            Image(systemName: "ellipsis").font(.body.weight(.semibold)).foregroundStyle(Color.secondary).frame(width: 40, height: 20, alignment: .trailing)
                .contentShape(Rectangle().inset(by: -10))
        }
        .tint(Color.secondary)
        .accessibilityLabel("More")
    }

    private func hush(_ day: String, _ b: RBlock) { Task { await RoutineSync.shared.hush(day, b.key) } }

    private func go(_ day: String, _ b: RBlock) {
        withAnimation { store.start(day, id: b.id) }
        Haptic.done()
        hush(day, b)
    }

    private func done(_ day: String, _ b: RBlock) { if !store.doneNow(day, id: b.id) { sheet = "seen" } }

    @ViewBuilder private func opened(_ name: String) -> some View {
        if let t = today(Date()) {
            let day = t.day, b = t.b
            if name == "seen" { BlockSheet(day: day, block: b).presentationDragIndicator(.visible) } else {
                NavigationStack {
                    if name == "edit" { RtEdit(day: day, block: b) { sheet = nil } } else if name == "why" { RtWhy(day: day, block: b) { sheet = nil } } else if name == "place" { RtGymPlace() } else {
                        RtCancel(day: day, block: b) { sheet = nil }
                    }
                }
                .presentationDragIndicator(.visible)
            }
        }
    }
}
