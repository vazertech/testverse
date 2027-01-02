import SwiftUI

struct GymLearnItem: Hashable {
    let lib: String
    let part: String
    var goal: GymEx?
}

struct GymLearn: Identifiable {
    let id = UUID()
    let title: String
    let note: String
    let items: [GymLearnItem]
    var start = 0
    var today: ((Int, GymLift) -> Void)?
}

struct GymTyping: Identifiable {
    let id = UUID()
    let ex: Int
    let set: Int
    let kg: Bool
}

struct GymWeighing: Identifiable {
    let id = UUID()
    let lib: String
    let name: String
    let reps: Int
    let ex: Int?
}

struct GymRoundFace: View {
    let icon: String
    var body: some View {
        Image(systemName: icon).font(.system(size: 17, weight: .semibold)).foregroundStyle(Color.white)
            .frame(width: 44, height: 44).background(Circle().fill(GymLook.dark2))
    }
}

struct GymRoundButton: View {
    let icon: String
    let label: String
    let action: () -> Void
    var body: some View {
        Button {
            Haptic.tap()
            action()
        } label: { GymRoundFace(icon: icon) }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
    }
}

struct GymWindowTop<Note: View, Items: View>: View {
    let icon: String
    let label: String
    let title: String
    let back: () -> Void
    let note: Note
    let items: Items
    private var onTitle: (() -> Void)?

    init(icon: String, label: String, title: String, back: @escaping () -> Void,
         @ViewBuilder note: () -> Note, @ViewBuilder menu: () -> Items) {
        self.icon = icon
        self.label = label
        self.title = title
        self.back = back
        self.note = note()
        self.items = menu()
    }

    func titleTap(_ f: (() -> Void)?) -> Self {
        var c = self
        c.onTitle = f
        return c
    }

    var body: some View {
        HStack(spacing: 10) {
            GymRoundButton(icon: icon, label: label, action: back)
            Spacer(minLength: 4)
            Button {
                Haptic.tap()
                onTitle?()
            } label: {
                VStack(spacing: 2) {
                    HStack(spacing: 4) {
                        Text(title).font(.system(size: 17, weight: .semibold)).foregroundStyle(Color.white).lineLimit(1)
                        if onTitle != nil {
                            Image(systemName: "chevron.down").font(.system(size: 11, weight: .bold)).foregroundStyle(GymLook.dim)
                        }
                    }
                    note.font(.system(size: 12.5)).foregroundStyle(GymLook.dim).lineLimit(1)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .disabled(onTitle == nil)
            .accessibilityHint(onTitle == nil ? "" : "The exercises and their order")
            Spacer(minLength: 4)
            Menu { items } label: { GymRoundFace(icon: "line.3.horizontal") }
                .accessibilityLabel("Menu")
        }
        .padding(.horizontal, 16)
        .padding(.top, 4)
        .padding(.bottom, 6)
    }
}

struct GymNameOver: View {
    let name: String
    let line: String

    var body: some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(name).font(.system(size: 24, weight: .semibold)).foregroundStyle(Color.white)
                .lineLimit(2).minimumScaleFactor(0.8)
                .fixedSize(horizontal: false, vertical: true)
            if !line.isEmpty {
                Text(line).font(.system(size: 14)).foregroundStyle(Color.white.opacity(0.72)).lineLimit(1)
            }
        }
        .shadow(color: Color.black.opacity(0.5), radius: 8, x: 0, y: 2)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct GymHowCard: View {
    let lift: GymLift

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(GymText.tags(lift)).font(.system(size: 13)).foregroundStyle(GymLook.dim)
            if let steps = lift.steps, !steps.isEmpty {
                ForEach(Array(steps.enumerated()), id: \.offset) { i, s in
                    HStack(alignment: .firstTextBaseline, spacing: 10) {
                        Text("\(i + 1)").font(.system(size: 15, weight: .semibold)).monospacedDigit()
                            .foregroundStyle(GymLook.light).frame(width: 18, alignment: .leading)
                        Text(s).font(.system(size: 15)).foregroundStyle(Color.white).fixedSize(horizontal: false, vertical: true)
                    }
                }
            } else {
                Text("No steps for this one yet: watch the drawing move.").font(.system(size: 15)).foregroundStyle(GymLook.dim)
            }
            if let tips = lift.tips, !tips.isEmpty {
                Text("Tips").font(.system(size: 15, weight: .semibold)).foregroundStyle(Color.white).padding(.top, 4)
                ForEach(tips, id: \.self) { t in
                    Text(t).font(.system(size: 14.5)).foregroundStyle(GymLook.dim).fixedSize(horizontal: false, vertical: true)
                }
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(GymLook.dark2))
    }
}

struct GymMuscleBadge: View {
    let lib: String

    private var lift: GymLift? { GymLibrary.byID[lib] }

    private var paint: [String: Color] {
        guard let l = lift else { return [:] }
        var p: [String: Color] = [:]
        for m in l.also ?? [] { p[m] = GymLook.light.opacity(0.42) }
        p[l.muscle] = GymLook.light
        return p
    }

    var body: some View {
        if let l = lift {
            VStack(spacing: 4) {
                MuscleBody(side: l.muscle == "lower_back" ? "back" : MuscleBody.side(for: [l.muscle]), paint: paint,
                           ink: Color.white.opacity(0.2), paper: GymLook.dark2)
                    .frame(width: 40, height: 74)
                Text(l.muscleName).font(.system(size: 11, weight: .medium)).foregroundStyle(GymLook.dim).lineLimit(1)
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 7)
            .background(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous).fill(GymLook.dark2))
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Works " + l.muscleName)
        }
    }
}

struct GymHowSheet: View {
    let lift: GymLift
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ScrollView {
                GymHowCard(lift: lift).padding(.horizontal, 12).padding(.bottom, 20)
            }
            .background(GymLook.dark)
            .navigationTitle(lift.title).v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) { Button("Done") { dismiss() }.fontWeight(.semibold) }
            }
        }
        .environment(\.colorScheme, .dark)
        .presentationDetents([.medium, .large])
        .presentationDragIndicator(.visible)
    }
}

struct GymSetDeck: View {
    let sets: [GymSet]
    var locked = false
    var lib = ""
    var foot = ""
    var pos: Binding<Int?>? = nil
    var onKg: ((Int) -> Void)?
    var onReps: ((Int) -> Void)?
    var onTick: ((Int) -> Void)?
    var onAdd: (() -> Void)?
    var onRemove: ((Int) -> Void)?
    @State private var own: Int?

