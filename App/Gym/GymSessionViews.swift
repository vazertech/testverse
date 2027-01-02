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

struct GymSwapAt: Identifiable {
    let id = UUID()
    let index: Int
}

struct GymSessionSetup: View {
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var places = Places.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @State private var picked: [String] = []
    @State private var count = 5
    @State private var minutes = 60
    @State private var pace = "steady"
    @State private var free = false
    @State private var day = ""
    @State private var list: [GymEx] = []
    @State private var loaded = false
    @State private var adding = false
    @State private var swapAt: GymSwapAt?
    @State private var learn: GymLearn?

    private static let times = [30, 45, 60, 75, 90]
    private var acc: Color { GymLook.acc }
    private var can: Bool { places.atGym && (free || !list.isEmpty) }

    var body: some View {
        VStack(spacing: 0) {
            top
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    Text(day.isEmpty ? "Pick a part, set your time, hit start. Your phone keeps every set."
                         : "Your plan picked today's exercises and weights. Swap any for one that trains the same muscle.")
                        .font(.system(size: 15)).foregroundStyle(.secondary)
                    dayChips
                    if day.isEmpty { title("Body part").padding(.top, 20); partChips }
                    if day.isEmpty && !free {
                        HStack(alignment: .firstTextBaseline) {
                            title("Exercises")
                            Spacer()
                            (Text("\(count) ").font(.system(size: 20)).foregroundColor(.primary)
                             + Text("exercises · \(list.reduce(0) { $0 + $1.sets.count }) sets").font(.system(size: 15)).foregroundColor(.secondary))
                                .monospacedDigit()
                        }
                        .padding(.top, 24)
                        GymRuler(value: $count, range: 2...8)
                            .padding(.top, 6)
                    }
                    if day.isEmpty {
                    title("Time").padding(.top, 24)
                    dials
                    Button {
                        free.toggle()
                        Haptic.tap()
                    } label: {
                        HStack(spacing: 10) {
                            Image(systemName: free ? "checkmark.square.fill" : "square")
                                .font(.system(size: 22)).foregroundStyle(free ? acc : Color.secondary.opacity(0.5))
                            Text("Start a free session (add exercises as you go)").font(.system(size: 16)).foregroundStyle(Color.primary)
                                .multilineTextAlignment(.leading)
                        }
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .padding(.top, 14)
                    title("Intensity").padding(.top, 24)
                    paces
                    }
                    if !free { exercises }
                    if GymStart.current?.state == "new" {
                        Button {
                            GymStart.settle("skipped")
                            link.tab = "moo"
                        } label: {
                            Text("Not working out today").font(.system(size: 15, weight: .medium)).foregroundStyle(.secondary)
                                .frame(maxWidth: .infinity).padding(.vertical, 14)
                        }
                        .buttonStyle(.plain)
                        .padding(.top, 18)
                    }
                }
                .padding(.horizontal, 18)
                .padding(.top, 18)
                .padding(.bottom, 24)
            }
            .background(GymLook.card)
            .clipShape(TopBar.sheet)
            .safeAreaInset(edge: .bottom, spacing: 0) { startBar }
        }
        .background(TopBar.ground)
        .onAppear(perform: load)
        .onChange(of: picked) { _, _ in rebuild() }
        .onChange(of: count) { _, _ in recount() }
        .onChange(of: pace) { _, _ in repace() }
        .onChange(of: day) { _, _ in rebuild() }
        .sheet(isPresented: $adding) {
            GymPickSheet(title: "Add an exercise", part: picked.first ?? book.nextPart ?? book.parts.first?.id ?? "chest",
                         muscle: nil, skip: Set(list.map(\.lib))) { l, p in
                let e = book.exercise(l, part: p, pace: GymPace.of(pace))
                list.insert(e, at: day.isEmpty ? list.count : GymPlan.place(p, in: list))
                count = min(8, max(count, list.count))
            }
        }
        .sheet(item: $swapAt) { w in
            if list.indices.contains(w.index) {
                let e = list[w.index]
                GymPickSheet(title: "Swap", part: e.part, muscle: GymLibrary.byID[e.lib]?.muscle,
                             skip: Set(list.map(\.lib)), like: e.lib, slot: GymPlan.slot(e.slot),
                             note: GymText.keeps(e)) { l, _ in put(l, at: w.index) }
            }
        }
        .fullScreenCover(item: $learn) { GymLearnView(learn: $0) }
    }

    private func title(_ t: String) -> some View {
        Text(t).font(.system(size: 21, weight: .medium)).kerning(-0.2)
    }

    private func put(_ l: GymLift, at i: Int) {
        guard list.indices.contains(i) else { return }
        list[i] = book.other(list[i], l, pace: GymPace.of(pace))
    }

    private var top: some View {
        HStack(spacing: 10) {
            TopButton(icon: "chevron.left", label: "My Workout") { GymStart.openGymPage() }
            Spacer(minLength: 4)
            Text("Workout Session").font(.system(size: 17, weight: .semibold)).foregroundStyle(TopBar.ink)
            Spacer(minLength: 4)
            TopButton(icon: "xmark", label: "Close") { link.tab = "moo" }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 12)
        .background(TopBar.ground)
    }

    private var dayChips: some View {
        GymFlow(spacing: 8) {
            ForEach(GymPlan.days) { d in
                Button { free = false; day = d.id; Haptic.tap() } label: { GymChip(text: d.name, on: day == d.id) }.buttonStyle(.plain)
            }
            Button { day = ""; Haptic.tap() } label: { GymChip(text: "Body parts", on: day.isEmpty) }.buttonStyle(.plain)
        }
        .padding(.top, 14)
    }

    private var partChips: some View {
        let parts = book.parts
        let offs = parts.filter { !book.why($0.id).isEmpty && !picked.contains($0.id) }
        return VStack(alignment: .leading, spacing: 10) {
            GymFlow(spacing: 8) {
                ForEach(parts) { g in
                    let on = picked.contains(g.id)
                    let off = !on && !book.why(g.id).isEmpty
                    Button {
                        if let i = picked.firstIndex(of: g.id) { picked.remove(at: i) } else { picked.append(g.id) }
                        Haptic.tap()
                    } label: {
                        GymChip(text: g.name, on: on, off: off)
                    }
                    .buttonStyle(.plain)
                    .disabled(off)
                    .accessibilityValue(on ? "Picked" : off ? book.why(g.id) : "")
                }
            }
            .padding(.top, 12)
            if !offs.isEmpty {
                let left = parts.count - book.roundDone
                Text("Crossed out: " + offs.map { "\($0.name) (\(book.why($0.id).lowercased()))" }.joined(separator: ", ")
                     + ". \(left) part\(left == 1 ? "" : "s") left, then a new round.")
                    .font(.system(size: 13)).foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            } else if picked.isEmpty && !free {
                Text("Pick one or more.").font(.system(size: 13)).foregroundStyle(.secondary)
            }
        }
    }

    private var dials: some View {
        HStack(spacing: 0) {
            ForEach(Self.times, id: \.self) { m in
                let short = !free && m < (count - 1) * 10
                Button {
                    minutes = m
                    if short { count = max(2, m / 10 + 1) }
                    Haptic.tap()
                } label: {
                    GymDial(minutes: m, on: minutes == m, off: short)
                }
                .buttonStyle(.plain)
                .frame(maxWidth: .infinity)
                .accessibilityLabel("\(m) minutes")
                .accessibilityAddTraits(minutes == m ? .isSelected : [])
            }
        }
        .padding(.top, 12)
    }

    private var paces: some View {
        let p = GymPace.of(pace)
        return VStack(alignment: .leading, spacing: 10) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    ForEach(GymPace.all) { q in
                        Button {
                            pace = q.id
                            Haptic.tap()
                        } label: { GymChip(text: q.name, on: pace == q.id) }
                        .buttonStyle(.plain)
                    }
                }
            }
            .padding(.top, 12)
            Text("\(p.name): \(p.sets) sets of \(p.reps), \(p.rest) s rest.").font(.system(size: 13)).foregroundStyle(.secondary)
        }
    }

    private func line(_ e: GymEx) -> String {
        GymText.goal(e) + (book.last(e.lib) == nil ? " · new" : "")
    }

    private var exercises: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .firstTextBaseline) {
                title(GymPlan.day(day)?.name ?? "Your exercises")
                Spacer()
                Button { adding = true } label: {
                    Text("Add").font(.system(size: 15, weight: .semibold)).foregroundStyle(acc)
                }
                .buttonStyle(.plain)
                .disabled(list.count >= 8)
            }
            .padding(.top, 26)
            .padding(.bottom, 6)
            if list.isEmpty {
                Text(picked.isEmpty ? "Pick a body part and its exercises show here." : "Nothing in the routine for this yet: tap Add.")
                    .font(.system(size: 15)).foregroundStyle(.secondary).padding(.vertical, 10)
            }
            ForEach(Array(list.enumerated()), id: \.element.id) { i, e in
                if i > 0 { Rectangle().fill(GymLook.rule).frame(height: 1).padding(.leading, 58) }
                if day.isEmpty {
                    row(i, e)
                        .draggable(e.id) {
                            HStack(spacing: 10) {
                                GymThumb(lib: e.lib, size: 40)
                                Text(e.name).font(.system(size: 15, weight: .medium)).lineLimit(1)
                            }
                            .padding(8)
                            .background(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous).fill(GymLook.card))
                        }
                        .dropDestination(for: String.self) { ids, _ in moveTo(ids.first, e.id) }
                } else {
                    row(i, e)
                }
            }
            if list.count > 1 {
                Text(day.isEmpty ? "Hold one and drag it onto another to change the order."
                     : "In the plan's order: big lifts while you're fresh, arms last.")
                    .font(.system(size: 13)).foregroundStyle(.secondary).padding(.top, 8)
            }
        }
    }

    private func row(_ i: Int, _ e: GymEx) -> some View {
        HStack(spacing: 12) {
            Button {
                learn = GymLearn(title: "Your session", note: "Today's exercises",
                                 items: list.map { GymLearnItem(lib: $0.lib, part: $0.part, goal: $0) }, start: i,
                                 today: { at, l in put(l, at: at) })
            } label: {
                HStack(spacing: 12) {
                    GymThumb(lib: e.lib, size: 46)
                    VStack(alignment: .leading, spacing: 2) {
                        if !day.isEmpty { GymPartLabel(part: e.part) }
                        Text(e.name).font(.system(size: 15.5, weight: .medium)).lineLimit(2)
                            .multilineTextAlignment(.leading).foregroundStyle(Color.primary)
                        Text(line(e)).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
                    }
                    Spacer(minLength: 4)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            Button { swapAt = GymSwapAt(index: i) } label: {
                Image(systemName: "arrow.left.arrow.right").font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(Color.secondary.opacity(0.7))
                    .frame(width: 44, height: 44).contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Swap " + e.name)
        }
        .padding(.vertical, 5)
        .contextMenu {
            Button { swapAt = GymSwapAt(index: i) } label: { Label("Swap", systemImage: "arrow.left.arrow.right") }
            Button(role: .destructive) { leaveOut(i) } label: { Label("Leave out", systemImage: "minus.circle") }
        }
    }

    private func moveTo(_ id: String?, _ target: String) -> Bool {
        guard let id, id != target, let from = list.firstIndex(where: { $0.id == id }),
              let to = list.firstIndex(where: { $0.id == target }) else { return false }
        withAnimation(.snappy(duration: 0.25)) {
            list.move(fromOffsets: IndexSet(integer: from), toOffset: to > from ? to + 1 : to)
        }
        Haptic.tap()
        return true
    }

    private func leaveOut(_ i: Int) {
        guard list.indices.contains(i) else { return }
        list.remove(at: i)
        if count > max(2, list.count) { count = max(2, list.count) }
        Haptic.tap()
    }

    private var startBar: some View {
        VStack(spacing: 10) {
            if !places.atGym {
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Image(systemName: "location.fill").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                    Text("You're not at the gym: the session starts there.").font(.footnote).foregroundStyle(.secondary)
                    Spacer(minLength: 4)
                    Button("Check") { places.checkHere() }
                        .font(.footnote.weight(.semibold)).foregroundStyle(acc)
                }
            }
            GymStartBar(height: 60, off: !can) { start() }
                .disabled(!can)
        }
        .padding(.horizontal, 12)
        .padding(.top, 12)
        .padding(.bottom, 8)
        .background(
            LinearGradient(colors: [GymLook.card.opacity(0), GymLook.card], startPoint: .top, endPoint: UnitPoint(x: 0.5, y: 0.3))
        )
    }

    private func load() {
        places.checkHere()
        guard !loaded else { return }
        loaded = true
        minutes = book.planMinutes
        pace = book.planPace
        count = book.planCount
        if let n = book.nextPart { picked = [n] }
        if book.onPlan { day = book.nextDay.id }
        rebuild()
    }

    private func rebuild() {
        if let d = GymPlan.day(day) {
            list = book.planned(d)
            return
        }
        list = picked.isEmpty ? [] : book.plan(parts: picked, count: count, pace: GymPace.of(pace))
    }

    private func recount() {
        guard day.isEmpty else { return }
        if !free && minutes < (count - 1) * 10 {
            minutes = Self.times.first { $0 >= (count - 1) * 10 } ?? 90
        }
        if count < list.count {
            var out = list
            while out.count > count {
                let n = Dictionary(grouping: out, by: \.part).mapValues(\.count)
                let most = n.values.max() ?? 0
                guard let k = out.lastIndex(where: { n[$0.part] == most }) else { break }
                out.remove(at: k)
            }
            list = out
        } else if count > list.count, !picked.isEmpty {
            var out = list
            let have = Set(out.map(\.lib))
            for e in book.turns(picked, count: 8, pace: GymPace.of(pace)) where out.count < count && !have.contains(e.lib) {
                out.insert(e, at: GymPlan.place(e.part, in: out))
            }
            list = out
        }
    }

    private func repace() {
        guard day.isEmpty else { return }
        let p = GymPace.of(pace)
        list = list.map { e in GymLibrary.byID[e.lib].map { book.exercise($0, part: e.part, pace: p) } ?? e }
    }

    private func start() {
        guard can else { return }
        if day.isEmpty { book.setDefaults(minutes: minutes, pace: pace) }
        let place = GymStart.current?.place ?? places.places.first(where: \.isGym)?.name ?? "Gym"
        let d = GymPlan.day(day)
        var parts = d == nil ? picked : []
        if !free { for e in list where !parts.contains(e.part) { parts.append(e.part) } }
        book.start(parts: parts, minutes: d == nil ? minutes : book.about(list.map { (sets: $0.sets.count, rest: $0.rest) }), pace: GymPace.of(pace), exercises: free ? [] : list, place: place, free: free,
                   day: d?.id)
        link.tab = "gymlive"
    }
}

struct GymRuler: View {
    @Binding var value: Int
    let range: ClosedRange<Int>

    var body: some View {
        GeometryReader { g in
            let span = CGFloat(range.upperBound - range.lowerBound)
            let w = g.size.width - 12
            let step = w / span
            let x = 6 + CGFloat(value - range.lowerBound) * step
            ZStack(alignment: .topLeading) {
                ForEach(0...(Int(span) * 5), id: \.self) { k in
                    let big = k % 5 == 0
                    Rectangle()
                        .fill(big ? Color.primary.opacity(0.75) : Color.secondary.opacity(0.45))
                        .frame(width: 1.4, height: big ? 18 : 9)
                        .offset(x: 6 + CGFloat(k) * step / 5 - 0.7, y: 38 - (big ? 18 : 9))
                }
                ForEach(range, id: \.self) { n in
                    Text("\(n)")
                        .font(.system(size: 12, weight: n == value ? .semibold : .regular)).monospacedDigit()
                        .foregroundStyle(n == value ? Color.primary : Color.secondary)
                        .frame(width: 24)
                        .offset(x: 6 + CGFloat(n - range.lowerBound) * step - 12, y: 42)
                }
                GymTriangle().fill(GymLook.acc).frame(width: 20, height: 16).offset(x: x - 10, y: 0)
                    .animation(.snappy(duration: 0.18), value: value)
            }
            .contentShape(Rectangle())
            .gesture(DragGesture(minimumDistance: 0).onChanged { d in
                let n = range.lowerBound + Int(((d.location.x - 6) / step).rounded())
                let v = min(range.upperBound, max(range.lowerBound, n))
                if v != value {
                    value = v
                    Haptic.tap()
                }
            })
        }
        .frame(height: 58)
        .accessibilityElement()
        .accessibilityLabel("Exercises")
        .accessibilityValue("\(value)")
        .accessibilityAdjustableAction { d in
            switch d {
            case .increment: value = min(range.upperBound, value + 1)
            case .decrement: value = max(range.lowerBound, value - 1)
            @unknown default: break
            }
        }
    }
}

struct GymTriangle: Shape {
    func path(in r: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: r.minX + 1, y: r.minY + 1))
        p.addLine(to: CGPoint(x: r.maxX - 1, y: r.minY + 1))
        p.addLine(to: CGPoint(x: r.midX, y: r.maxY - 1))
        p.closeSubpath()
        return p
    }
}

