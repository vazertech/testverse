import SwiftUI

struct GymCover: View {
    @ObservedObject private var book = GymBook.shared
    @State private var finished: GymSession?

    var body: some View {
        Group {
            if let f = finished {
                GymDoneView(session: f) {
                    finished = nil
                    MooLink.shared.tab = "moo"
                }
            } else if book.live != nil {
                GymWorkoutView { finished = $0 }
            } else {
                GymSessionSetup()
            }
        }
        .animation(.snappy(duration: 0.25), value: book.live?.id)
    }
}

struct GymSessionSetup: View {
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var places = Places.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @AppStorage("gym.minutes") private var minutes = 60
    @AppStorage("gym.pace") private var pace = "steady"
    @State private var picked: [String] = []
    @State private var dropped: Set<String> = []
    @State private var shown: GymLift?

    private var acc: Color { look.accent.color }
    private var plan: [GymEx] {
        book.plan(parts: picked, minutes: minutes, pace: GymPace.of(pace)).filter { !dropped.contains($0.lib) }
    }
    private var can: Bool { places.atGym && !plan.isEmpty }

    var body: some View {
        VStack(spacing: 0) {
            TopTitle("Workout Session") {
                TopButton(icon: "xmark", label: "Close") { link.tab = "moo" }
            }
            ScrollView {
                VStack(alignment: .leading, spacing: PageKit.gap) {
                    partsSection
                    timeSection
                    previewSection
                    if GymStart.current?.state == "new" {
                        WideButton(title: "Not working out today", quiet: true) {
                            GymStart.settle("skipped")
                            link.tab = "moo"
                        }
                    }
                }
                .padding(.horizontal, 16)
                .padding(.top, 18)
                .padding(.bottom, 24)
            }
            .background(Paper.page)
            .clipShape(TopBar.sheet)
            .safeAreaInset(edge: .bottom, spacing: 0) { startBar }
        }
        .background(Color.black.ignoresSafeArea())
        .onAppear {
            places.checkHere()
            if picked.isEmpty, let n = book.nextPart { picked = [n] }
        }
        .sheet(item: $shown) { GymLiftSheet(lift: $0) }
    }

    private var partsSection: some View {
        PageSection("Body part", icon: "figure.arms.open", note: "one or more") {
            VStack(spacing: 0) {
                ForEach(Array(book.parts.enumerated()), id: \.element.id) { i, g in
                    if i > 0 { Rectangle().fill(Paper.line).frame(height: 1).padding(.leading, 50) }
                    partRow(g)
                }
            }
            .gymCard(12)
        }
    }

