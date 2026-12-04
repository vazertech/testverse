import SwiftUI

struct GymLearnItem: Hashable {
    let lib: String
    let part: String
}

struct GymLearn: Identifiable {
    let id = UUID()
    let title: String
    let note: String
    let items: [GymLearnItem]
    var start = 0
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

    init(icon: String, label: String, title: String, back: @escaping () -> Void,
         @ViewBuilder note: () -> Note, @ViewBuilder menu: () -> Items) {
        self.icon = icon
        self.label = label
        self.title = title
        self.back = back
        self.note = note()
        self.items = menu()
    }

    var body: some View {
        HStack(spacing: 10) {
            GymRoundButton(icon: icon, label: label, action: back)
            Spacer(minLength: 4)
            VStack(spacing: 2) {
                Text(title).font(.system(size: 17, weight: .semibold)).foregroundStyle(Color.white).lineLimit(1)
                note.font(.system(size: 12.5)).foregroundStyle(GymLook.dim).lineLimit(1)
            }
            Spacer(minLength: 4)
            Menu { items } label: { GymRoundFace(icon: "ellipsis") }
                .accessibilityLabel("More")
        }
        .padding(.horizontal, 16)
        .padding(.top, 4)
        .padding(.bottom, 6)
    }
}

struct GymHeadCard: View {
    let name: String
    let more: () -> Void
    let timer: () -> Void
    let how: () -> Void
    let alt: () -> Void
    var howOn = false
    var altOff = false

    var body: some View {
        VStack(spacing: 0) {
            HStack(alignment: .top, spacing: 10) {
                Text(name).font(.system(size: 22, weight: .semibold)).foregroundStyle(Color.white)
                    .fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 6)
                Button(action: more) {
                    Text("More details").font(.system(size: 14.5, weight: .medium)).foregroundStyle(GymLook.light)
                        .padding(.horizontal, 12).padding(.vertical, 7)
                        .background(Capsule().fill(GymLook.light.opacity(0.16)))
                }
                .buttonStyle(.plain)
            }
            HStack(spacing: 0) {
                tool("timer", "Timer", on: false, timer)
                rule
                tool("book", "How to", on: howOn, how)
                rule
                tool("arrow.triangle.swap", "Alternative", on: false, alt)
                    .disabled(altOff)
                    .opacity(altOff ? 0.4 : 1)
            }
            .padding(.top, 14)
        }
        .padding(.horizontal, 16)
        .padding(.top, 16)
        .padding(.bottom, 12)
        .background(RoundedRectangle(cornerRadius: 22, style: .continuous).fill(GymLook.dark2))
    }

    private var rule: some View { Rectangle().fill(Color.white.opacity(0.12)).frame(width: 1, height: 40) }

    private func tool(_ icon: String, _ label: String, on: Bool, _ go: @escaping () -> Void) -> some View {
        Button {
            Haptic.tap()
            go()
        } label: {
            VStack(spacing: 6) {
                Image(systemName: icon).font(.system(size: 21, weight: .medium)).foregroundStyle(GymLook.light)
                Text(label).font(.system(size: 14.5, weight: on ? .semibold : .regular)).foregroundStyle(Color.white)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 4)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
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
        .background(RoundedRectangle(cornerRadius: 22, style: .continuous).fill(GymLook.dark2))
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
            .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(GymLook.dark2))
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Works " + l.muscleName)
        }
    }
}