struct GymDial: View {
    let minutes: Int
    var on = false
    var off = false

    var body: some View {
        let fill: Color = on ? Color.primary : off ? GymLook.well : GymLook.well.opacity(0.6)
        let ink: Color = on ? GymLook.light : off ? Color.secondary.opacity(0.5) : Color.primary
        ZStack {
            Circle().fill(fill)
            if !off {
                ForEach(0..<24, id: \.self) { k in
                    Rectangle()
                        .fill(on ? Color(uiColor: .systemBackground) : Color.secondary.opacity(0.7))
                        .frame(width: 1.3, height: k % 3 == 0 ? 5 : 3)
                        .offset(y: -28 + (k % 3 == 0 ? 2.5 : 1.5))
                        .rotationEffect(.degrees(Double(k) * 15))
                }
            }
            VStack(spacing: 2) {
                Text("\(minutes)").font(.system(size: 20, weight: .medium)).monospacedDigit()
                Text("min").font(.system(size: 11))
            }
            .foregroundStyle(ink)
        }
        .frame(width: 62, height: 62)
    }
}

struct GymPickSheet: View {
    let title: String
    let part: String
    let muscle: String?
    let skip: Set<String>
    let like: String?
    let slot: GymSlot?
    let note: String?
    let pick: (GymLift, String) -> Void
    @ObservedObject private var book = GymBook.shared
    @Environment(\.dismiss) private var dismiss
    @State private var group: String
    @State private var q = ""