    private func partRow(_ g: GymGroup) -> some View {
        let why = book.why(g.id)
        let off = !why.isEmpty
        let on = picked.contains(g.id)
        let line = off ? why : partLine(g.id)
        return Button {
            if let i = picked.firstIndex(of: g.id) { picked.remove(at: i) } else { picked.append(g.id) }
            dropped = []
            Haptic.tap()
        } label: {
            HStack(spacing: 12) {
                MuscleMap(muscles: g.muscles, dim: off).frame(width: 36, height: 56)
                VStack(alignment: .leading, spacing: 2) {
                    Text(g.name).font(.body.weight(.semibold)).foregroundStyle(off ? Color.secondary : Color.primary)
                    Text(line).font(.caption).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 6)
                Image(systemName: on ? "checkmark.circle.fill" : off ? "clock" : "circle")
                    .font(.system(size: 22)).foregroundStyle(on ? acc : Color.secondary.opacity(off ? 0.5 : 0.8))
            }
            .padding(.vertical, 6)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(off && !on)
        .opacity(off && !on ? 0.55 : 1)
        .accessibilityValue(on ? "Picked" : off ? why : "")
    }

    private func partLine(_ id: String) -> String {
        let last: String = book.lastTrained(id).map { "Last " + GymBook.ago($0) } ?? "Not trained yet"
        return last + " · \(book.routine(id).count) in routine"
    }

    private func exLine(_ e: GymEx) -> String {
        var t: String = "\(e.sets.count) × \(e.sets.first?.reps ?? 0)"
        if let l = GymText.last(book.last(e.lib)) { t += " · last " + l }
        if let p = book.part(e.part) { t += " · " + p.name }
        return t
    }

    private var timeSection: some View {
        let p = GymPace.of(pace)
        return PageSection("Details", icon: "slider.horizontal.3") {
            VStack(alignment: .leading, spacing: 12) {
                Text("Time").font(.subheadline.weight(.semibold))
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach([30, 45, 60, 75, 90], id: \.self) { m in
                            Button { minutes = m; dropped = []; Haptic.tap() } label: { GymChip(text: "\(m) min", on: minutes == m) }
                                .buttonStyle(.plain)
                        }
                    }
                }
                Text("Intensity").font(.subheadline.weight(.semibold))
                HStack(spacing: 8) {
                    ForEach(GymPace.all) { q in
                        Button { pace = q.id; Haptic.tap() } label: { GymChip(text: q.name, on: pace == q.id) }.buttonStyle(.plain)
                    }
                }
                Text("\(p.sets) sets of \(p.reps) · \(p.rest) s rest between sets").font(.footnote).foregroundStyle(.secondary)
            }
            .gymCard()
        }
    }

    @ViewBuilder private var previewSection: some View {
        let list = plan
        if !list.isEmpty {
            PageSection("Exercises", icon: "list.bullet", note: "\(list.count) from your routine") {
                VStack(spacing: 0) {
                    ForEach(Array(list.enumerated()), id: \.element.lib) { i, e in
                        if i > 0 { Rectangle().fill(Paper.line).frame(height: 1).padding(.leading, 62) }
                        HStack(spacing: 12) {
                            GymThumb(lib: e.lib, size: 50)
                            VStack(alignment: .leading, spacing: 3) {
                                Text(e.name).font(.subheadline.weight(.semibold)).lineLimit(2)
                                Text(exLine(e))
                                    .font(.caption).foregroundStyle(.secondary).lineLimit(1)
                            }
                            Spacer(minLength: 4)
                            Button { dropped.insert(e.lib); Haptic.tap() } label: {
                                Image(systemName: "xmark").font(.system(size: 12, weight: .bold)).foregroundStyle(.secondary)
                                    .frame(width: 32, height: 32).background(Circle().fill(Color(uiColor: .tertiarySystemFill)))
                            }
                            .buttonStyle(.plain)
                            .accessibilityLabel("Leave out " + e.name)
                        }
                        .padding(.vertical, 8)
                        .contentShape(Rectangle())
                        .onTapGesture { shown = GymLibrary.byID[e.lib] }
                    }
                }
                .gymCard(12)
            }
        }
    }

    private var startBar: some View {
        VStack(spacing: 10) {
            if !places.atGym {
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Image(systemName: "location.fill").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                    Text("You're not at the gym: the session starts there.").font(.footnote).foregroundStyle(.secondary)
                    Spacer(minLength: 4)
                    SectionLink(title: "Check", icon: nil) { places.checkHere() }
                }
            } else if picked.isEmpty {
                Text("Pick a body part.").font(.footnote).foregroundStyle(.secondary)
            }
            WideButton(title: "Start session", icon: "play.fill") { start() }
                .disabled(!can)
                .opacity(can ? 1 : 0.45)
        }
        .padding(.horizontal, 16)
        .padding(.top, 12)
        .padding(.bottom, 8)
        .background(Paper.page)
    }

    private func start() {
        guard can else { return }
        let place = GymStart.current?.place ?? places.places.first(where: \.isGym)?.name ?? "Gym"
        book.start(parts: picked, minutes: minutes, pace: GymPace.of(pace), exercises: plan, place: place)
        link.tab = "gymlive"
    }
}

private struct GymTyping: Identifiable {
    let id = UUID()
    let ex: Int
    let set: Int
    let kg: Bool
}

struct GymWorkoutView: View {
    let done: (GymSession) -> Void
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @State private var how: GymLift?
    @State private var swapping = false
    @State private var adding = false
    @State private var ending = false
    @State private var binning = false
    @State private var typing: GymTyping?
    @State private var typed = ""

