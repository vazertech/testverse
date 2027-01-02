import SwiftUI

struct BriefPage: View {
    @ObservedObject private var store = BriefStore.shared
    @ObservedObject private var link = MooLink.shared
    @State private var pick: String?
    private let low: Bool

    init(day: String? = nil, low: Bool = false) {
        _pick = State(initialValue: day)
        self.low = low
    }

    private var day: String { pick ?? store.today }
    private var inset: Bool { !Skin.v2 }

    var body: some View {
        VStack(spacing: 0) {
            top
            BriefStrip(days: store.strip, pick: day) { go($0) }
            ScrollView {
                VStack(spacing: 0) { page }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(.bottom, 64)
            }
            .id(day)
            .transition(.opacity)
            .defaultScrollAnchor(low ? .bottom : .top)
            .refreshable { await store.refresh(now: true) }
            .background(Skin.v2 ? Skin.page : Paper.page)
            .clipShape(TopBar.sheet)
            .ignoresSafeArea(.container, edges: .bottom)
        }
        .foregroundStyle(Skin.ink)
        .background {
            VStack(spacing: 0) {
                Rectangle().fill(Skin.top)
                Rectangle().fill(Skin.v2 ? Skin.page : Paper.page)
            }
            .ignoresSafeArea()
        }
        .environment(\.topKind, .opened)
        .v2HealthDigits()
        .task {
            if let d = store.ask { pick = d; store.ask = nil }
            BriefNote.allow()
            store.load()
            await store.refresh(now: true)
        }
        .task(id: day) { await store.show(day) }
        .onChange(of: store.ask) { _, d in
            guard let d else { return }
            go(d)
            store.ask = nil
        }
    }

    private func go(_ d: String) {
        guard d != day, BriefDay.valid(d) else { return }
        withAnimation(Live.still ? nil : .snappy(duration: 0.25)) { pick = d }
    }

    private func step(_ n: Int) {
        guard let i = store.strip.firstIndex(of: day), store.strip.indices.contains(i + n) else { return }
        V2.haptic()
        go(store.strip[i + n])
    }

    @ViewBuilder private var top: some View {
        if Skin.v2 {
            V2OpenedTop("Briefing", sub: BriefTime.long(day), back: close) { menu }
        } else {
            CardChatTop("Briefing", line: BriefTime.long(day), leading: close) { menu }
        }
    }

    private func close() { link.tab = "moo" }

    private var menu: some View {
        Menu {
            Button { Task { await store.refresh(now: true) } } label: { Label("Look for news", systemImage: "arrow.clockwise") }
            Toggle(isOn: Binding(get: { BriefNote.on }, set: { on in
                BriefNote.on = on
                if on { BriefNote.allow() }
            })) { Label("Notice at 22:00", systemImage: "bell") }
        } label: {
            if Skin.v2 { V2TopButton.face("ellipsis") } else { TopButton.face("ellipsis") }
        }
        .accessibilityLabel("More")
    }

    @ViewBuilder private var page: some View {
        if let d = store.days[day] {
            BriefHero(day: d, open: store.open(day), kept: kept).onSideSwipe { step($0) }
            VStack(spacing: inset ? 10 : Live.gap) {
                if day == store.today || store.away.on { BriefAwayCard(inset: inset) }
                let list = d.order
                let first = list.first { $0.kind == .needs && !store.marked.contains(day + "/" + $0.id) }?.id
                ForEach(list) { c in BriefCard(day: d, card: c, main: c.id == first) }
                if list.isEmpty { quiet(d) }
            }
            .padding(.horizontal, inset ? 12 : 0)
            .padding(.top, Skin.v2 ? Live.gap : 0)
            if !d.slots.isEmpty { BriefSlots(slots: d.slots) }
            if !d.sources.isEmpty { BriefSources(day: d) }
        } else {
            VStack(spacing: inset ? 10 : Live.gap) {
                if day == store.today || store.away.on { BriefAwayCard(inset: inset) }
                nothing
            }
            .padding(.horizontal, inset ? 12 : 0)
            .padding(.top, inset ? 14 : Live.gap)
        }
    }

    private var kept: String {
        guard store.trouble == .off, day == store.today else { return "" }
        guard let at = store.readAt else { return "The PC is off" }
        return "The PC is off, this is from \(Calendar.current.isDateInToday(at) ? BriefTime.clock(at) : BriefTime.weekday(Board.dayF.string(from: at)) + " " + BriefTime.clock(at))"
    }

    private func quiet(_ d: BriefDay) -> some View {
        V2Empty(title: d.unread.isEmpty ? "Nothing moved that day" : "Nothing in what could be read",
                text: d.unread.isEmpty ? "Everything was read, and there was nothing to tell." : "Not read: " + d.unread.map { d.source($0.id) }.joined(separator: ", ") + ".")
    }

    private var earlier: String? {
        store.strip.first { $0 < day && store.has($0) }
    }

