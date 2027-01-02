import SwiftUI

enum GymRoute: Hashable {
    case part(String)
    case all
    case plan(String)
}

struct GymHome: View {
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var places = Places.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @State private var path: [GymRoute] = []
    @State private var learn: GymLearn?
    @State private var targets = false
    @State private var params = false
    @State private var shown: GymSession?

    private var acc: Color { GymLook.acc }
    private var starting: Bool { book.live == nil && places.atGym }

    var body: some View {
        NavigationStack(path: $path) {
            VStack(spacing: 0) {
                top
                ScrollView {
                    VStack(spacing: 10) {
                        week
                        RtGymCard()
                        plan
                        goal
                        targetMuscles
                        recovery
                        workouts
                    }
                    .padding(.horizontal, 12)
                    .padding(.top, 4)
                    .padding(.bottom, starting || book.live != nil ? 96 : 28)
                }
                .background(GymLook.page)
                .clipShape(TopBar.sheet)
                .refreshable {
                    places.checkHere()
                    await book.sync()
                }
            }
            .background {
                VStack(spacing: 0) {
                    Rectangle().fill(TopBar.ground)
                    if Skin.v2 { Rectangle().fill(GymLook.page) }
                }
                .ignoresSafeArea()
            }
            .overlay(alignment: .bottom) {
                if starting {
                    GymStartBar { link.tab = "gymstart" }
                        .shadow(color: GymLook.accent.deep.opacity(0.3), radius: 12, x: 0, y: 8)
                        .padding(.horizontal, 12)
                        .padding(.bottom, 12)
                        .transition(.move(edge: .bottom).combined(with: .opacity))
                }
            }
            .animation(.snappy(duration: 0.25), value: starting)
            .toolbar(.hidden, for: .navigationBar)
            .navigationDestination(for: GymRoute.self) { r in
                switch r {
                case .part(let id): GymPartView(part: id)
                case .all: GymHistoryView()
                case .plan(let d): GymPlanView(start: d)
                }
            }
        }
        .fullScreenCover(item: $learn) { GymLearnView(learn: $0) }
        .sheet(isPresented: $targets) { GymTargetsSheet() }
        .sheet(isPresented: $params) { GymParamsSheet() }
        .sheet(item: $shown) { s in
            GymDoneView(session: s, title: GymText.day.string(from: s.start)) { shown = nil }
        }
        .onAppear {
            places.checkHere()
            book.closeStale()
            book.keepGoal()
            Task { await book.sync() }
        }
    }

    private func close() {
        withAnimation(.snappy(duration: 0.25)) { TabState.shared.gym = false }
    }

    private var top: some View {
        HStack(spacing: 10) {
            Button {
                Haptic.tap()
                close()
            } label: {
                HStack(spacing: 6) {
                    Text("My Workout").font(TopBar.title).kerning(-0.4).lineLimit(1)
                    Image(systemName: "chevron.down").font(.system(size: 17, weight: .semibold)).foregroundStyle(TopBar.dim)
                }
                .foregroundStyle(TopBar.ink)
            }
            .buttonStyle(.plain)
            .accessibilityLabel("My Workout")
            .accessibilityHint("Back to Health")
            Spacer(minLength: 8)
            Menu {
                Button { path.append(.all) } label: { Label("All workouts", systemImage: "clock.arrow.circlepath") }
                Button { path.append(.plan("")) } label: { Label("Your gym plan", systemImage: "list.bullet.rectangle") }
                Button { params = true } label: { Label("Goal and session", systemImage: "slider.horizontal.3") }
                Button { targets = true } label: { Label("Target muscles", systemImage: "figure.arms.open") }
                Divider()
                Button { places.checkHere() } label: { Label("Am I at the gym?", systemImage: "location") }
                if book.waiting > 0 {
                    Button { Task { await book.sync() } } label: { Label("Send to Moo now", systemImage: "arrow.up.circle") }
                }
                Button { close() } label: { Label("Back to Health", systemImage: "chevron.down") }
            } label: {
                TopButton.face("ellipsis")
            }
            .accessibilityLabel("More")
        }
        .frame(height: 44)
        .padding(.horizontal, 16)
        .padding(.vertical, 14)
        .background(TopBar.ground)
    }