    private static let height: CGFloat = 100
    private var now: Int? { locked ? nil : sets.firstIndex { $0.done == nil } }
    private var at: Binding<Int?> { pos ?? $own }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            ScrollView(.horizontal) {
                LazyHStack(spacing: 10) {
                    ForEach(sets.indices, id: \.self) { k in
                        card(k)
                            .containerRelativeFrame(.horizontal) { w, _ in max(200, w - 64) }
                            .id(k)
                    }
                    if let onAdd, !locked {
                        add(onAdd).id(-1)
                    }
                }
                .scrollTargetLayout()
            }
            .scrollTargetBehavior(.viewAligned)
            .scrollPosition(id: at, anchor: .leading)
            .contentMargins(.horizontal, 12, for: .scrollContent)
            .scrollIndicators(.hidden)
            .frame(height: Self.height)
            HStack(spacing: 6) {
                let on = at.wrappedValue ?? 0
                ForEach(sets.indices, id: \.self) { k in
                    Pill()
                        .fill(sets[k].done != nil ? GymLook.light : k == on ? Color.white.opacity(0.7) : GymLook.dark3)
                        .frame(width: k == on ? 16 : 6, height: 6)
                }
                if !foot.isEmpty {
                    Text(foot).font(.system(size: 13)).foregroundStyle(GymLook.dim).lineLimit(3)
                        .fixedSize(horizontal: false, vertical: true)
                        .padding(.leading, 6)
                }
            }
            .padding(.horizontal, 16)
            .animation(.snappy(duration: 0.2), value: at.wrappedValue)
            .accessibilityHidden(foot.isEmpty)
        }
        .onAppear { at.wrappedValue = now ?? 0 }
    }

    private func card(_ k: Int) -> some View {
        let st = sets[k]
        let done = st.done != nil
        let isNow = k == now
        let kgTap: (() -> Void)? = locked || onKg == nil ? nil : { onKg?(k) }
        let repsTap: (() -> Void)? = locked || onReps == nil ? nil : { onReps?(k) }
        return VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 6) {
                Text("Set \(k + 1)").font(.system(size: 14.5, weight: .semibold)).foregroundStyle(Color.white)
                Text("of \(sets.count)" + (GymText.side(st.kg, lib).map { " · " + $0 } ?? "")).font(.system(size: 14.5))
                    .foregroundStyle(GymLook.dim).lineLimit(1)
                Spacer(minLength: 4)
                Text(done ? "Done" : isNow ? "Now" : locked ? "Your plan" : "Up next")
                    .font(.system(size: 12.5, weight: .semibold))
                    .foregroundStyle(done || isNow ? GymLook.light : GymLook.dim)
            }
            HStack(spacing: 8) {
                number(GymText.kg(st.kg), "kg", kgTap)
                Image(systemName: "xmark").font(.system(size: 11, weight: .semibold)).foregroundStyle(GymLook.dim.opacity(0.7))
                number("\(st.reps)", "reps", repsTap)
                tick(k, done: done, isNow: isNow)
            }
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 11)
        .frame(height: Self.height, alignment: .top)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(isNow ? GymLook.dark3 : GymLook.dark2))
        .contentShape(.contextMenuPreview, RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous))
        .contextMenu {
            if let onRemove, !locked, !done, sets.count > 1 {
                Button(role: .destructive) { onRemove(k) } label: { Label("Remove this set", systemImage: "minus.circle") }
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityLabel("Set \(k + 1) of \(sets.count)")
    }

    private func number(_ value: String, _ unit: String, _ go: (() -> Void)?) -> some View {
        Button {
            go?()
        } label: {
            HStack(alignment: .firstTextBaseline, spacing: 4) {
                Text(value).font(.system(size: 25, weight: .semibold)).monospacedDigit().foregroundStyle(Color.white)
                Text(unit).font(.system(size: 14)).foregroundStyle(GymLook.dim)
            }
            .lineLimit(1)
            .minimumScaleFactor(0.7)
            .padding(.horizontal, 10)
            .frame(maxWidth: .infinity, minHeight: 48)
            .background(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous).fill(Color.white.opacity(0.08)))
        }
        .buttonStyle(.plain)
        .disabled(go == nil)
        .accessibilityLabel("\(value) \(unit)")
        .accessibilityHint(go == nil ? "" : "Change it")
    }

    @ViewBuilder private func tick(_ k: Int, done: Bool, isNow: Bool) -> some View {
        if locked {
            Image(systemName: "lock.fill").font(.system(size: 15, weight: .semibold))
                .foregroundStyle(GymLook.dim)
                .frame(width: 48, height: 48)
                .background(Circle().fill(Color.white.opacity(0.06)))
                .accessibilityLabel("Ticks open at the gym")
        } else if let onTick {
            Button {
                onTick(k)
            } label: {
                Image(systemName: "checkmark").font(.system(size: 19, weight: .bold))
                    .foregroundStyle(done ? Color(.sRGB, red: 0.043, green: 0.165, blue: 0.090) : isNow ? Color.black : Color.white)
                    .frame(width: 48, height: 48)
                    .background(Circle().fill(done ? GymLook.light : isNow ? Color.white : Color.white.opacity(0.1)))
                    .contentShape(Circle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel(done ? "Set \(k + 1) done, tap to undo" : "Tick set \(k + 1)")
        }
    }

    private func add(_ go: @escaping () -> Void) -> some View {
        Button {
            Haptic.tap()
            go()
        } label: {
            VStack(spacing: 8) {
                Image(systemName: "plus").font(.system(size: 20, weight: .semibold))
                Text("Add a set").font(.system(size: 14.5, weight: .medium))
            }
            .foregroundStyle(GymLook.light)
            .frame(width: 104, height: Self.height)
            .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(GymLook.dark2))
        }
        .buttonStyle(.plain)
    }
}

struct GymRestPill: View {
    let left: Double
    let paused: Bool