struct GymCalcRow: View {
    let action: () -> Void
    var body: some View {
        Button {
            Haptic.tap()
            action()
        } label: {
            HStack(spacing: 12) {
                Image(systemName: "plusminus").font(.system(size: 18, weight: .semibold)).foregroundStyle(GymLook.light)
                Text("How to pick your working weight?").font(.system(size: 16.5)).foregroundStyle(Color.white)
                Spacer(minLength: 4)
                Image(systemName: "chevron.right").font(.system(size: 14, weight: .semibold)).foregroundStyle(GymLook.dim)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 14)
            .background(RoundedRectangle(cornerRadius: 18, style: .continuous).fill(GymLook.dark2))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct GymSetRow: View {
    enum Mode { case done, now, next, locked }
    let n: Int
    let kg: Double
    let reps: Int
    let mode: Mode
    var onKg: (() -> Void)?
    var onReps: (() -> Void)?
    var onTick: (() -> Void)?

    var body: some View {
        let now = mode == .now
        HStack(spacing: 10) {
            Text("\(n)").font(.system(size: 16, weight: .medium)).monospacedDigit().foregroundStyle(Color.white)
                .frame(width: 34, height: 34).background(Circle().fill(GymLook.dark3))
            pill(GymText.kg(kg), "kg", onKg)
            Image(systemName: "xmark").font(.system(size: 12, weight: .semibold)).foregroundStyle(GymLook.dim.opacity(0.7))
            pill("\(reps)", "reps", onReps)
            Spacer(minLength: 4)
            tick
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .background {
            if now {
                ZStack(alignment: .leading) {
                    GymLook.light.opacity(0.14)
                    GymLook.light.frame(width: 3)
                }
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityLabel("Set \(n)")
    }

    private func pill(_ value: String, _ unit: String, _ go: (() -> Void)?) -> some View {
        Button {
            go?()
        } label: {
            (Text(value).foregroundColor(.white) + Text(" " + unit).foregroundColor(GymLook.dim))
                .font(.system(size: 17)).monospacedDigit().lineLimit(1)
                .padding(.horizontal, 14).padding(.vertical, 8)
                .background(Capsule().fill(mode == .now ? Color.white.opacity(0.16) : GymLook.dark3))
        }
        .buttonStyle(.plain)
        .disabled(go == nil || mode == .locked)
    }

    @ViewBuilder private var tick: some View {
        if let onTick, mode != .locked {
            Button {
                onTick()
            } label: { face.frame(width: 44, height: 44).contentShape(Rectangle()) }
            .buttonStyle(.plain)
            .accessibilityLabel(mode == .done ? "Set \(n) done, tap to undo" : "Tick set \(n)")
        } else {
            face.frame(width: 44, height: 44).accessibilityHidden(true)
        }
    }

    private var face: some View {
        ZStack {
            switch mode {
            case .done:
                Circle().fill(GymLook.light)
                Image(systemName: "checkmark").font(.system(size: 17, weight: .bold)).foregroundStyle(Color(.sRGB, red: 0.043, green: 0.165, blue: 0.090))
            case .now:
                Circle().fill(GymLook.light.opacity(0.35))
                Image(systemName: "checkmark").font(.system(size: 17, weight: .bold)).foregroundStyle(Color.white)
            case .next:
                Circle().fill(GymLook.dark3)
                Image(systemName: "checkmark").font(.system(size: 15, weight: .semibold)).foregroundStyle(Color(white: 0.43))
            case .locked:
                Circle().fill(GymLook.dark3)
                Image(systemName: "lock.fill").font(.system(size: 13, weight: .semibold)).foregroundStyle(Color(white: 0.43))
            }
        }
        .frame(width: 38, height: 38)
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
        .background(Capsule().fill(Color(.sRGB, red: 0.282, green: 0.282, blue: 0.290, opacity: 0.92)))
        .background(Capsule().fill(.ultraThinMaterial))
        .shadow(color: Color.black.opacity(0.4), radius: 15, x: 0, y: 10)
        .contextMenu {
            Button { GymRest.stop() } label: { Label("End the rest", systemImage: "forward.end") }
        }
        .accessibilityAction(named: "End the rest") { GymRest.stop() }
    }
}

struct GymStage<Picture: View, Over: View, Panel: View>: View {
    var bottomRoom: CGFloat = 110
    @ViewBuilder var picture: () -> Picture
    @ViewBuilder var over: () -> Over
    @ViewBuilder var panel: () -> Panel
    @State private var panelH: CGFloat = 0
    @State private var scrolled: CGFloat = 0

    private static var overlap: CGFloat { 40 }

    var body: some View {
        GeometryReader { g in
            let h: CGFloat = g.size.height
            let fit: CGFloat = h - panelH - bottomRoom + Self.overlap
            let pic: CGFloat = min(h * 0.66, max(h * 0.46, fit))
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
                               .init(color: GymLook.dark.opacity(0.82), location: 0.7),
                               .init(color: GymLook.dark, location: 1)],
                       startPoint: .top, endPoint: .bottom)
            .frame(height: 72)
            .allowsHitTesting(false)
    }
}

struct GymWorkoutView: View {
    let done: (GymSession) -> Void
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var link = MooLink.shared
    @State private var how = false
    @State private var details: GymLift?
    @State private var swapping = false
    @State private var adding = false
    @State private var ending = false
    @State private var binning = false
    @State private var typing: GymTyping?
    @State private var weighing: GymWeighing?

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
        .onAppear { UIApplication.shared.isIdleTimerDisabled = true }
        .onDisappear { UIApplication.shared.isIdleTimerDisabled = false }
        .sheet(item: $details) { GymLiftSheet(lift: $0) }
        .sheet(isPresented: $swapping) {
            if let s = book.live, !s.exercises.isEmpty {
                let i = cur(s)
                let ex = s.exercises[i]
                GymPickSheet(title: "Alternative", part: ex.part, muscle: GymLibrary.byID[ex.lib]?.muscle,
                             skip: Set(s.exercises.map(\.lib))) { l, _ in book.swap(i, to: l) }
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
        .sheet(item: $typing) { t in
            if let s = book.live, s.exercises.indices.contains(t.ex), s.exercises[t.ex].sets.indices.contains(t.set) {
                let st = s.exercises[t.ex].sets[t.set]
                GymNumberSheet(title: t.kg ? "Weight" : "Reps", unit: t.kg ? "kg" : "reps", value: t.kg ? st.kg : Double(st.reps),
                               step: t.kg ? 2.5 : 1, decimals: t.kg) { v in
                    if t.kg { book.setKg(t.ex, t.set, v) } else { book.setReps(t.ex, t.set, Int(v.rounded())) }
                }
            }
        }
        .sheet(item: $weighing) { GymWeightSheet(w: $0) }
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
            Text(GymText.clock(t.date.timeIntervalSince(s.start)) + " · " + book.names(s.parts)).monospacedDigit()
        }
    }

    @ViewBuilder private func menu(_ s: GymSession, _ i: Int) -> some View {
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
        return VStack(spacing: 0) {
            GymWindowTop(icon: "chevron.down", label: "Back to the app", title: "Exercise \(i + 1) / \(s.exercises.count)",
                         back: { link.tab = "moo" }) {
                clock(s)
            } menu: {
                menu(s, i)
            }
            GymStage {
                ExercisePicture(lib: ex.lib, ink: Color.white.opacity(0.92), paper: GymLook.dark, fill: true)
            } over: {
                ZStack {
                    if ex.skipped {
                        Text("Skipped").font(.system(size: 13, weight: .semibold)).foregroundStyle(GymLook.dim)
                            .padding(.horizontal, 10).padding(.vertical, 5).background(Capsule().fill(GymLook.dark2))
                            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                    }
                    GymMuscleBadge(lib: ex.lib).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottomTrailing)
                }
            } panel: {
                VStack(spacing: 10) {
                    GymHeadCard(name: ex.name,
                                more: { details = GymLibrary.byID[ex.lib] },
                                timer: { GymRest.start(Double(ex.rest)) },
                                how: { withAnimation(.snappy(duration: 0.22)) { how.toggle() } },
                                alt: { swapping = true },
                                howOn: how,
                                altOff: ex.doneSets > 0)
                    if how, let l = GymLibrary.byID[ex.lib] {
                        GymHowCard(lift: l).transition(.opacity.combined(with: .move(edge: .top)))
                    }
                    GymCalcRow {
                        weighing = GymWeighing(lib: ex.lib, name: ex.name, reps: ex.sets.first?.reps ?? 12, ex: i)
                    }
                    sets(ex, i)
                }
                .padding(.horizontal, 12)
            }
            .onSideSwipe { book.go(to: i + $0) }
        }
        .overlay(alignment: .bottom) { bottom(s, i) }
    }

    private func sets(_ ex: GymEx, _ i: Int) -> some View {
        let now = ex.sets.firstIndex { $0.done == nil }
        return VStack(spacing: 0) {
            ForEach(0..<ex.sets.count, id: \.self) { k in
                let st = ex.sets[k]
                GymSetRow(n: k + 1, kg: st.kg, reps: st.reps, mode: st.done != nil ? .done : k == now ? .now : .next,
                          onKg: { typing = GymTyping(ex: i, set: k, kg: true) },
                          onReps: { typing = GymTyping(ex: i, set: k, kg: false) },
                          onTick: { book.tick(i, k) })
                    .contextMenu {
                        if st.done == nil && ex.sets.count > 1 {
                            Button(role: .destructive) { book.removeSet(i, k) } label: { Label("Remove this set", systemImage: "minus.circle") }
                        }
                    }
            }
            Button {
                book.addSet(i)
                Haptic.tap()
            } label: {
                HStack(spacing: 6) {
                    Image(systemName: "plus").font(.system(size: 14, weight: .semibold))
                    Text("Add a set").font(.system(size: 15.5, weight: .medium))
                }
                .foregroundStyle(GymLook.light)
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.horizontal, 16)
                .padding(.top, 10)
                .padding(.bottom, 14)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
        }
        .padding(.top, 6)
        .background(GymLook.dark2)
        .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
    }

    private func bottom(_ s: GymSession, _ i: Int) -> some View {
        TimelineView(.periodic(from: .now, by: 1)) { t in
            let left = GymRest.end - t.date.timeIntervalSince1970
            let held = GymRest.held
            Group {
                if held > 0 || left > 0 {
                    GymRestPill(left: held > 0 ? held : left, paused: held > 0)
                        .padding(.horizontal, 28)
                } else {
                    HStack(spacing: 10) {
                        let last = i >= s.exercises.count - 1
                        Button {
                            if last { adding = true } else { ending = true }
                        } label: {
                            Text(last ? "Add" : "Finish").font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.white)
                                .padding(.horizontal, 24).frame(height: 56).background(Capsule().fill(GymLook.dark2))
                        }
                        .buttonStyle(.plain)
                        Button {
                            Haptic.tap()
                            if last { ending = true } else { book.go(to: i + 1) }
                        } label: {
                            HStack(spacing: 6) {
                                Text(last ? "Finish workout" : "Next: " + s.exercises[i + 1].name).lineLimit(1)
                                Image(systemName: last ? "flag.checkered" : "chevron.right").font(.system(size: 14, weight: .semibold))
                            }
                            .font(.system(size: 16, weight: .semibold))
                            .foregroundStyle(Color.black)
                            .padding(.horizontal, 20)
                            .frame(maxWidth: .infinity)
                            .frame(height: 56)
                            .background(Capsule().fill(Color.white))
                        }
                        .buttonStyle(.plain)
                    }
                    .padding(.horizontal, 16)
                }
            }
            .padding(.top, 24)
            .padding(.bottom, 8)
            .frame(maxWidth: .infinity)
            .background(LinearGradient(colors: [GymLook.dark.opacity(0), GymLook.dark], startPoint: .top, endPoint: UnitPoint(x: 0.5, y: 0.4)))
        }
    }

    private func empty(_ s: GymSession) -> some View {
        VStack(spacing: 0) {
            GymWindowTop(icon: "chevron.down", label: "Back to the app", title: "Free session", back: { link.tab = "moo" }) {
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
                        .padding(.horizontal, 24).frame(height: 56).background(Capsule().fill(GymLook.dark2))
                }
                .buttonStyle(.plain)
                Button { adding = true } label: {
                    HStack(spacing: 6) {
                        Image(systemName: "plus").font(.system(size: 14, weight: .semibold))
                        Text("Add your first exercise")
                    }
                    .font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.black)
                    .frame(maxWidth: .infinity).frame(height: 56).background(Capsule().fill(Color.white))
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

struct GymLearnView: View {
    let learn: GymLearn
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var places = Places.shared
    @Environment(\.dismiss) private var dismiss
    @State private var items: [GymLearnItem]
    @State private var i: Int
    @State private var how = false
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
                GymPickSheet(title: "Alternative", part: it.part, muscle: GymLibrary.byID[it.lib]?.muscle,
                             skip: Set(items.map(\.lib))) { l, _ in
                    if items.indices.contains(at) { items[at] = GymLearnItem(lib: l.id, part: it.part) }
                }
            }
        }
        .sheet(item: $weighing) { GymWeightSheet(w: $0) }
    }

    private func page(_ l: GymLift, _ it: GymLearnItem) -> some View {
        let last = book.last(l.id)
        return VStack(spacing: 0) {
            GymWindowTop(icon: "chevron.left", label: "Back", title: "\(learn.title) · \(i + 1) / \(items.count)", back: { dismiss() }) {
                Text(learn.note)
            } menu: {
                let mine = book.inRoutine(it.part, l.id)
                Button { book.toggleRoutine(it.part, l.id) } label: {
                    Label(mine ? "Take out of your routine" : "Add to your routine", systemImage: mine ? "minus.circle" : "plus.circle")
                }
                Button { details = l } label: { Label("More details", systemImage: "info.circle") }
                Divider()
                Button { dismiss() } label: { Label("Close", systemImage: "xmark") }
            }
            GymStage {
                ExercisePicture(lib: l.id, ink: Color.white.opacity(0.92), paper: GymLook.dark, fill: true)
            } over: {
                GymMuscleBadge(lib: l.id).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottomTrailing)
            } panel: {
                VStack(spacing: 10) {
                    GymHeadCard(name: l.title,
                                more: { details = l },
                                timer: { GymRest.start(Double(pace.rest)) },
                                how: { withAnimation(.snappy(duration: 0.22)) { how.toggle() } },
                                alt: { swapping = true },
                                howOn: how)
                    if how {
                        GymHowCard(lift: l).transition(.opacity.combined(with: .move(edge: .top)))
                    }
                    GymCalcRow {
                        weighing = GymWeighing(lib: l.id, name: l.title, reps: last?.reps ?? pace.reps, ex: nil)
                    }
                    VStack(spacing: 0) {
                        ForEach(0..<pace.sets, id: \.self) { k in
                            GymSetRow(n: k + 1, kg: last?.kg ?? 0, reps: last?.reps ?? pace.reps, mode: .locked)
                        }
                        Text(lastTime(l.id) ?? "New to you: no sets of it yet.")
                            .font(.system(size: 13.5)).foregroundStyle(GymLook.dim)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(.horizontal, 16).padding(.top, 10).padding(.bottom, 14)
                    }
                    .padding(.top, 6)
                    .background(GymLook.dark2)
                    .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
                }
                .padding(.horizontal, 12)
            }
            .onSideSwipe { d in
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
                    .background(Capsule().fill(GymLook.accent.deep))
                }
                .buttonStyle(.plain)
            } else {
                HStack(spacing: 8) {
                    Image(systemName: "lock.fill").font(.system(size: 14, weight: .semibold))
                    Text("Ticks open at the gym").lineLimit(1)
                }
                .font(.system(size: 16, weight: .medium)).foregroundStyle(GymLook.dim)
                .frame(maxWidth: .infinity).frame(height: 56)
                .background(Capsule().fill(GymLook.dark2))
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
                .background(Capsule().fill(Color.white))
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
            guard let e = s.exercises.first(where: { $0.lib == lib && $0.doneSets > 0 }) else { continue }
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
                     "When every set reaches its reps with good form, add 2.5 kg next time (1 to 2 kg on small lifts). If the last set falls two or more reps short, keep the weight. Change one thing at a time: weight, reps or rest.")
                if let ex = w.ex, let orm {
                    Button {
                        book.fill(ex, kg: GymBook.working(orm.max, reps: reps), reps: reps)
                        Haptic.bump()
                        dismiss()
                    } label: {
                        Text("Fill my sets").font(.system(size: 17, weight: .semibold)).foregroundStyle(Color.black)
                            .frame(maxWidth: .infinity).frame(height: 54).background(Capsule().fill(Color.white))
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
        guard let s, s.kg > 0 else { return "One-rep max ≈ \(max) kg" }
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
        .background(RoundedRectangle(cornerRadius: 16, style: .continuous).fill(GymLook.dark3))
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
                    .frame(maxWidth: .infinity).frame(height: 54).background(Capsule().fill(Color.white))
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