    private var week: some View {
        HStack(spacing: 0) {
            ForEach(book.thisWeek) { d in
                VStack(spacing: 3) {
                    Text(GymBook.shortF.string(from: d.day))
                        .font(.system(size: 13, weight: d.today ? .semibold : .regular))
                        .foregroundStyle(d.today ? acc : Color.secondary)
                    Text("\(GymBook.cal.component(.day, from: d.day))")
                        .font(.system(size: 21, weight: d.today ? .semibold : .regular)).monospacedDigit()
                        .foregroundStyle(d.today ? Color.primary : Color.secondary)
                    Circle().fill(d.on ? acc : Color.clear).frame(width: 6, height: 6)
                }
                .frame(maxWidth: .infinity)
                .accessibilityElement(children: .ignore)
                .accessibilityLabel(GymText.day.string(from: d.day) + (d.on ? ", worked out" : ""))
            }
        }
        .padding(.horizontal, 4)
        .padding(.top, 10)
        .padding(.bottom, 6)
    }

    @ViewBuilder private var plan: some View {
        if Skin.v2, let s = book.live {
            LiveAsk(icon: "dumbbell.fill", title: book.title(s), line: "In progress, " + GymBook.planLine(s.exercises, minutes: s.minutes), live: true,
                    yes: LiveWay("Go on", "play.fill") { link.tab = "gymlive" }, inset: true, open: { link.tab = "gymlive" }) {
                thumbs(s.exercises.map(\.lib))
            }
        } else if Skin.v2, book.onPlan {
            let next = book.ahead(1).first, d = next?.day ?? book.nextDay, list = book.planned(d)
            LiveAsk(icon: "dumbbell.fill", title: d.name, line: "\(list.count) exercise\(list.count == 1 ? "" : "s"), \(book.about(d)) min", side: next?.when ?? "Up next",
                    yes: LiveWay("Start", "play.fill") { link.tab = "gymstart" }, no: LiveWay("The plan", "list.bullet") { path.append(.plan(d.id)) },
                    tone: .dark, inset: true, open: { path.append(.plan(d.id)) }) {
                thumbs(list.map(\.lib))
            }
        } else if let s = book.live {
            Button { link.tab = "gymlive" } label: {
                planCard(title: book.title(s), line: "In progress · " + GymBook.planLine(s.exercises, minutes: s.minutes),
                         libs: s.exercises.map(\.lib), live: true)
            }
            .buttonStyle(ToolPress())
        } else if book.onPlan {
            let next = book.ahead(1).first, d = next?.day ?? book.nextDay, list = book.planned(d)
            Button { path.append(.plan(d.id)) } label: {
                planCard(title: d.name, line: (next.map { $0.when + " · " } ?? "Up next · ") + GymBook.planLine(list, minutes: book.about(d)),
                         libs: list.map(\.lib), live: false)
            }
            .buttonStyle(ToolPress())
            .contextMenu {
                if places.atGym { Button { link.tab = "gymstart" } label: { Label("Start a session", systemImage: "timer") } }
            }
        } else if let next = book.nextPart {
            let list = book.plan(parts: [next], count: book.planCount, pace: GymPace.of(book.planPace))
            Button {
                learn = GymLearn(title: book.partName(next), note: "Up next", items: list.map { GymLearnItem(lib: $0.lib, part: $0.part) })
            } label: {
                planCard(title: book.partName(next), line: "Up next · " + GymBook.planLine(list, minutes: book.planMinutes),
                         libs: list.map(\.lib), live: false)
            }
            .buttonStyle(ToolPress())
            .contextMenu {
                Button { path.append(.part(next)) } label: { Label("Open " + book.partName(next), systemImage: "figure.arms.open") }
                if places.atGym { Button { link.tab = "gymstart" } label: { Label("Start a session", systemImage: "timer") } }
            }
        }
    }