    var body: some View {
        HStack(spacing: 0) {
            Text("Rest").font(.system(size: 17, weight: .semibold)).foregroundStyle(GymLook.light).frame(width: 56, alignment: .leading)
            HStack(spacing: 16) {
                Button { GymRest.add(-15); Haptic.tap() } label: {
                    Text("−15s").font(.system(size: 15)).foregroundStyle(GymLook.dim).frame(height: 44)
                }
                .disabled(paused)
                Text(GymText.clock(left)).font(.system(size: 24, weight: .semibold)).monospacedDigit().foregroundStyle(Color.white)
                Button { GymRest.add(15); Haptic.tap() } label: {
                    Text("+15s").font(.system(size: 15)).foregroundStyle(GymLook.dim).frame(height: 44)
                }
                .disabled(paused)
            }
            .buttonStyle(.plain)
            .frame(maxWidth: .infinity)
            Button {
                GymRest.hold()
                Haptic.tap()
            } label: {
                Image(systemName: paused ? "play.fill" : "pause.fill").font(.system(size: 18, weight: .semibold))
                    .foregroundStyle(GymLook.light)
                    .frame(width: 46, height: 46).background(Circle().fill(GymLook.light.opacity(0.28)))
            }
            .buttonStyle(.plain)
            .accessibilityLabel(paused ? "Go on with the rest" : "Pause the rest")
        }
        .padding(.leading, 24)
        .padding(.trailing, 8)
        .frame(height: 62)
        .background(Pill().fill(Color(.sRGB, red: 0.282, green: 0.282, blue: 0.290, opacity: 0.92)))
        .background(Pill().fill(.ultraThinMaterial))
        .shadow(color: Color.black.opacity(0.4), radius: 15, x: 0, y: 10)
        .contextMenu {
            Button { GymRest.stop() } label: { Label("End the rest", systemImage: "forward.end") }
        }
        .accessibilityAction(named: "End the rest") { GymRest.stop() }
    }
}

struct GymStage<Picture: View, Over: View, Panel: View>: View {
    var bottomRoom: CGFloat = 100
    @ViewBuilder var picture: () -> Picture
    @ViewBuilder var over: () -> Over
    @ViewBuilder var panel: () -> Panel
    var side: ((Int) -> Void)?
    @State private var panelH: CGFloat = 0
    @State private var scrolled: CGFloat = 0

    private static var overlap: CGFloat { 40 }

    var body: some View {
        GeometryReader { g in
            let h: CGFloat = g.size.height
            let fit: CGFloat = h - panelH - bottomRoom + Self.overlap
            let pic: CGFloat = min(h * 0.82, max(h * 0.64, fit))
            let pull: CGFloat = min(1, max(0, scrolled / max(1, pic * 0.7)))
            ZStack(alignment: .top) {
                picture()
                    .frame(width: g.size.width, height: pic)
                    .scaleEffect(1 - 0.16 * pull, anchor: .top)
                    .opacity(1 - 0.5 * Double(pull))
                    .accessibilityHidden(true)
                ScrollView {
                    VStack(spacing: 0) {
                        Color.clear
                            .frame(height: max(0, pic - Self.overlap))
                            .overlay(alignment: .bottom) { cover }
                            .overlay { over().padding(.horizontal, 14).padding(.top, 8).padding(.bottom, 12) }
                            .contentShape(Rectangle())
                            .simultaneousGesture(DragGesture(minimumDistance: 28).onEnded { v in
                                guard let side else { return }
                                let dx = v.translation.width, dy = v.translation.height
                                guard abs(dx) > 64, abs(dx) > abs(dy) * 1.8 else { return }
                                side(dx < 0 ? 1 : -1)
                            })
                            .onGeometryChange(for: CGFloat.self) { $0.frame(in: .named("gymStage")).minY } action: { scrolled = -$0 }
                        panel()
                            .frame(maxWidth: .infinity)
                            .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { v in
                                guard abs(v - panelH) > 0.5 else { return }
                                withAnimation(.snappy(duration: 0.3)) { panelH = v }
                            }
                            .padding(.bottom, bottomRoom)
                            .background(GymLook.dark)
                    }
                }
                .coordinateSpace(.named("gymStage"))
                .scrollIndicators(.hidden)
            }
        }
    }

    private var cover: some View {
        LinearGradient(stops: [.init(color: GymLook.dark.opacity(0), location: 0),
                               .init(color: GymLook.dark.opacity(0.55), location: 0.45),
                               .init(color: GymLook.dark.opacity(0.88), location: 0.8),
                               .init(color: GymLook.dark, location: 1)],
                       startPoint: .top, endPoint: .bottom)
            .frame(height: 120)
            .allowsHitTesting(false)
    }
}

struct GymWorkoutView: View {
    let done: (GymSession) -> Void
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var link = MooLink.shared
    @Environment(\.dismiss) private var dismiss
    @State private var howTo: GymLift?
    @State private var details: GymLift?
    @State private var swapping = false
    @State private var adding = false
    @State private var ending = false
    @State private var binning = false
    @State private var typing: GymTyping?
    @State private var weighing: GymWeighing?
    @State private var ordering = false
    @State private var deckAt: Int?
    @State private var dragX: CGFloat = 0
    @AppStorage("gym.rest.auto") private var restAuto = false

    init(done: @escaping (GymSession) -> Void) { self.done = done }

    private func cur(_ s: GymSession) -> Int { min(max(0, s.current), max(0, s.exercises.count - 1)) }