    init(title: String, part: String, muscle: String?, skip: Set<String>, like: String? = nil, slot: GymSlot? = nil,
         note: String? = nil, pick: @escaping (GymLift, String) -> Void) {
        self.title = title
        self.part = part
        self.muscle = muscle
        self.skip = skip
        self.like = like
        self.slot = slot
        self.note = note
        self.pick = pick
        _group = State(initialValue: part)
    }

    private struct Bunch: Identifiable {
        let id: String
        let title: String?
        let lifts: [GymLift]
    }

    private var bunches: [Bunch] {
        let all = book.lifts(group).filter { !skip.contains($0.id) }
        let found = q.isEmpty ? all : all.filter { $0.title.localizedCaseInsensitiveContains(q) }
        guard let muscle else { return [Bunch(id: "all", title: nil, lifts: found)] }
        let base = slot?.lib ?? like
        let alike = base.map { GymPlan.alike($0) } ?? []
        let same = alike.compactMap { id in found.first { $0.id == id } }
        var rest = found.filter { l in !same.contains { $0.id == l.id } }
        if let base, slot != nil {
            let keep = GymPlan.muscles(base)
            rest = rest.filter { keep.contains($0.muscle) }
        }
        rest = rest.filter { $0.muscle == muscle } + rest.filter { $0.muscle != muscle }
        return [Bunch(id: "same", title: "Best swaps", lifts: same),
                Bunch(id: "rest", title: same.isEmpty ? nil : "More for this muscle", lifts: rest)].filter { !$0.lifts.isEmpty }
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 12) {
                    if muscle == nil {
                        ScrollView(.horizontal, showsIndicators: false) {
                            HStack(spacing: 8) {
                                ForEach(book.parts) { g in
                                    Button { group = g.id } label: { GymChip(text: g.name, on: group == g.id) }.buttonStyle(.plain)
                                }
                            }
                            .padding(.horizontal, 2)
                        }
                    }
                    if let note {
                        Text(note).font(.system(size: 15)).foregroundStyle(.secondary)
                            .fixedSize(horizontal: false, vertical: true).padding(.horizontal, 6)
                    }
                    if bunches.allSatisfy({ $0.lifts.isEmpty }) {
                        Text(q.isEmpty ? "Nothing else for this muscle." : "Nothing here has that name.")
                            .font(.system(size: 15)).foregroundStyle(.secondary).padding(.horizontal, 6).padding(.top, 8)
                    }
                    ForEach(bunches) { b in
                        if let t = b.title {
                            Text(t).font(.system(size: 16, weight: .semibold)).padding(.horizontal, 6).padding(.top, 8)
                        }
                        if !b.lifts.isEmpty { card(b.lifts) }
                    }
                }
                .padding(12)
            }
            .background(GymLook.page)
            .searchable(text: $q, prompt: "Find an exercise")
            .navigationTitle(title).v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) { Button("Close") { dismiss() } }
            }
        }
        .presentationDragIndicator(.visible)
    }

    private func card(_ lifts: [GymLift]) -> some View {
        LazyVStack(spacing: 0) {
            ForEach(Array(lifts.enumerated()), id: \.element.id) { i, l in
                if i > 0 { Rectangle().fill(GymLook.rule).frame(height: 1).padding(.leading, 66) }
                Button {
                    pick(l, group)
                    Haptic.tap()
                    dismiss()
                } label: {
                    HStack(spacing: 12) {
                        GymThumb(lib: l.id, size: 54)
                        VStack(alignment: .leading, spacing: 2) {
                            Text(l.title).font(.system(size: 16, weight: .medium)).lineLimit(2)
                                .multilineTextAlignment(.leading).foregroundStyle(Color.primary)
                            Text(GymText.tags(l, last: book.last(l.id)))
                                .font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
                        }
                        Spacer(minLength: 4)
                        if l.id == slot?.lib {
                            Text("Plan").font(.system(size: 13, weight: .semibold)).foregroundStyle(GymLook.acc)
                                .padding(.horizontal, 10).frame(height: 26).background(Pill().fill(GymLook.tint))
                        } else if slot == nil && book.inRoutine(group, l.id) {
                            Image(systemName: "checkmark").font(.system(size: 12, weight: .bold)).foregroundStyle(GymLook.acc)
                                .frame(width: 26, height: 26).background(Circle().fill(GymLook.tint))
                        }
                    }
                    .padding(.vertical, 8)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 4)
        .frame(maxWidth: .infinity)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(GymLook.card))
    }
}