    private func planCard(title: String, line: String, libs: [String], live: Bool) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(title).font(.system(size: 20, weight: .semibold)).lineLimit(1).foregroundStyle(Color.primary)
                Spacer(minLength: 8)
                if live {
                    GymPill(text: "Open")
                } else {
                    Image(systemName: "chevron.right").font(.system(size: 14, weight: .semibold)).foregroundStyle(.tertiary)
                }
            }
            Text(line).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1).padding(.top, 3)
            thumbs(libs)
                .padding(.top, 12)
                .padding(.leading, 2)
        }
        .gymCard()
        .contentShape(Rectangle())
    }

    private func thumbs(_ libs: [String]) -> some View {
        HStack(spacing: -6) {
            ForEach(Array(libs.prefix(7).enumerated()), id: \.offset) { _, lib in
                GymBodyThumb(muscles: [GymLibrary.byID[lib]?.muscle ?? ""], size: 34)
                    .overlay(Circle().stroke(GymLook.card, lineWidth: 2))
            }
        }
    }

    private var goal: some View {
        let g = book.goal, done = book.goalDone, left = book.goalDaysLeft
        return VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .center, spacing: 8) {
                (Text("\(done)").font(.system(size: 30, weight: .semibold))
                 + Text("/\(g.count) workouts").font(.system(size: 18, weight: .medium)).foregroundColor(.secondary))
                    .monospacedDigit()
                    .lineLimit(1)
                Spacer(minLength: 8)
                Button { path.append(.all) } label: { GymPill(text: "Go to all") }.buttonStyle(.plain)
            }
            GymBar(value: Double(done) / Double(max(1, g.count))).padding(.top, 14).padding(.bottom, 12)
            HStack {
                Text("Until " + GymBook.dateF.string(from: g.until))
                Spacer()
                Text(left == 1 ? "1 day left" : "\(left) days left")
            }
            .font(.system(size: 15)).foregroundStyle(.secondary)
        }
        .gymCard()
        .contentShape(Rectangle())
        .onTapGesture { params = true }
        .accessibilityElement(children: .contain)
    }

    private func paint(_ muscles: [String]) -> [String: Color] {
        Dictionary(muscles.map { ($0, acc) }, uniquingKeysWith: { a, _ in a })
    }

    private var targetMuscles: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack {
                Text("Target Muscles").font(.system(size: 20, weight: .semibold))
                Spacer()
                Button { targets = true } label: {
                    Image(systemName: "pencil").font(.system(size: 14, weight: .semibold)).foregroundStyle(.secondary)
                        .frame(width: 30, height: 30).background(Circle().fill(GymLook.well))
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Change your target muscles")
            }
            .padding(.trailing, 16)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(alignment: .top, spacing: 8) {
                    ForEach(book.parts) { g in
                        NavigationLink(value: GymRoute.part(g.id)) { tile(g) }.buttonStyle(.plain)
                    }
                }
                .padding(.trailing, 16)
            }
            .padding(.top, 14)
            Rectangle().fill(GymLook.rule).frame(height: 1).padding(.top, 16).padding(.trailing, 16)
            Button { params = true } label: {
                HStack(spacing: 4) {
                    Text("Goal and session").font(.system(size: 17))
                    Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold)).foregroundStyle(.tertiary)
                }
                .foregroundStyle(Color.primary)
                .frame(maxWidth: .infinity)
                .padding(.top, 14)
                .padding(.trailing, 16)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
        }
        .padding(.leading, 16)
        .padding(.vertical, 16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(GymLook.card))
    }

    private func tile(_ g: GymGroup) -> some View {
        VStack(spacing: 0) {
            MuscleBody(side: MuscleBody.side(for: g.muscles), paint: paint(g.muscles), crop: MuscleBody.crop(for: g.muscles))
                .padding(6)
                .frame(width: 86, height: 104)
                .background(GymLook.well)
                .clipShape(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous))
            Text(g.name).font(.system(size: 15, weight: .semibold)).lineLimit(1).padding(.top, 7)
            Text("\(book.routine(g.id).count) exercises").font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
        }
        .frame(width: 86)
        .accessibilityElement(children: .combine)
    }

    private var recovery: some View {
        let parts = book.parts
        var paint: [String: Color] = [:]
        for g in parts {
            let ready = book.recovery(g.id) >= 1
            for m in g.muscles { paint[m] = ready ? acc : GymLook.resting }
        }
        let order = parts.sorted { book.recovery($0.id) < book.recovery($1.id) }
        return VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .firstTextBaseline) {
                Text("Muscles Recovery").font(.system(size: 20, weight: .semibold))
                Spacer()
                Text("3 days to rest").font(.system(size: 13)).foregroundStyle(.secondary)
            }
            HStack(spacing: 22) {
                MuscleBody(side: "front", paint: paint).frame(width: 92, height: 170)
                MuscleBody(side: "back", paint: paint).frame(width: 92, height: 170)
            }
            .frame(maxWidth: .infinity)
            .padding(.top, 14)
            HStack(spacing: 16) {
                legend("Ready", acc)
                legend("Resting", GymLook.resting)
            }
            .frame(maxWidth: .infinity)
            .padding(.top, 8)
            .padding(.bottom, 6)
            ForEach(order) { g in
                let r = book.recovery(g.id)
                HStack(spacing: 12) {
                    Text(g.name).font(.system(size: 16, weight: .medium)).lineLimit(1).frame(width: 92, alignment: .leading)
                    GymBar(value: r, fill: r >= 1 ? acc : r < 0.5 ? GymLook.resting : acc.opacity(0.45))
                    Text(r >= 1 ? "Ready" : "\(Int((r * 100).rounded()))%")
                        .font(.system(size: 13)).monospacedDigit().foregroundStyle(.secondary)
                        .frame(width: 52, alignment: .trailing)
                }
                .padding(.vertical, 8)
                .accessibilityElement(children: .combine)
            }
        }
        .gymCard()
    }

    private func legend(_ text: String, _ c: Color) -> some View {
        HStack(spacing: 5) {
            Circle().fill(c).frame(width: 9, height: 9)
            Text(text).font(.system(size: 13)).foregroundStyle(.secondary)
        }
    }

    @ViewBuilder private var workouts: some View {
        GymHeading(text: "Workouts")
        let done = book.finished
        if done.isEmpty {
            Text("Your workouts show here, newest first.").font(.system(size: 15)).foregroundStyle(.secondary).gymCard()
        } else {
            VStack(spacing: 0) {
                ForEach(Array(done.prefix(5).enumerated()), id: \.element.id) { i, s in
                    if i > 0 { Rectangle().fill(GymLook.rule).frame(height: 1).padding(.leading, 50) }
                    GymSessionRow(session: s) { shown = s }
                }
                if done.count > 5 {
                    Rectangle().fill(GymLook.rule).frame(height: 1)
                    Button { path.append(.all) } label: {
                        Text("All \(done.count) workouts").font(.system(size: 15, weight: .semibold)).foregroundStyle(acc)
                            .frame(maxWidth: .infinity).padding(.vertical, 12)
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 4)
            .frame(maxWidth: .infinity)
            .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(GymLook.card))
            if book.waiting > 0 {
                Text(link.on ? (book.syncing ? "Sending to Moo…" : "Goes to Moo in a moment.")
                     : "Saved on this phone: it goes to Moo by itself when she's on.")
                    .font(.footnote).foregroundStyle(.secondary)
                    .frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 4)
            }
        }
    }
}