    var body: some View {
        ZStack {
            GymLook.dark.ignoresSafeArea()
            if let s = book.live {
                if s.exercises.isEmpty { empty(s) } else { page(s, cur(s)) }
            }
        }
        .environment(\.colorScheme, .dark)
        .onAppear {
            UIApplication.shared.isIdleTimerDisabled = true
            book.putLive(start: true)
        }
        .onDisappear { UIApplication.shared.isIdleTimerDisabled = false }
        .sheet(item: $details) { GymLiftSheet(lift: $0) }
        .sheet(isPresented: $swapping) {
            if let s = book.live, !s.exercises.isEmpty {
                let i = cur(s)
                let ex = s.exercises[i]
                GymPickSheet(title: "Swap", part: ex.part, muscle: GymLibrary.byID[ex.lib]?.muscle,
                             skip: Set(s.exercises.map(\.lib)), like: ex.lib, slot: GymPlan.slot(ex.slot),
                             note: GymText.keeps(ex)) { l, _ in book.swap(i, to: l) }
            }
        }
        .sheet(isPresented: $adding) {
            if let s = book.live {
                let part = s.exercises.isEmpty ? (s.parts.first ?? book.nextPart ?? book.parts.first?.id ?? "chest")
                    : s.exercises[cur(s)].part
                GymPickSheet(title: "Add an exercise", part: part, muscle: nil, skip: Set(s.exercises.map(\.lib))) { l, p in
                    book.add(l, part: p)
                }
            }
        }
        .sheet(isPresented: $ordering) { GymOrderSheet() }
        .sheet(item: $typing) { t in
            if let s = book.live, s.exercises.indices.contains(t.ex), s.exercises[t.ex].sets.indices.contains(t.set) {
                let st = s.exercises[t.ex].sets[t.set]
                GymNumberSheet(title: t.kg ? (GymText.side(20, s.exercises[t.ex].lib) == nil ? "Weight" : "Weight with the bar") : "Reps", unit: t.kg ? "kg" : "reps", value: t.kg ? st.kg : Double(st.reps),
                               step: t.kg ? 2.5 : 1, decimals: t.kg) { v in
                    if t.kg { book.setKg(t.ex, t.set, v) } else { book.setReps(t.ex, t.set, Int(v.rounded())) }
                }
            }
        }
        .sheet(item: $weighing) { GymWeightSheet(w: $0) }
        .sheet(item: $howTo) { GymHowSheet(lift: $0) }
        .confirmationDialog("Finish this workout?", isPresented: $ending, titleVisibility: .visible) {
            Button("Finish") { finish() }
            Button("Keep going", role: .cancel) {}
        } message: {
            Text((book.live?.doneSets ?? 0) == 0 ? "No set is ticked yet, so nothing is kept." : "\(book.live?.doneSets ?? 0) sets go in your log.")
        }
        .confirmationDialog("Throw this workout away?", isPresented: $binning, titleVisibility: .visible) {
            Button("Throw away", role: .destructive) {
                book.discard()
                link.tab = "moo"
            }
            Button("Keep it", role: .cancel) {}
        } message: {
            Text("Its sets aren't kept.")
        }
    }

    private func clock(_ s: GymSession) -> some View {
        TimelineView(.periodic(from: .now, by: 1)) { t in
            Text(GymText.clock(t.date.timeIntervalSince(s.start)) + " · " + book.title(s)).monospacedDigit()
        }
    }

    @ViewBuilder private func menu(_ s: GymSession, _ i: Int) -> some View {
        if s.exercises.indices.contains(i) {
            let ex = s.exercises[i]
            Button { howTo = GymLibrary.byID[ex.lib] } label: { Label("How to", systemImage: "book") }
            Button {
                weighing = GymWeighing(lib: ex.lib, name: ex.name, reps: ex.sets.first?.reps ?? 12, ex: i)
            } label: { Label("How to pick your working weight", systemImage: "plusminus") }
            Button { details = GymLibrary.byID[ex.lib] } label: { Label("More details", systemImage: "info.circle") }
            if ex.doneSets == 0 {
                Button { swapping = true } label: { Label("Switch exercise", systemImage: "arrow.triangle.swap") }
            }
            Divider()
            Button {
                Haptic.tap()
                GymRest.start(Double(ex.rest))
            } label: { Label("Rest timer · \(ex.rest) s", systemImage: "timer") }
            Toggle(isOn: $restAuto) { Label("Rest after each set", systemImage: "arrow.clockwise") }
            Divider()
        }
        if s.exercises.count > 1 {
            Button { ordering = true } label: {
                Label(GymPlan.day(s.day) == nil ? "Exercises and their order" : "All exercises", systemImage: "list.number")
            }
        }
        Button { adding = true } label: { Label("Add an exercise", systemImage: "plus") }
        if !s.exercises.isEmpty {
            Button { book.skip(i) } label: { Label("Skip this one", systemImage: "forward") }
        }
        Divider()
        Button { ending = true } label: { Label("Finish workout", systemImage: "flag.checkered") }
        Button(role: .destructive) { binning = true } label: { Label("Throw away", systemImage: "trash") }
    }

    private func page(_ s: GymSession, _ i: Int) -> some View {
        let ex = s.exercises[i]
        let reorder: (() -> Void)? = s.exercises.count > 1 ? { ordering = true } : nil
        return VStack(spacing: 0) {
            GymWindowTop(icon: "chevron.down", label: "Back to the app", title: "Exercise \(i + 1) / \(s.exercises.count)",
                         back: close) {
                clock(s)
            } menu: {
                menu(s, i)
            }
            .titleTap(reorder)
            GeometryReader { g in
                VStack(spacing: 0) {
                    stage(s, i, ex, width: g.size.width)
                    GymSetDeck(sets: ex.sets, lib: ex.lib, foot: foot(s, i, ex), pos: $deckAt,
                               onKg: { typing = GymTyping(ex: i, set: $0, kg: true) },
                               onReps: { typing = GymTyping(ex: i, set: $0, kg: false) },
                               onTick: { book.tick(i, $0) },
                               onAdd: { book.addSet(i) },
                               onRemove: { book.removeSet(i, $0) })
                        .id(ex.id)
                        .padding(.top, 4)
                        .padding(.bottom, 6)
                }
                .offset(x: dragX)
            }
        }
        .onAppear { book.seed(i) }
        .onChange(of: i) { _, n in book.seed(n) }
    }

    private func stage(_ s: GymSession, _ i: Int, _ ex: GymEx, width: CGFloat) -> some View {
        ZStack(alignment: .bottom) {
            ExercisePicture(lib: ex.lib, ink: Color.white.opacity(0.92), paper: GymLook.dark, fill: true)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .clipped()
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 12) {
                GymNameOver(name: ex.name, line: line(ex))
                hover(s, i, ex, width: width)
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 6)
            .background(alignment: .bottom) { cover }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .overlay(alignment: .top) {
            HStack(alignment: .top) {
                if ex.skipped {
                    Text("Skipped").font(.system(size: 13, weight: .semibold)).foregroundStyle(GymLook.dim)
                        .padding(.horizontal, 10).padding(.vertical, 5).background(Pill().fill(GymLook.dark2))
                }
                Spacer(minLength: 8)
                GymMuscleBadge(lib: ex.lib)
            }
            .padding(.horizontal, 14)
            .padding(.top, 8)
        }
        .contentShape(Rectangle())
        .gesture(swipe(s, i, width: width))
    }

    private var cover: some View {
        LinearGradient(stops: [.init(color: GymLook.dark.opacity(0), location: 0),
                               .init(color: GymLook.dark.opacity(0.62), location: 0.4),
                               .init(color: GymLook.dark.opacity(0.92), location: 0.75),
                               .init(color: GymLook.dark, location: 1)],
                       startPoint: .top, endPoint: .bottom)
            .padding(.top, -80)
            .allowsHitTesting(false)
    }

