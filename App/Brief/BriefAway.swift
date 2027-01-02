import SwiftUI

struct BriefAwayCard: View {
    let inset: Bool
    @ObservedObject private var store = BriefStore.shared
    @ObservedObject private var link = MooLink.shared
    @State private var other = false
    @State private var time = Date()

    private var away: BriefAway { store.away }

    var body: some View {
        LivePanel(icon: "figure.walk", title: away.on ? "Away from the PC" : "Going out?", inset: inset) {
            if away.on, let t = away.sinceDate { Text("since \(BriefTime.clock(t))").font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit() }
        } content: {
            VStack(alignment: .leading, spacing: 0) {
                BriefSwitch(on: away.on) { on in
                    withAnimation(Live.still ? nil : Live.spring) {
                        other = false
                        store.setAway(on)
                    }
                }
                .padding(.top, 6)
                Text(line).font(.system(size: 15.5)).foregroundStyle(away.on ? Skin.ink : Skin.mut).monospacedDigit()
                    .fixedSize(horizontal: false, vertical: true)
                    .contentTransition(.opacity)
                    .padding(.top, 11)
                if away.on {
                    if away.waits, !link.on, store.paired { wake }
                    back
                }
            }
        }
    }

    private var line: String {
        let who = store.name
        if !store.awaySays.isEmpty { return store.awaySays }
        if !store.paired { return "Pair this phone with Moo in Setup, then \(who) can use the PC while you are out." }
        guard away.on else { return "Say so, and \(who) gets the whole PC and starts early." }
        if away.waits { return link.on ? "Telling \(who)…" : "The PC is off. \(who) starts once it is on." }
        if let w = store.working { return "\(who) is working since \(BriefTime.clock(w))." }
        return "The PC is free for \(who) now."
    }

    @ViewBuilder private var wake: some View {
        if link.view.button {
            V2Button("Turn the PC on", icon: "power", .dark) { Task { await link.wake() } }.padding(.top, 12)
        }
        if !link.view.note.isEmpty { Text(link.view.note).font(.system(size: 14)).foregroundStyle(Skin.mut).padding(.top, 8) }
    }

    private var back: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("Back at").font(.system(size: 14, weight: .medium)).foregroundStyle(Skin.mut)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    chip("Don't know", away.back.isEmpty && !other) { say("") }
                    ForEach(times, id: \.self) { t in chip(t, away.back == t && !other) { say(t) } }
                    chip("Other", other) {
                        time = BriefTime.today(away.back) ?? Date().addingTimeInterval(5400)
                        other = true
                    }
                }
            }
            .contentMargins(.horizontal, inset ? 16 : V2.side, for: .scrollContent)
            .padding(.horizontal, inset ? -16 : -V2.side)
            if other {
                DatePicker("Back at", selection: $time, displayedComponents: .hourAndMinute).datePickerStyle(.wheel).labelsHidden()
                    .frame(maxWidth: .infinity).frame(height: 130).clipped()
                    .transition(.opacity)
                    .task(id: time) {
                        try? await Task.sleep(nanoseconds: 900_000_000)
                        guard !Task.isCancelled, other else { return }
                        store.setAway(true, back: BriefTime.clock(time))
                    }
            }
        }
        .padding(.top, 16)
    }

    private var times: [String] {
        let half = 1800.0
        let next = Date(timeIntervalSince1970: ((Date().timeIntervalSince1970 + 900) / half).rounded(.up) * half)
        var t = [0.0, 3600, 7200].map { BriefTime.clock(next.addingTimeInterval($0)) }
        if !away.back.isEmpty, !t.contains(away.back) { t.insert(away.back, at: 0) }
        return t
    }

    private func say(_ t: String) {
        other = false
        store.setAway(true, back: t)
    }

    private func chip(_ t: String, _ on: Bool, _ act: @escaping () -> Void) -> some View {
        Button { V2.haptic(); withAnimation(Live.still ? nil : .snappy(duration: 0.2)) { act() } } label: {
            Text(t).font(.system(size: 15, weight: on ? .semibold : .regular)).monospacedDigit()
                .foregroundStyle(on ? Skin.page : Skin.ink)
                .padding(.horizontal, 14).frame(height: 40)
                .background(Pill().fill(on ? Skin.ink : Skin.soft2))
                .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

struct BriefSwitch: View {
    let on: Bool
    let set: (Bool) -> Void
    @State private var held: CGFloat?

    var body: some View {
        GeometryReader { g in
            let half: CGFloat = g.size.width / 2
            let at: CGFloat = held ?? (on ? 1 : 0)
            ZStack(alignment: .leading) {
                RoundedRectangle(cornerRadius: 15, style: .continuous).fill(Skin.soft2)
                RoundedRectangle(cornerRadius: 12, style: .continuous).fill(at > 0.5 ? Skin.ink : Skin.page)
                    .frame(width: half - 4, height: 46)
                    .offset(x: 4 + at * (half - 4))
                HStack(spacing: 0) {
                    word("At the PC", "desktopcomputer", at <= 0.5, Skin.ink)
                    word("Away", "figure.walk", at > 0.5, Skin.page)
                }
            }
            .contentShape(Rectangle())
            .onTapGesture { p in let to = p.x > half; if to != on { turn(to) } }
            .modifier(LiveTrace(at: { x in
                let to = min(max((x - half / 2) / half, 0), 1), was = held ?? (on ? 1 : 0)
                if (to > 0.5) != (was > 0.5) { V2.haptic() }
                held = to
            }, ended: {
                let to = (held ?? (on ? 1 : 0)) > 0.5
                withAnimation(Live.still ? nil : Live.spring) { held = nil }
                if to != on { turn(to) }
            }))
        }
        .frame(height: 54)
        .accessibilityElement()
        .accessibilityLabel("Away from the PC")
        .accessibilityValue(on ? "On" : "Off")
        .accessibilityAddTraits(.isButton)
        .accessibilityAction { turn(!on) }
    }

    private func turn(_ to: Bool) {
        Haptic.done()
        set(to)
    }

    private func word(_ t: String, _ icon: String, _ lit: Bool, _ ink: Color) -> some View {
        HStack(spacing: 7) {
            Image(systemName: icon).font(.system(size: 14, weight: .semibold))
            Text(t).font(.system(size: 16, weight: .semibold)).lineLimit(1)
        }
        .foregroundStyle(lit ? ink : Skin.mut)
        .frame(maxWidth: .infinity)
    }
}

struct BriefLeave: View {
    @ObservedObject private var store = BriefStore.shared
    @State private var here = false

    var body: some View {
        if store.known, here || !store.away.on {
            Button {
                Haptic.tap()
                here = true
                withAnimation(.snappy(duration: 0.2)) { store.setAway(!store.away.on) }
            } label: {
                HStack(spacing: 10) {
                    Image(systemName: store.away.on ? "checkmark.square.fill" : "square")
                        .font(.system(size: 20)).foregroundStyle(store.away.on ? Color.primary : Color.secondary.opacity(0.5))
                    Text("Let \(store.name) use the PC meanwhile").font(.system(size: 15)).foregroundStyle(Color.primary).lineLimit(1).minimumScaleFactor(0.8)
                    Spacer(minLength: 0)
                }
                .frame(minHeight: 32)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityAddTraits(store.away.on ? .isSelected : [])
        }
    }
}