struct GymSessionRow: View {
    let session: GymSession
    let open: () -> Void
    @ObservedObject private var book = GymBook.shared

    var body: some View {
        Button(action: open) {
            HStack(spacing: 12) {
                GymBodyThumb(muscles: GymText.muscles(session), size: 38)
                VStack(alignment: .leading, spacing: 2) {
                    Text(book.title(session))
                        .font(.system(size: 16, weight: .medium)).lineLimit(1).foregroundStyle(Color.primary)
                    Text(GymText.sums(session)).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 8)
                Text(GymBook.when(session.start)).font(.system(size: 13)).foregroundStyle(.secondary)
            }
            .padding(.vertical, 11)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct GymPartView: View {
    let part: String
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var look = Look.shared
    @State private var gear = ""
    @State private var learn: GymLearn?

    var body: some View {
        let g = book.part(part)
        ScrollView {
            VStack(spacing: 10) {
                if let g { header(g) }
                GymHeading(text: "Your routine")
                routine
                if let g {
                    GymHeading(text: "All \(g.name.lowercased()) exercises")
                    gears
                    all
                }
            }
            .padding(.horizontal, 12)
            .padding(.top, 12)
            .padding(.bottom, 28)
        }
        .background(GymLook.page)
        .navigationTitle(g?.name ?? "").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .blackBar()
        .fullScreenCover(item: $learn) { GymLearnView(learn: $0) }
    }

    private var acc: Color { GymLook.acc }
    private var pace: GymPace { GymPace.of(book.planPace) }

    private func header(_ g: GymGroup) -> some View {
        let r = book.recovery(g.id)
        let why = book.why(g.id)
        let paint = Dictionary(g.muscles.map { ($0, acc) }, uniquingKeysWith: { a, _ in a })
        return HStack(alignment: .center, spacing: 16) {
            MuscleBody(side: MuscleBody.side(for: g.muscles), paint: paint, crop: MuscleBody.crop(for: g.muscles))
                .padding(6)
                .frame(width: 96, height: 120)
                .background(GymLook.well)
                .clipShape(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous))
            VStack(alignment: .leading, spacing: 4) {
                Text(g.name).font(.system(size: 22, weight: .semibold))
                Text(book.lastTrained(g.id).map { "Last trained " + GymBook.ago($0) } ?? "Not trained yet")
                    .font(.system(size: 14.5)).foregroundStyle(.secondary)
                Text("\(book.routine(g.id).count) in your routine · \(book.lifts(g.id).count) in the library")
                    .font(.system(size: 14.5)).foregroundStyle(.secondary)
                GymFlow(spacing: 6) {
                    GymPill(text: r >= 1 ? "Ready" : "Resting \(Int((r * 100).rounded()))%")
                    if !why.isEmpty { GymPill(text: why, quiet: true) }
                    ForEach(g.muscles, id: \.self) { m in
                        GymPill(text: m.replacingOccurrences(of: "_", with: " ").capitalized, quiet: true)
                    }
                }
                .padding(.top, 6)
            }
            Spacer(minLength: 0)
        }
        .gymCard()
    }

    private func line(_ lib: String) -> String {
        var t = "\(pace.sets) × \(pace.reps)"
        if let b = book.best(lib), b > 0 { t += " · best \(GymText.kg(b)) kg" } else if book.last(lib) == nil { t += " · new" }
        return t
    }

    private var routine: some View {
        let r = book.routine(part)
        return VStack(spacing: 0) {
            if r.isEmpty {
                Text("Tap + on an exercise below to add it.").font(.system(size: 15)).foregroundStyle(.secondary)
                    .frame(maxWidth: .infinity, alignment: .leading).padding(.vertical, 12)
            }
            ForEach(Array(r.enumerated()), id: \.element) { i, lib in
                if let l = GymLibrary.byID[lib] {
                    if i > 0 { Rectangle().fill(GymLook.rule).frame(height: 1).padding(.leading, 66) }
                    row(l, line: line(lib), mine: true) {
                        learn = GymLearn(title: book.partName(part), note: "Your routine",
                                         items: r.map { GymLearnItem(lib: $0, part: part) }, start: i)
                    }
                    .contextMenu {
                        Button { move(i, -1) } label: { Label("Move up", systemImage: "arrow.up") }.disabled(i == 0)
                        Button { move(i, 1) } label: { Label("Move down", systemImage: "arrow.down") }.disabled(i == r.count - 1)
                        Button(role: .destructive) { book.toggleRoutine(part, lib) } label: { Label("Take out", systemImage: "minus.circle") }
                    }
                }
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 4)
        .frame(maxWidth: .infinity)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(GymLook.card))
    }

    private func move(_ i: Int, _ by: Int) {
        let r = book.routine(part)
        let to = i + by
        guard r.indices.contains(i), r.indices.contains(to) else { return }
        book.moveRoutine(part, from: IndexSet(integer: i), to: by > 0 ? to + 1 : to)
        Haptic.tap()
    }

    private var gearList: [String] { Array(Set(book.lifts(part).map(\.gear))).sorted() }

    private var gears: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                Button { gear = "" } label: { GymChip(text: "All", on: gear.isEmpty) }.buttonStyle(.plain)
                ForEach(gearList, id: \.self) { x in
                    Button { gear = x } label: { GymChip(text: x, on: gear == x) }.buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 2)
        }
    }