    private func swipe(_ s: GymSession, _ i: Int, width: CGFloat) -> some Gesture {
        DragGesture(minimumDistance: 18)
            .onChanged { v in
                let dx = v.translation.width
                guard abs(dx) > abs(v.translation.height) else { return }
                let end = (dx < 0 && i >= s.exercises.count - 1) || (dx > 0 && i <= 0)
                dragX = end ? dx * 0.25 : dx
            }
            .onEnded { v in
                let dx = v.translation.width, fling = v.predictedEndTranslation.width
                let step = dx < -80 || fling < -260 ? 1 : dx > 80 || fling > 260 ? -1 : 0
                if step != 0, abs(dx) > abs(v.translation.height), s.exercises.indices.contains(i + step) {
                    slide(to: i + step, from: i, width: width)
                } else {
                    withAnimation(.snappy(duration: 0.25)) { dragX = 0 }
                }
            }
    }

    private func slide(to n: Int, from i: Int, width: CGFloat) {
        guard n != i, book.live?.exercises.indices.contains(n) == true else {
            withAnimation(.snappy(duration: 0.25)) { dragX = 0 }
            return
        }
        Haptic.tap()
        let dir: CGFloat = n > i ? -1 : 1
        withAnimation(.easeIn(duration: 0.14)) {
            dragX = dir * width
        } completion: {
            book.go(to: n)
            dragX = -dir * width
            withAnimation(.snappy(duration: 0.3)) { dragX = 0 }
        }
    }

    private enum Hover: Equatable {
        case nextSet(Int)
        case nextExercise(Int)
        case finish
        case switchExercise
    }

    private func hoverOf(_ s: GymSession, _ i: Int, _ ex: GymEx) -> Hover? {
        if ex.finished { return s.next(after: i).map { Hover.nextExercise($0) } ?? Hover.finish }
        let vis = deckAt ?? (ex.sets.firstIndex { $0.done == nil } ?? 0)
        if ex.sets.indices.contains(vis), ex.sets[vis].done != nil,
           let n = ex.sets.indices.first(where: { $0 > vis && ex.sets[$0].done == nil }) ?? ex.sets.firstIndex(where: { $0.done == nil }) {
            return .nextSet(n)
        }
        return ex.doneSets == 0 ? .switchExercise : nil
    }

    private func hover(_ s: GymSession, _ i: Int, _ ex: GymEx, width: CGFloat) -> some View {
        TimelineView(.periodic(from: .now, by: 1)) { t in
            let left = GymRest.end - t.date.timeIntervalSince1970
            let held = GymRest.held
            let resting = held > 0 || left > 0
            let h = hoverOf(s, i, ex)
            VStack(spacing: 10) {
                if resting {
                    GymRestPill(left: held > 0 ? held : left, paused: held > 0)
                        .transition(.move(edge: .bottom).combined(with: .opacity))
                }
                if let h {
                    hoverButton(h, s, i, width: width)
                        .transition(.move(edge: .bottom).combined(with: .opacity))
                }
            }
            .animation(.snappy(duration: 0.25), value: h)
            .animation(.snappy(duration: 0.25), value: resting)
        }
    }

    @ViewBuilder private func hoverButton(_ h: Hover, _ s: GymSession, _ i: Int, width: CGFloat) -> some View {
        switch h {
        case .nextSet(let n):
            bigButton("Next: set \(n + 1) of \(s.exercises[i].sets.count)", icon: "chevron.right") {
                withAnimation(.snappy(duration: 0.35)) { deckAt = n }
            }
        case .nextExercise(let n):
            bigButton("Next: " + s.exercises[n].name, icon: "chevron.right") { slide(to: n, from: i, width: width) }
        case .finish:
            HStack(spacing: 10) {
                Button { adding = true } label: {
                    Text("Add").font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.white)
                        .padding(.horizontal, 22).frame(height: 52).background(Pill().fill(GymLook.dark2))
                }
                .buttonStyle(.plain)
                bigButton("Finish workout", icon: "flag.checkered") { ending = true }
            }
        case .switchExercise:
            Button {
                Haptic.tap()
                swapping = true
            } label: {
                HStack(spacing: 7) {
                    Image(systemName: "arrow.triangle.swap").font(.system(size: 13, weight: .semibold))
                    Text("Switch exercise")
                }
                .font(.system(size: 14.5, weight: .semibold))
                .foregroundStyle(Color.white)
                .padding(.horizontal, 16)
                .frame(height: 40)
                .background(Pill().fill(GymLook.dark2.opacity(0.92)))
            }
            .buttonStyle(.plain)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }

    private func bigButton(_ title: String, icon: String, _ go: @escaping () -> Void) -> some View {
        Button {
            Haptic.tap()
            go()
        } label: {
            HStack(spacing: 6) {
                Text(title).lineLimit(1)
                Image(systemName: icon).font(.system(size: 14, weight: .semibold))
            }
            .font(.system(size: 16, weight: .semibold))
            .foregroundStyle(Color.black)
            .padding(.horizontal, 20)
            .frame(maxWidth: .infinity)
            .frame(height: 52)
            .background(Pill().fill(Color.white))
            .shadow(color: Color.black.opacity(0.35), radius: 12, x: 0, y: 6)
        }
        .buttonStyle(.plain)
    }

    private func line(_ ex: GymEx) -> String {
        if ex.skipped { return "Skipped" }
        if ex.finished { return "All \(ex.sets.count) sets done" }
        if let lo = ex.lo, let hi = ex.hi {
            return "\(ex.doneSets) of \(ex.sets.count) sets done · \(GymPlan.range(lo, hi)) reps · \(ex.rest) s rest"
        }
        return "\(ex.doneSets) of \(ex.sets.count) sets done · \(ex.rest) s rest"
    }

    private func foot(_ s: GymSession, _ i: Int, _ ex: GymEx) -> String {
        let at = deckAt ?? (ex.sets.firstIndex { $0.done == nil } ?? 0)
        guard !ex.finished, ex.sets.indices.contains(at), ex.sets[at].done == nil else { return "" }
        let top = ex.sets.map(\.kg).max() ?? 0
        if ex.doneSets == 0 && at == 0 {
            let warm = s.doneSets == 0 ? GymLoad.warm(top, GymBook.gear(ex.lib)) : []
            let light = warm.isEmpty ? "" : "Warm up with " + warm.map { GymLoad.said($0.kg, $0.reps) }.joined(separator: ", then ") + ". "
            return light + (ex.why ?? (top > 0 ? "Change set 1 and the sets after it climb from there." : ""))
        }
        let tip = ex.doneSets > 0 ? ex.tip ?? "" : ""
        guard at == ex.sets.count - 1, top > 0, ex.lo != nil else { return tip }
        return tip.isEmpty ? GymLoad.last : tip + " " + GymLoad.last
    }