    @ViewBuilder private var nothing: some View {
        let words = why
        VStack(alignment: .leading, spacing: 0) {
            V2Empty(title: words.title, text: words.text)
            if !store.paired {
                button("Open Setup", .red) { link.tab = "setup" }
            } else if store.index?.rows.contains(where: { $0.day == day }) == true, !store.gone.contains(day) {
                button("Try again", .red) { Task { await store.refresh(now: true); await store.show(day) } }
            } else if let e = earlier {
                button(e == BriefTime.add(store.today, -1) ? "Read yesterday's" : "Read \(BriefTime.long(e))", day == store.today ? .red : .gray) { go(e) }
            }
        }
    }

    private func button(_ t: String, _ tone: V2Button.Tone, _ act: @escaping () -> Void) -> some View {
        V2Button(t, tone, action: act).padding(.horizontal, V2.side)
    }

    private var why: (title: String, text: String) {
        if !store.paired { return ("No briefing yet", "It is written on your PC. Pair this phone with Moo once, and every day is kept here.") }
        if store.index?.rows.contains(where: { $0.day == day }) == true, !store.gone.contains(day) {
            return store.reading ? ("Getting it", "It is on its way from the PC.") : ("Not on this phone yet", "This day is on the PC, and the PC is off.")
        }
        guard day == store.today else { return ("No briefing for this day", "None was written.") }
        if store.trouble == .old { return ("No briefing yet", "Moo on the PC doesn't have it yet. It comes with her next update.") }
        if let w = store.working { return ("\(store.name) is on it", "Reading the day since \(BriefTime.clock(w)). It shows up here when it is done.") }
        if store.trouble == .off { return ("Not here yet", "The PC is off. Today's briefing comes once it is on again.") }
        let at = store.index?.next ?? ""
        return ("Not written yet", "It comes at \(at.isEmpty ? "22:00" : at), or earlier when you go out.")
    }
}

struct BriefStrip: View {
    let days: [String]
    let pick: String
    let go: (String) -> Void
    @ObservedObject private var store = BriefStore.shared
    @Namespace private var lit

    var body: some View {
        ScrollViewReader { r in
            ScrollView(.horizontal, showsIndicators: false) {
                LazyHStack(spacing: 2) { ForEach(days, id: \.self) { d in cell(d).id(d) } }
                    .padding(.horizontal, 14)
            }
            .frame(height: 66)
            .onAppear { r.scrollTo(pick) }
            .onChange(of: pick) { _, d in withAnimation(Live.still ? nil : .snappy(duration: 0.25)) { r.scrollTo(d) } }
        }
        .padding(.bottom, 10)
        .background(Skin.top)
    }

    private func cell(_ d: String) -> some View {
        let on = d == pick, has = store.has(d), open = store.open(d)
        return Button { V2.haptic(); go(d) } label: {
            VStack(spacing: 1) {
                Text(d == store.today ? "Today" : BriefTime.weekday(d)).font(.system(size: 12.5, weight: .medium)).opacity(on ? 1 : 0.75)
                Text(BriefTime.number(d)).font(.system(size: 20, weight: .semibold)).monospacedDigit()
                Circle().fill(open > 0 ? Skin.red : .clear).frame(width: 6, height: 6).padding(.top, 2)
            }
            .foregroundStyle(on ? Color.black : Color.white.opacity(has || d == store.today ? 1 : 0.42))
            .frame(width: 52, height: 64)
            .background {
                if on {
                    RoundedRectangle(cornerRadius: 14, style: .continuous).fill(.white).matchedGeometryEffect(id: "day", in: lit)
                }
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel((d == store.today ? "Today, " : "") + BriefTime.long(d))
        .accessibilityValue(!has ? "No briefing" : open == 0 ? "" : open == 1 ? "One needs you" : "\(open) need you")
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

private struct BriefHero: View {
    let day: BriefDay
    let open: Int
    let kept: String
    @ObservedObject private var store = BriefStore.shared

    private var ink: Color { Skin.v2 ? .white : Skin.ink }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 11) {
                ChiefFace(size: 38, dark: Skin.v2)
                VStack(alignment: .leading, spacing: 0) {
                    Text(who).font(.system(size: 15.5, weight: .semibold))
                    Text(line).font(.system(size: 14)).opacity(0.72).monospacedDigit()
                }
                .lineLimit(1)
            }
            if !day.opening.isEmpty {
                Text(day.opening).font(.system(size: 24, weight: .semibold)).kerning(-0.5).lineSpacing(1)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.top, 14)
            }
            if !day.unread.isEmpty { note("eye.slash.fill", "Not read: " + day.unread.map { day.source($0.id) }.joined(separator: ", ")) }
            if !kept.isEmpty { note("power", kept) }
        }
        .foregroundStyle(ink)
        .padding(.horizontal, Skin.v2 ? V2.side : 16)
        .padding(.top, Skin.v2 ? 8 : 18)
        .padding(.bottom, 20)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Skin.v2 ? Skin.top : .clear)
        .contentShape(Rectangle())
    }

    private var who: String { store.name }

    private var line: String {
        let at = BriefTime.clock(day.made), n = day.cards.count
        return [at.isEmpty ? "" : "Written \(at)", n == 0 ? "" : n == 1 ? "1 thing" : "\(n) things",
                open == 0 ? "" : open == 1 ? "1 needs you" : "\(open) need you"].filter { !$0.isEmpty }.joined(separator: " · ")
    }

    private func note(_ icon: String, _ text: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 8) {
            Image(systemName: icon).font(.system(size: 13, weight: .semibold)).accessibilityHidden(true)
            Text(text).font(.system(size: 15)).monospacedDigit().fixedSize(horizontal: false, vertical: true)
        }
        .opacity(0.8)
        .padding(.top, 12)
    }
}