    private var all: some View {
        let list = book.lifts(part).filter { (gear.isEmpty || $0.gear == gear) && !book.inRoutine(part, $0.id) }
        return LazyVStack(spacing: 0) {
            if list.isEmpty {
                Text("All of these are in your routine.").font(.system(size: 15)).foregroundStyle(.secondary)
                    .frame(maxWidth: .infinity, alignment: .leading).padding(.vertical, 12)
            }
            ForEach(Array(list.enumerated()), id: \.element.id) { i, l in
                if i > 0 { Rectangle().fill(GymLook.rule).frame(height: 1).padding(.leading, 66) }
                row(l, line: l.gear + " · " + (l.kind == "compound" ? "compound" : "isolation"), mine: false) {
                    learn = GymLearn(title: book.partName(part), note: gear.isEmpty ? "All exercises" : gear,
                                     items: list.map { GymLearnItem(lib: $0.id, part: part) }, start: i)
                }
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 4)
        .frame(maxWidth: .infinity)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(GymLook.card))
    }

    private func row(_ l: GymLift, line: String, mine: Bool, open: @escaping () -> Void) -> some View {
        HStack(spacing: 8) {
            Button(action: open) {
                HStack(spacing: 12) {
                    GymThumb(lib: l.id, size: 54)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(l.title).font(.system(size: 16, weight: .medium)).lineLimit(2).multilineTextAlignment(.leading)
                            .foregroundStyle(Color.primary)
                        Text(line).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
                    }
                    Spacer(minLength: 4)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            Button { book.toggleRoutine(part, l.id) } label: {
                Image(systemName: mine ? "checkmark" : "plus").font(.system(size: 13, weight: .bold))
                    .foregroundStyle(mine ? acc : Color.secondary)
                    .frame(width: 30, height: 30)
                    .background(Circle().fill(mine ? GymLook.tint : GymLook.well))
                    .frame(width: 44, height: 44)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel(mine ? "Take \(l.title) out of your routine" : "Add \(l.title) to your routine")
        }
        .padding(.vertical, 6)
    }
}

struct GymMonth: Identifiable {
    let id: String
    var list: [GymSession]
}

struct GymHistoryView: View {
    @ObservedObject private var book = GymBook.shared
    @State private var shown: GymSession?

    static let monthF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "LLLL yyyy"
        return f
    }()

    static func months(_ all: [GymSession]) -> [GymMonth] {
        var out: [GymMonth] = []
        for s in all {
            let k = monthF.string(from: s.start)
            if let i = out.firstIndex(where: { $0.id == k }) { out[i].list.append(s) } else { out.append(GymMonth(id: k, list: [s])) }
        }
        return out
    }

    var body: some View {
        let groups = Self.months(book.finished)
        ScrollView {
            LazyVStack(spacing: 10) {
                if groups.isEmpty {
                    Text("No workouts yet: your first one shows here.").font(.system(size: 15)).foregroundStyle(.secondary).gymCard()
                }
                ForEach(groups) { m in
                    GymHeading(text: m.id)
                    VStack(spacing: 0) {
                        ForEach(Array(m.list.enumerated()), id: \.element.id) { i, s in
                            if i > 0 { Rectangle().fill(GymLook.rule).frame(height: 1).padding(.leading, 50) }
                            GymSessionRow(session: s) { shown = s }
                        }
                    }
                    .padding(.horizontal, 16)
                    .padding(.vertical, 4)
                    .frame(maxWidth: .infinity)
                    .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(GymLook.card))
                }
            }
            .padding(.horizontal, 12)
            .padding(.top, 8)
            .padding(.bottom, 28)
        }
        .background(GymLook.page)
        .navigationTitle("All workouts").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .blackBar()
        .sheet(item: $shown) { s in
            GymDoneView(session: s, title: GymText.day.string(from: s.start)) { shown = nil }
        }
    }
}