    private func close() {
        dismiss()
        DispatchQueue.main.async {
            if MooLink.shared.tab == "gymlive" || MooLink.shared.tab == "gymstart" { MooLink.shared.tab = "moo" }
        }
    }

    private func empty(_ s: GymSession) -> some View {
        VStack(spacing: 0) {
            GymWindowTop(icon: "chevron.down", label: "Back to the app", title: "Free session", back: close) {
                clock(s)
            } menu: {
                menu(s, 0)
            }
            Spacer()
            VStack(spacing: 12) {
                Image(systemName: "dumbbell").font(.system(size: 44, weight: .medium)).foregroundStyle(GymLook.light)
                Text("Add exercises as you go").font(.system(size: 22, weight: .semibold)).foregroundStyle(Color.white)
                Text("Each one opens here with its drawing and its sets.").font(.system(size: 15)).foregroundStyle(GymLook.dim)
                    .multilineTextAlignment(.center)
            }
            .padding(.horizontal, 32)
            Spacer()
            HStack(spacing: 10) {
                Button { ending = true } label: {
                    Text("Finish").font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.white)
                        .padding(.horizontal, 24).frame(height: 56).background(Pill().fill(GymLook.dark2))
                }
                .buttonStyle(.plain)
                Button { adding = true } label: {
                    HStack(spacing: 6) {
                        Image(systemName: "plus").font(.system(size: 14, weight: .semibold))
                        Text("Add your first exercise")
                    }
                    .font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.black)
                    .frame(maxWidth: .infinity).frame(height: 56).background(Pill().fill(Color.white))
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 8)
        }
    }

    private func finish() {
        guard let s = book.live else { return }
        if s.doneSets == 0 {
            book.discard()
            link.tab = "moo"
            return
        }
        book.finish()
        done(book.finished.first { $0.id == s.id } ?? s)
    }
}

struct GymOrderSheet: View {
    @ObservedObject private var book = GymBook.shared
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            List {
                if let s = book.live {
                    let fixed = GymPlan.day(s.day) != nil
                    Section {
                        ForEach(Array(s.exercises.enumerated()), id: \.element.id) { i, e in
                            Button {
                                book.go(to: i)
                                dismiss()
                            } label: {
                                row(e, now: i == s.current, fixed: fixed)
                            }
                            .buttonStyle(.plain)
                        }
                        .onMove(perform: fixed ? nil : { book.move(from: $0, to: $1) })
                    } footer: {
                        Text(fixed ? "In the plan's order: big lifts while you're fresh, arms last. Is a machine taken? Tap another one: the one you left comes up again after it."
                             : "Hold one and drag it up or down to change the order. A tap goes to it.")
                    }
                }
            }
            .navigationTitle("Exercises").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } }
            }
        }
        .presentationDetents([.medium, .large])
    }

    private func row(_ e: GymEx, now: Bool, fixed: Bool) -> some View {
        HStack(spacing: 12) {
            GymThumb(lib: e.lib, size: 44)
            VStack(alignment: .leading, spacing: 2) {
                if fixed { GymPartLabel(part: e.part) }
                Text(e.name).font(.system(size: 15.5, weight: .medium)).lineLimit(2).foregroundStyle(Color.primary)
                Text(e.skipped ? "Skipped" : e.finished ? "All \(e.sets.count) sets done" : "\(e.doneSets) of \(e.sets.count) sets done")
                    .font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 4)
            if now {
                Text("Now").font(.system(size: 13, weight: .semibold)).foregroundStyle(GymLook.acc)
            } else if e.finished && !e.skipped {
                Image(systemName: "checkmark.circle.fill").font(.system(size: 17)).foregroundStyle(GymLook.acc)
            }
            if !fixed {
                Image(systemName: "line.3.horizontal").font(.system(size: 15, weight: .medium)).foregroundStyle(.tertiary)
                    .accessibilityHidden(true)
            }
        }
        .contentShape(Rectangle())
    }
}

struct GymLearnView: View {
    let learn: GymLearn
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var places = Places.shared
    @Environment(\.dismiss) private var dismiss
    @State private var items: [GymLearnItem]
    @State private var i: Int
    @State private var howTo: GymLift?
    @State private var details: GymLift?
    @State private var swapping = false
    @State private var weighing: GymWeighing?

    init(learn: GymLearn) {
        self.learn = learn
        _items = State(initialValue: learn.items)
        _i = State(initialValue: min(max(0, learn.start), max(0, learn.items.count - 1)))
    }

    private var pace: GymPace { GymPace.of(book.planPace) }

    var body: some View {
        ZStack {
            GymLook.dark.ignoresSafeArea()
            if items.indices.contains(i), let l = GymLibrary.byID[items[i].lib] {
                page(l, items[i])
            } else {
                VStack(spacing: 0) {
                    GymWindowTop(icon: "chevron.left", label: "Back", title: learn.title, back: { dismiss() }) {
                        Text(learn.note)
                    } menu: {
                        Button { dismiss() } label: { Label("Close", systemImage: "xmark") }
                    }
                    Spacer()
                    Text("Nothing to show here yet.").font(.system(size: 16)).foregroundStyle(GymLook.dim)
                    Spacer()
                }
            }
        }
        .environment(\.colorScheme, .dark)
        .sheet(item: $details) { l in
            GymLiftSheet(lift: l, part: items.indices.contains(i) ? items[i].part : nil)
        }
        .sheet(isPresented: $swapping) {
            if items.indices.contains(i) {
                let at = i
                let it = items[i]
                let s = GymPlan.slot(it.goal?.slot)
                let note = it.goal.flatMap { GymText.keeps($0) }
                GymPickSheet(title: "Swap", part: it.part, muscle: GymLibrary.byID[it.lib]?.muscle,
                             skip: Set(items.map(\.lib)), like: it.lib, slot: s,
                             note: learn.today == nil ? note?.replacingOccurrences(of: "for today", with: "from now on") : note) { l, _ in
                    guard items.indices.contains(at) else { return }
                    if let today = learn.today { today(at, l) } else if let s { book.swapPlan(s, to: l.id) }
                    items[at] = GymLearnItem(lib: l.id, part: it.part, goal: it.goal.map { book.other($0, l, pace: pace) })
                }
            }
        }
        .sheet(item: $weighing) { GymWeightSheet(w: $0) }
        .sheet(item: $howTo) { GymHowSheet(lift: $0) }
    }