struct GymDoneView: View {
    let session: GymSession
    var title = "Workout done"
    let close: () -> Void
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var link = MooLink.shared

    var body: some View {
        let s = book.saved.sessions.first { $0.id == session.id } ?? session
        let acc = GymLook.acc
        VStack(spacing: 0) {
            TopTitle(title) {
                TopButton(icon: "xmark", label: "Close") { close() }
            }
            ScrollView {
                VStack(alignment: .leading, spacing: 10) {
                    HStack(spacing: 14) {
                        GymBodyThumb(muscles: GymText.muscles(s), size: 64)
                        VStack(alignment: .leading, spacing: 3) {
                            Text(book.title(s)).font(.system(size: 22, weight: .semibold))
                            Text(s.end == nil || title != "Workout done" ? GymText.day.string(from: s.start) : roundLine)
                                .font(.system(size: 14.5)).foregroundStyle(.secondary)
                        }
                        Spacer(minLength: 0)
                        if title == "Workout done" {
                            Image(systemName: "checkmark").font(.system(size: 17, weight: .bold)).foregroundStyle(acc)
                                .frame(width: 36, height: 36).background(Circle().fill(GymLook.tint))
                        }
                    }
                    .gymCard()
                    HStack(spacing: 10) {
                        stat("Time", s.mins == nil ? "–" : GymText.clock((s.end ?? s.lastMove).timeIntervalSince(s.start)))
                        stat("Sets", "\(s.doneSets)")
                        stat("Lifted", s.volume > 0 ? GymBook.load(s.volume) : "–")
                    }
                    GymHeading(text: "Exercises")
                    VStack(spacing: 0) {
                        ForEach(Array(s.exercises.filter { $0.doneSets > 0 }.enumerated()), id: \.element.id) { i, e in
                            if i > 0 { Rectangle().fill(GymLook.rule).frame(height: 1).padding(.leading, 62) }
                            HStack(spacing: 12) {
                                GymThumb(lib: e.lib, size: 50)
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(e.name).font(.system(size: 16, weight: .medium)).lineLimit(2)
                                    Text(e.sets.filter { $0.done != nil }.map { GymText.last($0) ?? "" }.joined(separator: ", "))
                                        .font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(2)
                                }
                                Spacer(minLength: 0)
                            }
                            .padding(.vertical, 8)
                        }
                    }
                    .padding(.horizontal, 16)
                    .padding(.vertical, 4)
                    .frame(maxWidth: .infinity)
                    .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(GymLook.card))
                    Text(syncLine(s))
                        .font(.footnote).foregroundStyle(.secondary).padding(.horizontal, 4).padding(.top, 4)
                }
                .padding(.horizontal, 12)
                .padding(.top, 14)
                .padding(.bottom, 24)
            }
            .background(GymLook.page)
            .clipShape(TopBar.sheet)
            .safeAreaInset(edge: .bottom, spacing: 0) {
                WideButton(title: "Done", icon: "checkmark") { close() }
                    .padding(.horizontal, 16).padding(.top, 10).padding(.bottom, 8)
                    .background(GymLook.page)
            }
        }
        .background(TopBar.ground)
    }

    private func syncLine(_ s: GymSession) -> String {
        if s.sync.done { return s.sync.note.isEmpty ? "Moo has it." : "Kept on this phone (\(s.sync.note))." }
        return link.on ? "Sending it to Moo…" : "Saved on this phone: it goes to Moo by itself when she's on."
    }

    private var roundLine: String {
        if session.day != nil, let n = book.ahead(1).first { return "Next: " + n.day.name + ", " + n.when + "." }
        let n = book.parts.count, d = book.roundDone
        return d == 0 ? "Round \(book.saved.rounds - 1) complete: a new round begins." : "Round \(book.saved.rounds): \(d) of \(n) parts done."
    }

    private func stat(_ label: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(label).font(.system(size: 13, weight: .medium)).foregroundStyle(.secondary)
            Text(value).font(.system(size: 19, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
        }
        .gymCard(14, radius: 16)
    }
}