struct GymTargetsSheet: View {
    @ObservedObject private var book = GymBook.shared
    @Environment(\.dismiss) private var dismiss
    @State private var picked: Set<String> = []

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    Text("The parts you train. A round is each of them once, then it starts again.")
                        .font(.system(size: 15)).foregroundStyle(.secondary)
                    LazyVGrid(columns: [GridItem(.adaptive(minimum: 100), spacing: 10)], spacing: 10) {
                        ForEach(GymStart.known) { g in
                            let on = picked.contains(g.id)
                            Button {
                                if on { picked.remove(g.id) } else { picked.insert(g.id) }
                                Haptic.tap()
                            } label: {
                                VStack(spacing: 8) {
                                    MuscleBody(side: MuscleBody.side(for: g.muscles),
                                               paint: on ? Dictionary(g.muscles.map { ($0, GymLook.acc) }, uniquingKeysWith: { a, _ in a }) : [:],
                                               crop: MuscleBody.crop(for: g.muscles))
                                        .padding(6)
                                        .frame(height: 110)
                                        .frame(maxWidth: .infinity)
                                        .background(GymLook.well)
                                        .clipShape(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous))
                                    HStack(spacing: 5) {
                                        Image(systemName: on ? "checkmark.circle.fill" : "circle")
                                            .foregroundStyle(on ? GymLook.acc : Color.secondary)
                                        Text(g.name).font(.system(size: 15, weight: .semibold)).foregroundStyle(Color.primary)
                                    }
                                }
                                .padding(10)
                                .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(GymLook.card))
                            }
                            .buttonStyle(.plain)
                            .accessibilityValue(on ? "In" : "Out")
                        }
                    }
                }
                .padding(16)
            }
            .background(GymLook.page)
            .navigationTitle("Target Muscles").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Save") {
                        book.setTargets(GymStart.known.map(\.id).filter { picked.contains($0) })
                        dismiss()
                    }
                    .fontWeight(.semibold)
                    .disabled(picked.isEmpty)
                }
            }
        }
        .onAppear { picked = Set(book.parts.map(\.id)) }
        .presentationDragIndicator(.visible)
    }
}