    init(done: @escaping (GymSession) -> Void) { self.done = done }

    private var acc: Color { look.accent.color }

    var body: some View {
        if let s = book.live, !s.exercises.isEmpty {
            let i = min(max(0, s.current), s.exercises.count - 1)
            page(s, i)
        }
    }

    private func page(_ s: GymSession, _ i: Int) -> some View {
        let ex = s.exercises[i]
        return VStack(spacing: 0) {
            top(s, i)
            ScrollView {
                VStack(alignment: .leading, spacing: 18) {
                    picture(ex)
                    heading(ex)
                    dots(s, i)
                    actions(ex)
                    sets(ex, i)
                }
                .padding(.horizontal, 16)
                .padding(.top, 18)
                .padding(.bottom, 20)
            }
            .background(Paper.page)
            .clipShape(TopBar.sheet)
            .onSideSwipe { book.go(to: i + $0) }
            .safeAreaInset(edge: .bottom, spacing: 0) { bottom(s, i) }
        }
        .background(Color.black.ignoresSafeArea())
        .onAppear { UIApplication.shared.isIdleTimerDisabled = true }
        .onDisappear { UIApplication.shared.isIdleTimerDisabled = false }
        .sheet(item: $how) { GymLiftSheet(lift: $0) }
        .sheet(isPresented: $swapping) {
            GymPickSheet(title: "Alternative", part: ex.part, muscle: GymLibrary.byID[ex.lib]?.muscle,
                         skip: Set(s.exercises.map(\.lib))) { l, _ in book.swap(i, to: l) }
        }
        .sheet(isPresented: $adding) {
            GymPickSheet(title: "Add an exercise", part: ex.part, muscle: nil, skip: Set(s.exercises.map(\.lib))) { l, p in
                book.add(l, part: p)
            }
        }
        .confirmationDialog("Finish this workout?", isPresented: $ending, titleVisibility: .visible) {
            Button("Finish") { finish() }
            Button("Keep going", role: .cancel) {}
        } message: {
            Text(s.doneSets == 0 ? "No set is ticked yet, so nothing is kept." : "\(s.doneSets) sets go in your log.")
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
        .alert(typing?.kg == true ? "Weight (kg)" : "Reps", isPresented: Binding(get: { typing != nil }, set: { if !$0 { typing = nil } })) {
            TextField(typing?.kg == true ? "kg" : "reps", text: $typed)
                .keyboardType(typing?.kg == true ? .decimalPad : .numberPad)
            Button("Set") { apply() }
            Button("Cancel", role: .cancel) { typing = nil }
        }
    }

    private func top(_ s: GymSession, _ i: Int) -> some View {
        HStack(spacing: 10) {
            TopButton(icon: "chevron.down", label: "Back to the app") { link.tab = "moo" }
            Spacer(minLength: 4)
            VStack(spacing: 2) {
                Text("Exercise \(i + 1) / \(s.exercises.count)").font(.headline).foregroundStyle(TopBar.ink)
                TimelineView(.periodic(from: .now, by: 1)) { t in
                    Text(GymText.clock(t.date.timeIntervalSince(s.start)))
                        .font(.caption.weight(.semibold)).monospacedDigit().foregroundStyle(TopBar.dim)
                }
            }
            Spacer(minLength: 4)
            Menu {
                Button { adding = true } label: { Label("Add an exercise", systemImage: "plus") }
                Button { book.skip(i) } label: { Label("Skip this one", systemImage: "forward") }
                Divider()
                Button { ending = true } label: { Label("Finish workout", systemImage: "flag.checkered") }
                Button(role: .destructive) { binning = true } label: { Label("Throw away", systemImage: "trash") }
            } label: {
                TopButton.face("ellipsis")
            }
            .accessibilityLabel("Workout menu")
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 12)
        .background(Color.black)
    }

    private func picture(_ ex: GymEx) -> some View {
        ExercisePicture(lib: ex.lib)
            .frame(height: 230).frame(maxWidth: .infinity)
            .padding(12)
            .background(RoundedRectangle(cornerRadius: 24, style: .continuous).fill(Color.white)
                .shadow(color: Color.black.opacity(0.08), radius: 14, x: 0, y: 4))
            .overlay(alignment: .topLeading) {
                if ex.skipped { GymChip(text: "Skipped", dim: true).padding(12) }
            }
    }

    private func heading(_ ex: GymEx) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(ex.name).font(.title2.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
            Text([book.part(ex.part)?.name, GymLibrary.byID[ex.lib]?.gear].compactMap { $0 }.joined(separator: " · "))
                .font(.subheadline).foregroundStyle(.secondary)
        }
    }