    private func page(_ l: GymLift, _ it: GymLearnItem) -> some View {
        let a: GymEx = it.goal ?? book.exercise(l, part: it.part, pace: pace)
        return VStack(spacing: 0) {
            GymWindowTop(icon: "chevron.left", label: "Back", title: "\(learn.title) · \(i + 1) / \(items.count)", back: { dismiss() }) {
                Text(learn.note)
            } menu: {
                let mine = book.inRoutine(it.part, l.id)
                Button { book.toggleRoutine(it.part, l.id) } label: {
                    Label(mine ? "Take out of your routine" : "Add to your routine", systemImage: mine ? "minus.circle" : "plus.circle")
                }
                Button { howTo = l } label: { Label("How to", systemImage: "book") }
                Button {
                    weighing = GymWeighing(lib: l.id, name: l.title, reps: a.hi ?? pace.reps, ex: nil)
                } label: { Label("How to pick your working weight", systemImage: "plusminus") }
                Button { details = l } label: { Label("More details", systemImage: "info.circle") }
                Button { swapping = true } label: { Label("Alternative", systemImage: "arrow.triangle.swap") }
                Divider()
                Button { dismiss() } label: { Label("Close", systemImage: "xmark") }
            }
            let goal: String = "\(a.sets.count) sets × \(GymPlan.range(a.lo ?? pace.lo, a.hi ?? pace.reps)) reps · \(a.rest) s rest"
            let note: String = a.why ?? lastTime(l.id) ?? "New to you: no sets of it yet."
            GymStage {
                ExercisePicture(lib: l.id, ink: Color.white.opacity(0.92), paper: GymLook.dark, fill: true)
            } over: {
                ZStack {
                    GymMuscleBadge(lib: l.id).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topTrailing)
                    GymNameOver(name: l.title, line: goal)
                        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottom)
                }
            } panel: {
                GymSetDeck(sets: a.sets, locked: true, lib: l.id, foot: note)
                    .id(l.id)
                    .padding(.top, 2)
            } side: { d in
                let n = i + d
                if items.indices.contains(n) {
                    i = n
                    Haptic.tap()
                }
            }
        }
        .overlay(alignment: .bottom) { bottom }
    }

    private var bottom: some View {
        HStack(spacing: 10) {
            if places.atGym {
                let live = book.live != nil
                Button { go(live ? "gymlive" : "gymstart") } label: {
                    HStack(spacing: 8) {
                        Image(systemName: live ? "arrow.uturn.left" : "timer").font(.system(size: 15, weight: .semibold))
                        Text(live ? "Back to your workout" : "Start a session").lineLimit(1)
                    }
                    .font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.white)
                    .frame(maxWidth: .infinity).frame(height: 56)
                    .background(Pill().fill(GymLook.accent.deep))
                }
                .buttonStyle(.plain)
            } else {
                HStack(spacing: 8) {
                    Image(systemName: "lock.fill").font(.system(size: 14, weight: .semibold))
                    Text("Ticks open at the gym").lineLimit(1)
                }
                .font(.system(size: 16, weight: .medium)).foregroundStyle(GymLook.dim)
                .frame(maxWidth: .infinity).frame(height: 56)
                .background(Pill().fill(GymLook.dark2))
                .accessibilityElement(children: .combine)
            }
            let more = i < items.count - 1
            Button {
                Haptic.tap()
                if more { i += 1 } else { dismiss() }
            } label: {
                HStack(spacing: 4) {
                    Text(more ? "Next" : "Done")
                    if more { Image(systemName: "chevron.right").font(.system(size: 14, weight: .semibold)) }
                }
                .font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.black)
                .padding(.horizontal, 22).frame(height: 56)
                .background(Pill().fill(Color.white))
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 16)
        .padding(.top, 24)
        .padding(.bottom, 8)
        .background(LinearGradient(colors: [GymLook.dark.opacity(0), GymLook.dark], startPoint: .top, endPoint: UnitPoint(x: 0.5, y: 0.4)))
    }

    private func go(_ tab: String) {
        dismiss()
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 450_000_000)
            MooLink.shared.tab = tab
        }
    }

    private func lastTime(_ lib: String) -> String? {
        for s in book.finished {
            guard let e = s.exercises.first(where: { $0.lib == lib && $0.doneSets > 0 }), !GymBook.unweighed(e) else { continue }
            let done = e.sets.filter { $0.done != nil }
            let kgs = Set(done.map(\.kg))
            let reps = done.map { "\($0.reps)" }.joined(separator: ", ")
            let text: String
            if kgs.count == 1, let k = kgs.first {
                text = k > 0 ? GymText.kg(k) + " kg × " + reps : reps + " reps"
            } else {
                text = done.compactMap { GymText.last($0) }.joined(separator: ", ")
            }
            return "Last time: " + text + " · " + GymText.day.string(from: s.start)
        }
        return nil
    }
}

struct GymWeightSheet: View {
    let w: GymWeighing
    @ObservedObject private var book = GymBook.shared
    @Environment(\.dismiss) private var dismiss
    @State private var reps = 12
    @State private var open: String?