struct GymMiniBar: View {
    @ObservedObject private var book = GymBook.shared
    @AppStorage(Nudge.gymKey) private var away = ""
    private var quiet: Color { Skin.v2 ? Skin.mut : GymLook.acc }

    var body: some View {
        let on: Bool = book.live.map { Nudge.gymTag($0) != away } ?? false
        ZStack { if on { card.transition(.move(edge: .bottom).combined(with: .opacity)) } }
            .animation(.snappy(duration: 0.3), value: on)
            .onChange(of: on, initial: true) { _, on in TabState.shared.pill("gym", on) }
            .onDisappear { TabState.shared.pill("gym", false) }
    }

    @ViewBuilder private var card: some View {
        if let s = book.live {
            let ex = s.exercises.indices.contains(s.current) ? s.exercises[s.current] : nil
            let line: String = ex.map { e -> String in
                let k = min(e.sets.count, e.doneSets + 1)
                return e.name + " · set \(k) of \(e.sets.count)"
            } ?? book.title(s)
            Button {
                Haptic.tap()
                MooLink.shared.tab = "gymlive"
            } label: {
                HStack(spacing: 12) {
                    VStack(alignment: .leading, spacing: 3) {
                        if Skin.v2 { Text("Workout").font(.system(size: 13, weight: .semibold)).foregroundStyle(quiet) } else {
                            Text("WORKOUT IN PROGRESS").font(.system(size: 11.5, weight: .semibold)).kerning(0.4).foregroundStyle(quiet)
                        }
                        Text(line).font(.system(size: 15.5, weight: .medium)).foregroundStyle(Color.primary).lineLimit(1)
                    }
                    Spacer(minLength: 6)
                    TimelineView(.periodic(from: .now, by: 1)) { t in
                        Text(GymText.clock(t.date.timeIntervalSince(s.start)))
                            .font(.system(size: 13.5, weight: .semibold)).monospacedDigit().foregroundStyle(Skin.v2 ? Skin.ink : GymLook.acc)
                            .lineLimit(1).minimumScaleFactor(0.7)
                            .frame(width: 50, height: 50)
                            .background(Circle().fill(Skin.v2 ? RtFill.chip : GymLook.tint))
                    }
                }
                .padding(.leading, 18)
                .padding(.trailing, 7)
                .frame(height: 64)
                .background(Pill().fill(Nudge.card(GymLook.card)).shadow(color: Color.black.opacity(0.16), radius: 18, x: 0, y: 8))
                .padding(.horizontal, 14)
            }
            .buttonStyle(ToolPress())
            .modifier(NudgeSwipe { away = Nudge.gymTag(s) })
            .accessibilityLabel("Workout in progress, back to it")
        }
    }
}