    private func dots(_ s: GymSession, _ i: Int) -> some View {
        HStack(spacing: 6) {
            ForEach(s.exercises.indices, id: \.self) { k in
                let e = s.exercises[k]
                Capsule()
                    .fill(k == i ? acc : e.finished ? acc.opacity(0.4) : Color.primary.opacity(0.1))
                    .frame(width: k == i ? 24 : 10, height: 6)
                    .frame(height: 20)
                    .contentShape(Rectangle())
                    .onTapGesture { book.go(to: k); Haptic.tap() }
            }
        }
        .animation(.snappy(duration: 0.2), value: i)
        .accessibilityHidden(true)
    }

    private func actions(_ ex: GymEx) -> some View {
        HStack(spacing: 10) {
            pill("timer", "Timer") { GymRest.start(Double(ex.rest)); Haptic.tap() }
            pill("book", "How to") { how = GymLibrary.byID[ex.lib] }
            pill("arrow.triangle.swap", "Alternative") { swapping = true }
                .disabled(ex.doneSets > 0)
                .opacity(ex.doneSets > 0 ? 0.4 : 1)
        }
    }

    private func pill(_ icon: String, _ label: String, _ go: @escaping () -> Void) -> some View {
        Button(action: go) {
            VStack(spacing: 6) {
                Image(systemName: icon).font(.system(size: 17, weight: .semibold)).foregroundStyle(acc)
                Text(label).font(.caption.weight(.semibold)).foregroundStyle(Color.primary)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 12)
            .background(RoundedRectangle(cornerRadius: 16, style: .continuous).fill(Color(uiColor: .tertiarySystemFill)))
        }
        .buttonStyle(.plain)
    }