    var body: some View {
        let orm = book.oneRepMax(w.lib)
        ScrollView {
            VStack(spacing: 0) {
                HStack {
                    Color.clear.frame(width: 42, height: 42)
                    Spacer()
                    VStack(spacing: 2) {
                        Text("Working weight").font(.system(size: 17, weight: .semibold))
                        Text(w.name).font(.system(size: 13)).foregroundStyle(GymLook.dim).lineLimit(1)
                    }
                    Spacer()
                    Button { dismiss() } label: {
                        Image(systemName: "xmark").font(.system(size: 15, weight: .semibold)).foregroundStyle(Color.white)
                            .frame(width: 42, height: 42).background(Circle().fill(GymLook.dark3))
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Close")
                }
                if let orm {
                    let warm = (orm.max * 0.5 / 2.5).rounded() * 2.5
                    let work = GymBook.working(orm.max, reps: reps)
                    HStack(spacing: 0) {
                        figure(warm, "Warm-up\n(50% of your max)")
                        Rectangle().fill(Color.white.opacity(0.14)).frame(width: 1, height: 70)
                        figure(work, "Working weight\n(for \(reps) reps)")
                    }
                    .padding(.top, 22)
                    HStack(spacing: 8) {
                        ForEach([5, 8, 10, 12, 15], id: \.self) { r in
                            Button {
                                reps = r
                                Haptic.tap()
                            } label: { GymChip(text: "\(r)", on: reps == r) }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.top, 16)
                    Text(fromLine(orm.max, orm.from)).font(.system(size: 13)).foregroundStyle(GymLook.dim)
                        .multilineTextAlignment(.center).padding(.top, 12).padding(.bottom, 8)
                } else {
                    Text("No sets of this yet. Do one easy set of 12, tick it, and this works out your weights from it.")
                        .font(.system(size: 15)).foregroundStyle(GymLook.dim).multilineTextAlignment(.center)
                        .padding(.vertical, 24)
                }
                fold("how", "scalemass", "How it's worked out",
                     "Your best set gives your one-rep max: kilos × (1 + reps ÷ 30). The working weight is what that max lets you lift for the reps you pick, to the nearest 2.5 kg. The warm-up is half your max, for one easy set first.")
                fold("tips", "lightbulb", "Progressive overload tips",
                     "The next weight comes from your best set: reach the top reps on it with good form and it goes up by itself, else you get a rep more to reach. A set two or more reps short makes the ones after it lighter. The last set counts most: as many good reps as you can, then set the number you did.")
                if let ex = w.ex, let orm {
                    Button {
                        book.fill(ex, kg: GymBook.working(orm.max, reps: reps), reps: reps)
                        Haptic.bump()
                        dismiss()
                    } label: {
                        Text("Fill my sets").font(.system(size: 17, weight: .semibold)).foregroundStyle(Color.black)
                            .frame(maxWidth: .infinity).frame(height: 54).background(Pill().fill(Color.white))
                    }
                    .buttonStyle(.plain)
                    .padding(.top, 14)
                }
            }
            .padding(16)
        }
        .foregroundStyle(Color.white)
        .environment(\.colorScheme, .dark)
        .presentationDetents([.medium, .large])
        .presentationBackground(GymLook.dark2)
        .presentationCornerRadius(34)
        .presentationDragIndicator(.visible)
        .onAppear { reps = [5, 8, 10, 12, 15].min { abs($0 - w.reps) < abs($1 - w.reps) } ?? 12 }
    }

    private func figure(_ kg: Double, _ label: String) -> some View {
        VStack(spacing: 4) {
            Text(GymText.kg(kg) + " kg").font(.system(size: 34, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
            Text(label).font(.system(size: 14.5)).foregroundStyle(GymLook.dim).multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity)
    }

    private func fromLine(_ m: Double, _ s: GymSet?) -> String {
        let max = String(format: "%.1f", m)
        guard let s, s.kg > 0 else { return "No sets of it yet: worked out from your other lifts. One-rep max ≈ \(max) kg" }
        let when: String = s.done.map { d -> String in
            let w = GymBook.when(d)
            return w == "Today" || w == "Yesterday" ? " " + w.lowercased() : " on " + w
        } ?? ""
        return "From your best: \(GymText.kg(s.kg)) kg × \(s.reps)\(when). One-rep max ≈ \(max) kg"
    }

    private func fold(_ id: String, _ icon: String, _ title: String, _ text: String) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Button {
                withAnimation(.snappy(duration: 0.2)) { open = open == id ? nil : id }
            } label: {
                HStack(spacing: 12) {
                    Image(systemName: icon).font(.system(size: 17, weight: .medium)).foregroundStyle(Color(white: 0.78)).frame(width: 22)
                    Text(title).font(.system(size: 16.5)).foregroundStyle(Color.white)
                    Spacer(minLength: 4)
                    Image(systemName: "chevron.right").font(.system(size: 14, weight: .semibold)).foregroundStyle(GymLook.dim)
                        .rotationEffect(.degrees(open == id ? 90 : 0))
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            if open == id {
                Text(text).font(.system(size: 14.5)).foregroundStyle(GymLook.dim).fixedSize(horizontal: false, vertical: true)
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 14)
        .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).fill(GymLook.dark3))
        .padding(.top, 8)
    }
}

struct GymNumberSheet: View {
    let title: String
    let unit: String
    let value: Double
    let step: Double
    let decimals: Bool
    let set: (Double) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var text = ""

    var body: some View {
        VStack(spacing: 18) {
            Text(title).font(.system(size: 17, weight: .semibold)).padding(.top, 24)
            HStack(spacing: 14) {
                round("minus") { bump(-step) }
                HStack(alignment: .firstTextBaseline, spacing: 6) {
                    TextField("0", text: $text)
                        .keyboardType(decimals ? .decimalPad : .numberPad)
                        .font(.system(size: 40, weight: .semibold)).monospacedDigit()
                        .multilineTextAlignment(.center)
                        .frame(width: 120)
                    Text(unit).font(.system(size: 17)).foregroundStyle(GymLook.dim)
                }
                round("plus") { bump(step) }
            }
            Button { apply() } label: {
                Text("Set").font(.system(size: 17, weight: .semibold)).foregroundStyle(Color.black)
                    .frame(maxWidth: .infinity).frame(height: 54).background(Pill().fill(Color.white))
            }
            .buttonStyle(.plain)
            .padding(.horizontal, 16)
            Spacer(minLength: 0)
        }
        .foregroundStyle(Color.white)
        .environment(\.colorScheme, .dark)
        .presentationDetents([.height(300)])
        .presentationBackground(GymLook.dark2)
        .presentationCornerRadius(34)
        .onAppear { text = format(value) }
    }

    private var number: Double? {
        Double(text.replacingOccurrences(of: ",", with: ".").trimmingCharacters(in: .whitespaces))
    }

    private func round(_ icon: String, _ go: @escaping () -> Void) -> some View {
        Button(action: go) {
            Image(systemName: icon).font(.system(size: 18, weight: .semibold)).foregroundStyle(Color.white)
                .frame(width: 52, height: 52).background(Circle().fill(GymLook.dark3))
        }
        .buttonStyle(.plain)
    }

    private func bump(_ d: Double) {
        text = format(max(0, (number ?? value) + d))
        Haptic.tap()
    }

    private func format(_ v: Double) -> String { decimals ? GymText.kg(v) : String(Int(v.rounded())) }

    private func apply() {
        if let v = number { set(max(0, v)) }
        dismiss()
    }
}