private struct BriefSlots: View {
    let slots: [BriefDay.Slot]
    @State private var open = ""

    var body: some View {
        V2Section("Your work slots") {
            VStack(alignment: .leading, spacing: 22) { ForEach(slots) { s in slot(s) } }
                .padding(.horizontal, V2.side)
                .padding(.top, 6)
        }
    }

    private func slot(_ s: BriefDay.Slot) -> some View {
        VStack(alignment: .leading, spacing: 9) {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                if !s.at.isEmpty { Text(s.at).font(.system(size: 17, weight: .semibold)).monospacedDigit() }
                Text(Self.work(s.work)).font(.system(size: 15.5)).foregroundStyle(Skin.mut)
                Spacer(minLength: 8)
                if s.mins > 0 { Text("\(s.mins) min").font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit() }
            }
            .accessibilityElement(children: .combine)
            if s.items.contains(where: { $0.mins > 0 }) { bar(s) }
            ForEach(s.items) { i in row(i, key: "\(s.id)/\(i.id)") }
        }
    }

    private func bar(_ s: BriefDay.Slot) -> some View {
        let all = Double(max(s.mins, s.items.map(\.mins).reduce(0, +), 1))
        return GeometryReader { g in
            HStack(spacing: 3) {
                ForEach(s.items) { i in
                    Rectangle().fill(i.done ? Skin.ink : Live.rest).frame(width: max(CGFloat(Double(i.mins) / all) * g.size.width - 3, 3))
                }
            }
        }
        .frame(height: 8)
        .accessibilityHidden(true)
    }

    private func row(_ i: BriefDay.Item, key: String) -> some View {
        let more = !i.why.isEmpty
        return Button {
            guard more else { return }
            V2.haptic()
            withAnimation(Live.still ? nil : .snappy(duration: 0.2)) { open = open == key ? "" : key }
        } label: {
            HStack(alignment: .firstTextBaseline, spacing: 10) {
                Image(systemName: i.done ? "checkmark" : "circle.fill").font(.system(size: i.done ? 12 : 6, weight: .bold)).frame(width: 14)
                    .foregroundStyle(i.done ? Skin.ink : Skin.mut)
                    .accessibilityLabel(i.done ? "Done" : "Not done")
                VStack(alignment: .leading, spacing: 1) {
                    Text(i.title).font(.system(size: 16)).foregroundStyle(i.done ? Skin.mut : Skin.ink)
                    if !i.next.isEmpty, !i.done { Text(i.next).font(.system(size: 14.5)).foregroundStyle(Skin.mut) }
                    if open == key { Text(i.why).font(.system(size: 14.5)).foregroundStyle(Skin.ink).padding(.top, 3).transition(.opacity) }
                }
                .multilineTextAlignment(.leading)
                .fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 8)
                if i.mins > 0 { Text("\(i.mins) min").font(.system(size: 14.5)).foregroundStyle(Skin.mut).monospacedDigit() }
            }
            .frame(minHeight: 30)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityHint(more ? "Says why" : "")
    }

    private static func work(_ w: String) -> String {
        switch w {
        case "assigned": return "Assigned work"
        case "focus": return "Focus work"
        default: return w.prefix(1).uppercased() + w.dropFirst()
        }
    }
}

private struct BriefSources: View {
    let day: BriefDay

    var body: some View {
        V2Section("What was read", count: BriefTime.clock(day.made).isEmpty ? "" : "written \(BriefTime.clock(day.made))") {
            VStack(spacing: 0) { ForEach(day.sources) { s in row(s) } }.padding(.horizontal, V2.side)
        }
    }

    private func row(_ s: BriefDay.Source) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 11) {
            Image(systemName: s.ok ? BriefDay.icon(s.id) : "eye.slash.fill").font(.system(size: 13, weight: .semibold)).frame(width: 20).accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 1) {
                Text(day.source(s.id)).font(.system(size: 16))
                if !s.note.isEmpty { Text(s.note.prefix(1).uppercased() + s.note.dropFirst()).font(.system(size: 14)).foregroundStyle(Skin.mut) }
            }
            Spacer(minLength: 8)
            Text(s.ok ? s.at : "Not read").font(.system(size: 15, weight: s.ok ? .regular : .semibold)).foregroundStyle(s.ok ? Skin.mut : Skin.ink).monospacedDigit()
        }
        .padding(.vertical, 9)
        .accessibilityElement(children: .combine)
    }
}