    private func sets(_ ex: GymEx, _ i: Int) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .firstTextBaseline) {
                Text("Sets").font(.headline)
                Spacer()
                if let l = GymText.last(book.last(ex.lib)) { Text("Last " + l).font(.caption).foregroundStyle(.secondary) }
            }
            HStack(spacing: 8) {
                Text("Set").frame(width: 34)
                Text("kg").frame(maxWidth: .infinity)
                Text("Reps").frame(maxWidth: .infinity)
                Color.clear.frame(width: 44, height: 1)
            }
            .font(.caption.weight(.semibold)).foregroundStyle(.secondary)
            ForEach(0..<ex.sets.count, id: \.self) { k in setRow(ex, i, k) }
            HStack {
                Button { book.addSet(i); Haptic.tap() } label: { Label("Add set", systemImage: "plus") }
                Spacer()
                if ex.sets.count > 1, ex.sets.last?.done == nil {
                    Button { book.dropSet(i); Haptic.tap() } label: { Label("Remove set", systemImage: "minus") }
                }
            }
            .buttonStyle(.plain)
            .font(.subheadline.weight(.semibold))
            .foregroundStyle(acc)
            .padding(.top, 2)
        }
    }

    private func setRow(_ ex: GymEx, _ i: Int, _ k: Int) -> some View {
        let st = ex.sets[k]
        let on = st.done != nil
        return HStack(spacing: 8) {
            Text("\(k + 1)").font(.subheadline.weight(.semibold)).monospacedDigit()
                .foregroundStyle(on ? Color.white : Color.primary)
                .frame(width: 34, height: 34)
                .background(Circle().fill(on ? acc : Color(uiColor: .tertiarySystemFill)))
            stepper(GymText.kg(st.kg), minus: { book.setKg(i, k, st.kg - 2.5) }, plus: { book.setKg(i, k, st.kg + 2.5) }) {
                typed = st.kg > 0 ? GymText.kg(st.kg) : ""
                typing = GymTyping(ex: i, set: k, kg: true)
            }
            stepper("\(st.reps)", minus: { book.setReps(i, k, st.reps - 1) }, plus: { book.setReps(i, k, st.reps + 1) }) {
                typed = "\(st.reps)"
                typing = GymTyping(ex: i, set: k, kg: false)
            }
            Button { book.tick(i, k) } label: {
                Image(systemName: on ? "checkmark.circle.fill" : "checkmark.circle")
                    .font(.system(size: 30, weight: .regular))
                    .foregroundStyle(on ? acc : Color.secondary.opacity(0.6))
                    .frame(width: 44, height: 44)
            }
            .buttonStyle(.plain)
            .accessibilityLabel(on ? "Set \(k + 1) done" : "Tick set \(k + 1)")
        }
        .padding(6)
        .background(RoundedRectangle(cornerRadius: 18, style: .continuous).fill(on ? acc.opacity(0.10) : Paper.card)
            .shadow(color: Color.black.opacity(on ? 0 : 0.06), radius: 8, x: 0, y: 2))
    }

    private func stepper(_ value: String, minus: @escaping () -> Void, plus: @escaping () -> Void,
                         type: @escaping () -> Void) -> some View {
        HStack(spacing: 0) {
            Button { minus(); Haptic.tap() } label: { Image(systemName: "minus").frame(width: 30, height: 36) }
            Text(value).font(.body.weight(.semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
                .frame(maxWidth: .infinity, minHeight: 36)
                .contentShape(Rectangle())
                .onTapGesture(perform: type)
            Button { plus(); Haptic.tap() } label: { Image(systemName: "plus").frame(width: 30, height: 36) }
        }
        .buttonStyle(.plain)
        .font(.system(size: 13, weight: .bold))
        .background(Capsule().fill(Color(uiColor: .tertiarySystemFill)))
        .frame(maxWidth: .infinity)
    }

    private func apply() {
        guard let t = typing else { return }
        typing = nil
        let v = typed.replacingOccurrences(of: ",", with: ".").trimmingCharacters(in: .whitespaces)
        if t.kg { if let kg = Double(v) { book.setKg(t.ex, t.set, kg) } } else if let r = Int(v) { book.setReps(t.ex, t.set, r) }
    }

    private func bottom(_ s: GymSession, _ i: Int) -> some View {
        VStack(spacing: 10) {
            TimelineView(.periodic(from: .now, by: 1)) { t in
                let left = GymRest.end - t.date.timeIntervalSince1970
                if left > 0 { rest(left) }
            }
            if i < s.exercises.count - 1 {
                WideButton(title: "Next: " + s.exercises[i + 1].name, icon: "arrow.right") { book.go(to: i + 1); Haptic.tap() }
                    .lineLimit(1)
            } else {
                WideButton(title: "Finish workout", icon: "flag.checkered") { ending = true }
            }
        }
        .padding(.horizontal, 16)
        .padding(.top, 10)
        .padding(.bottom, 8)
        .background(Paper.page)
    }

    private func rest(_ left: Double) -> some View {
        HStack(spacing: 8) {
            Button { GymRest.add(-15); Haptic.tap() } label: { Text("−15s").frame(width: 56, height: 40) }
            VStack(spacing: 2) {
                Text("Rest").font(.caption.weight(.semibold)).foregroundStyle(TopBar.dim)
                Text(GymText.clock(left)).font(.system(size: 24, weight: .semibold)).monospacedDigit()
            }
            .frame(maxWidth: .infinity)
            Button { GymRest.add(15); Haptic.tap() } label: { Text("+15s").frame(width: 56, height: 40) }
            Button { GymRest.stop(); Haptic.tap() } label: {
                Image(systemName: "forward.fill").frame(width: 40, height: 40)
            }
            .accessibilityLabel("End the rest")
        }
        .buttonStyle(.plain)
        .font(.subheadline.weight(.semibold))
        .foregroundStyle(Color.white)
        .padding(.horizontal, 8)
        .padding(.vertical, 8)
        .background(alignment: .leading) {
            GeometryReader { g in
                ZStack(alignment: .leading) {
                    RoundedRectangle(cornerRadius: 20, style: .continuous).fill(Color.black)
                    RoundedRectangle(cornerRadius: 20, style: .continuous).fill(acc.opacity(0.35))
                        .frame(width: g.size.width * CGFloat(min(1, max(0, left / GymRest.len))))
                }
            }
        }
        .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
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

struct GymPickSheet: View {
    let title: String
    let part: String
    let muscle: String?
    let skip: Set<String>
    let pick: (GymLift, String) -> Void
    @ObservedObject private var book = GymBook.shared
    @Environment(\.dismiss) private var dismiss
    @State private var group: String
    @State private var q = ""

    init(title: String, part: String, muscle: String?, skip: Set<String>, pick: @escaping (GymLift, String) -> Void) {
        self.title = title
        self.part = part
        self.muscle = muscle
        self.skip = skip
        self.pick = pick
        _group = State(initialValue: part)
    }

    private var list: [GymLift] {
        let all = book.lifts(group).filter { !skip.contains($0.id) }
        let found = q.isEmpty ? all : all.filter { $0.title.localizedCaseInsensitiveContains(q) }
        guard let muscle else { return found }
        return found.filter { $0.muscle == muscle } + found.filter { $0.muscle != muscle }
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    if muscle == nil {
                        ScrollView(.horizontal, showsIndicators: false) {
                            HStack(spacing: 8) {
                                ForEach(book.parts) { g in
                                    Button { group = g.id } label: { GymChip(text: g.name, on: group == g.id) }.buttonStyle(.plain)
                                }
                            }
                        }
                    }
                    LazyVStack(spacing: 0) {
                        ForEach(Array(list.enumerated()), id: \.element.id) { i, l in
                            if i > 0 { Rectangle().fill(Paper.line).frame(height: 1).padding(.leading, 66) }
                            Button {
                                pick(l, group)
                                Haptic.tap()
                                dismiss()
                            } label: {
                                HStack(spacing: 12) {
                                    GymThumb(lib: l.id, size: 54)
                                    VStack(alignment: .leading, spacing: 3) {
                                        Text(l.title).font(.subheadline.weight(.semibold)).lineLimit(2)
                                        Text(GymText.tags(l, last: book.last(l.id)))
                                            .font(.caption).foregroundStyle(.secondary).lineLimit(1)
                                    }
                                    Spacer(minLength: 4)
                                    if book.inRoutine(group, l.id) {
                                        Image(systemName: "star.fill").font(.system(size: 12)).foregroundStyle(Look.shared.accent.color)
                                    }
                                }
                                .padding(.vertical, 8)
                                .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .gymCard(12)
                }
                .padding(16)
            }
            .background(Paper.page)
            .searchable(text: $q, prompt: "Find an exercise")
            .navigationTitle(title)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) { Button("Close") { dismiss() } }
            }
        }
        .presentationDragIndicator(.visible)
    }
}

struct GymDoneView: View {
    let session: GymSession
    let close: () -> Void
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var link = MooLink.shared

    var body: some View {
        let s = book.saved.sessions.first { $0.id == session.id } ?? session
        let acc = Look.shared.accent.color
        VStack(spacing: 0) {
            TopTitle("Workout done") {
                TopButton(icon: "xmark", label: "Close") { close() }
            }
            ScrollView {
                VStack(alignment: .leading, spacing: PageKit.gap) {
                    VStack(alignment: .leading, spacing: 8) {
                        Image(systemName: "checkmark.seal.fill").font(.system(size: 40)).foregroundStyle(acc)
                        Text(GymStart.join(s.trained.compactMap { book.part($0)?.name }))
                            .font(.title2.weight(.semibold))
                        Text(roundLine).font(.subheadline).foregroundStyle(.secondary)
                    }
                    HStack(spacing: 10) {
                        stat("Time", GymText.clock((s.end ?? Date()).timeIntervalSince(s.start)))
                        stat("Sets", "\(s.doneSets)")
                        stat("Lifted", s.volume > 0 ? "\(Int(s.volume)) kg" : "–")
                    }
                    PageSection("Exercises", icon: "list.bullet") {
                        VStack(spacing: 0) {
                            ForEach(Array(s.exercises.filter { $0.doneSets > 0 }.enumerated()), id: \.element.id) { i, e in
                                if i > 0 { Rectangle().fill(Paper.line).frame(height: 1).padding(.leading, 62) }
                                HStack(spacing: 12) {
                                    GymThumb(lib: e.lib, size: 50)
                                    VStack(alignment: .leading, spacing: 3) {
                                        Text(e.name).font(.subheadline.weight(.semibold)).lineLimit(2)
                                        Text(e.sets.filter { $0.done != nil }.map { GymText.last($0) ?? "" }.joined(separator: ", "))
                                            .font(.caption).foregroundStyle(.secondary).lineLimit(2)
                                    }
                                    Spacer(minLength: 0)
                                }
                                .padding(.vertical, 8)
                            }
                        }
                        .gymCard(12)
                    }
                    Text(syncLine(s))
                        .font(.footnote).foregroundStyle(.secondary)
                }
                .padding(.horizontal, 16)
                .padding(.top, 18)
                .padding(.bottom, 24)
            }
            .background(Paper.page)
            .clipShape(TopBar.sheet)
            .safeAreaInset(edge: .bottom, spacing: 0) {
                WideButton(title: "Done", icon: "checkmark") { close() }
                    .padding(.horizontal, 16).padding(.top, 10).padding(.bottom, 8)
                    .background(Paper.page)
            }
        }
        .background(Color.black.ignoresSafeArea())
    }

    private func syncLine(_ s: GymSession) -> String {
        if s.sync.done { return s.sync.note.isEmpty ? "Moo has it." : "Kept on this phone (\(s.sync.note))." }
        return link.on ? "Sending it to Moo…" : "Saved on this phone: it goes to Moo by itself when she's on."
    }

    private var roundLine: String {
        let n = book.parts.count, d = book.roundDone
        return d == 0 ? "Round \(book.saved.rounds - 1) complete: a new round begins." : "Round \(book.saved.rounds): \(d) of \(n) parts done."
    }

    private func stat(_ label: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(label).font(.caption.weight(.medium)).foregroundStyle(.secondary)
            Text(value).font(.system(size: 19, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
        }
        .gymCard(12, radius: 16)
    }
}

struct GymMiniBar: View {
    @ObservedObject private var book = GymBook.shared

    var body: some View {
        if let s = book.live {
            let ex = s.exercises.indices.contains(s.current) ? s.exercises[s.current] : nil
            Button {
                Haptic.tap()
                MooLink.shared.tab = "gymlive"
            } label: {
                HStack(spacing: 10) {
                    Circle().fill(Look.shared.accent.bright).frame(width: 8, height: 8)
                    VStack(alignment: .leading, spacing: 1) {
                        Text("Workout in progress").font(.caption.weight(.semibold)).foregroundStyle(TopBar.dim)
                        Text(ex?.name ?? "Workout").font(.subheadline.weight(.semibold)).foregroundStyle(TopBar.ink).lineLimit(1)
                    }
                    Spacer(minLength: 6)
                    TimelineView(.periodic(from: .now, by: 1)) { t in
                        Text(GymText.clock(t.date.timeIntervalSince(s.start)))
                            .font(.subheadline.weight(.semibold)).monospacedDigit().foregroundStyle(TopBar.ink)
                    }
                    Image(systemName: "chevron.up").font(.system(size: 12, weight: .bold)).foregroundStyle(TopBar.dim)
                }
                .padding(.horizontal, 14)
                .frame(height: 50)
                .background(RoundedRectangle(cornerRadius: 16, style: .continuous).fill(TopBar.button))
                .padding(.horizontal, 12)
                .padding(.top, 8)
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Workout in progress, back to it")
        }
    }
}