struct GymParamsSheet: View {
    @ObservedObject private var book = GymBook.shared
    @Environment(\.dismiss) private var dismiss
    @State private var perWeek = 4
    @State private var minutes = 60
    @State private var pace = "steady"
    @State private var count = 52
    @State private var until = Date()

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    Stepper("\(perWeek) workout\(perWeek == 1 ? "" : "s") a week", value: $perWeek, in: 1...7)
                } header: {
                    Text("Each week")
                } footer: {
                    Text("Health's gym card counts your week against it; the streak is the weeks in a row you meet it.")
                }
                Section {
                    Picker("Time", selection: $minutes) {
                        ForEach([30, 45, 60, 75, 90], id: \.self) { Text("\($0) min").tag($0) }
                    }
                    Picker("Intensity", selection: $pace) {
                        ForEach(GymPace.all) { p in Text(p.name).tag(p.id) }
                    }
                } header: {
                    Text("A session")
                } footer: {
                    let p = GymPace.of(pace)
                    Text("\(max(2, min(8, minutes / 15 + 1))) exercises, \(p.sets) sets of \(p.reps), \(p.rest) s rest. The Workout Session starts from this.")
                }
                Section {
                    Stepper("\(count) workouts", value: $count, in: 4...400, step: 4)
                    DatePicker("By", selection: $until, in: Date()..., displayedComponents: .date)
                } header: {
                    Text("Goal")
                } footer: {
                    Text("\(book.goalDone) done since \(GymBook.dateF.string(from: book.goal.from)).")
                }
            }
            .tint(GymLook.acc)
            .navigationTitle("Goal and session").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Save") {
                        book.setPerWeek(perWeek)
                        book.setDefaults(minutes: minutes, pace: pace)
                        var g = book.goal
                        g.count = count
                        g.until = until
                        book.setGoal(g)
                        dismiss()
                    }
                    .fontWeight(.semibold)
                }
            }
        }
        .onAppear {
            perWeek = book.perWeek
            minutes = book.planMinutes
            pace = book.planPace
            count = book.goal.count
            until = book.goal.until
        }
        .presentationDragIndicator(.visible)
    }
}

struct GymLiftSheet: View {
    let lift: GymLift
    var part: String?
    @ObservedObject private var book = GymBook.shared
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    ExercisePicture(lib: lift.id)
                        .frame(height: 230).frame(maxWidth: .infinity)
                        .padding(12)
                        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(Color.white))
                    VStack(alignment: .leading, spacing: 4) {
                        Text(lift.title).font(.title2.weight(.semibold))
                        Text(GymText.tags(lift)).font(.subheadline).foregroundStyle(.secondary)
                    }
                    .padding(.horizontal, 4)
                    if book.last(lift.id) != nil || book.best(lift.id) != nil {
                        HStack(spacing: 10) {
                            stat("Last time", GymText.last(book.last(lift.id)) ?? "–")
                            stat("Heaviest", book.best(lift.id).map { GymText.kg($0) + " kg" } ?? "–")
                        }
                    }
                    if let steps = lift.steps, !steps.isEmpty {
                        GymHeading(text: "How to")
                        VStack(alignment: .leading, spacing: 10) {
                            ForEach(Array(steps.enumerated()), id: \.offset) { i, s in
                                HStack(alignment: .firstTextBaseline, spacing: 10) {
                                    Text("\(i + 1)").font(.subheadline.weight(.semibold)).monospacedDigit()
                                        .foregroundStyle(GymLook.acc).frame(width: 18, alignment: .leading)
                                    Text(s).font(.subheadline).fixedSize(horizontal: false, vertical: true)
                                }
                            }
                        }
                        .gymCard()
                    }
                    if let tips = lift.tips, !tips.isEmpty {
                        GymHeading(text: "Tips")
                        VStack(alignment: .leading, spacing: 8) {
                            ForEach(tips, id: \.self) { t in
                                Text(t).font(.subheadline).fixedSize(horizontal: false, vertical: true)
                            }
                        }
                        .gymCard()
                    }
                    if let part {
                        let mine = book.inRoutine(part, lift.id)
                        WideButton(title: mine ? "In your routine" : "Add to your routine", icon: mine ? "checkmark" : "plus",
                                   quiet: mine) { book.toggleRoutine(part, lift.id) }
                            .padding(.top, 6)
                    }
                    if let p = lift.pic, let near = GymLibrary.byID[p] {
                        Text("The picture is the closest one we have: " + near.title + ".").font(.footnote).foregroundStyle(.secondary)
                            .padding(.horizontal, 4)
                    }
                    Text("Drawings and steps: Everkinetic, CC BY-SA.").font(.caption2).foregroundStyle(.secondary)
                        .padding(.horizontal, 4)
                }
                .padding(12)
            }
            .background(GymLook.page)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) { Button("Done") { dismiss() }.fontWeight(.semibold) }
            }
        }
        .presentationDragIndicator(.visible)
    }

    private func stat(_ label: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(label).font(.caption.weight(.medium)).foregroundStyle(.secondary)
            Text(value).font(.system(size: 19, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
        }
        .gymCard(14, radius: 16)
    }
}
