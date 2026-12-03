import SwiftUI

extension View {
    func gymCard(_ pad: CGFloat = 14, radius: CGFloat = 20) -> some View {
        padding(pad)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: radius, style: .continuous).fill(Paper.card)
                .shadow(color: Color.black.opacity(0.08), radius: 14, x: 0, y: 4))
    }
}

struct GymChip: View {
    let text: String
    var on = false
    var dim = false

    var body: some View {
        Text(text).font(.subheadline.weight(.semibold)).monospacedDigit().lineLimit(1)
            .foregroundStyle(on ? Color.white : dim ? Color.secondary : Color.primary)
            .padding(.horizontal, 14).padding(.vertical, 9)
            .background(Capsule().fill(on ? Look.shared.accent.color : Color(uiColor: .tertiarySystemFill)))
    }
}

struct GymThumb: View {
    let lib: String
    var size: CGFloat = 52
    var moving = false

    var body: some View {
        ExercisePicture(lib: lib, moving: moving)
            .padding(4)
            .frame(width: size, height: size)
            .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.white))
            .overlay(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.black.opacity(0.03)))
    }
}

enum GymText {
    static let dayLetter: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEEEE"
        return f
    }()

    static let day: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEE d MMM"
        return f
    }()

    static func kg(_ v: Double) -> String {
        if v == v.rounded() { return String(Int(v)) }
        let half = (v * 2) == (v * 2).rounded()
        return String(format: half ? "%.1f" : "%.2f", v)
    }

    static func tags(_ l: GymLift, last s: GymSet? = nil) -> String {
        var t: [String] = [l.muscleName, l.gear]
        if l.kind == "compound" { t.append("Compound") }
        if let x = last(s) { t.append("last " + x) }
        return t.joined(separator: " · ")
    }

    static func line(_ s: GymSession) -> String {
        var t: String = day.string(from: s.start) + " · \(s.doneSets) sets"
        if s.volume > 0 { t += " · \(Int(s.volume)) kg" }
        if let e = s.end { t += " · " + clock(e.timeIntervalSince(s.start)) }
        return t
    }

    static func clock(_ s: TimeInterval) -> String {
        let t = max(0, Int(s.rounded()))
        return t >= 3600 ? String(format: "%d:%02d:%02d", t / 3600, t / 60 % 60, t % 60) : String(format: "%d:%02d", t / 60, t % 60)
    }

    static func last(_ s: GymSet?) -> String? {
        guard let s else { return nil }
        return s.kg > 0 ? "\(kg(s.kg)) kg × \(s.reps)" : "\(s.reps) reps"
    }

    static func week() -> [Date] {
        var cal = Calendar(identifier: .gregorian)
        cal.firstWeekday = 2
        let start = cal.dateInterval(of: .weekOfYear, for: Date())?.start ?? Calendar.current.startOfDay(for: Date())
        return (0..<7).compactMap { cal.date(byAdding: .day, value: $0, to: start) }
    }
}

struct GymHome: View {
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var places = Places.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @AppStorage("gym.minutes") private var minutes = 60
    @AppStorage("gym.pace") private var pace = "steady"
    @State private var path: [String] = []

    private var acc: Color { look.accent.color }

    var body: some View {
        NavigationStack(path: $path) {
            VStack(spacing: 0) {
                TopTitle("Gym") {
                    TopButton(icon: "xmark", label: "Close") {
                        withAnimation(.snappy(duration: 0.25)) { TabState.shared.gym = false }
                    }
                }
                ScrollView {
                    VStack(alignment: .leading, spacing: PageKit.gap) {
                        week
                        upNext
                        round
                        muscles
                        plan
                        history
                    }
                    .padding(.horizontal, 16)
                    .padding(.top, 18)
                    .padding(.bottom, 24)
                }
                .background(Paper.page)
                .clipShape(TopBar.sheet)
                .refreshable {
                    places.checkHere()
                    await book.sync()
                }
            }
            .background(Color.black)
            .toolbar(.hidden, for: .navigationBar)
            .navigationDestination(for: String.self) { GymPartView(part: $0) }
        }
        .onAppear {
            places.checkHere()
            book.closeStale()
            Task { await book.sync() }
        }
    }

    private var week: some View {
        let did = book.workoutDays
        return HStack(spacing: 0) {
            ForEach(GymText.week(), id: \.self) { d in
                let today = Calendar.current.isDateInToday(d)
                let on = did.contains(GymBook.dayF.string(from: d))
                VStack(spacing: 6) {
                    Text(GymText.dayLetter.string(from: d)).font(.caption2.weight(.semibold)).foregroundStyle(.secondary)
                    Text("\(Calendar.current.component(.day, from: d))")
                        .font(.subheadline.weight(.semibold)).monospacedDigit()
                        .foregroundStyle(today ? Color.white : Color.primary)
                        .frame(width: 34, height: 34)
                        .background(Circle().fill(today ? acc : Color.clear))
                    Circle().fill(on ? acc : Color.primary.opacity(0.08)).frame(width: 6, height: 6)
                }
                .frame(maxWidth: .infinity)
                .accessibilityElement(children: .ignore)
                .accessibilityLabel(GymText.day.string(from: d) + (on ? ", worked out" : ""))
            }
        }
        .gymCard(12)
    }

    @ViewBuilder private var upNext: some View {
        if let s = book.live {
            PageSection("Now", icon: "bolt.fill") { liveCard(s) }
        } else if let p = book.nextPart, let g = book.part(p) {
            PageSection("Up next", icon: "sparkles", note: book.doneToday ? "you trained today" : nil) { nextCard(g) }
        }
    }

    private func liveCard(_ s: GymSession) -> some View {
        let ex = s.exercises.indices.contains(s.current) ? s.exercises[s.current] : nil
        return Button {
            link.tab = "gymlive"
        } label: {
            HStack(spacing: 14) {
                if let ex { GymThumb(lib: ex.lib, size: 60, moving: true) }
                VStack(alignment: .leading, spacing: 4) {
                    Text("Workout in progress").font(.headline)
                    Text(ex?.name ?? GymStart.join(s.parts.compactMap { book.part($0)?.name }))
                        .font(.subheadline).foregroundStyle(.secondary).lineLimit(1)
                    TimelineView(.periodic(from: .now, by: 1)) { t in
                        Text(GymText.clock(t.date.timeIntervalSince(s.start)) + " · \(s.doneSets) sets")
                            .font(.footnote.weight(.semibold)).monospacedDigit().foregroundStyle(acc)
                    }
                }
                Spacer(minLength: 4)
                Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold)).foregroundStyle(.tertiary)
            }
            .gymCard()
        }
        .buttonStyle(.plain)
    }

    private func nextCard(_ g: GymGroup) -> some View {
        let r = book.routine(g.id)
        return VStack(alignment: .leading, spacing: 14) {
            HStack(alignment: .top, spacing: 14) {
                MuscleMap(muscles: g.muscles).frame(width: 64, height: 110)
                VStack(alignment: .leading, spacing: 6) {
                    Text(g.name).font(.title3.weight(.semibold))
                    Text(book.lastTrained(g.id).map { "Last trained " + GymBook.ago($0) } ?? "Not trained yet")
                        .font(.footnote).foregroundStyle(.secondary)
                    ForEach(r.prefix(4), id: \.self) { lib in
                        HStack(spacing: 6) {
                            Circle().fill(acc).frame(width: 5, height: 5)
                            Text(GymLibrary.byID[lib]?.title ?? lib).font(.subheadline).lineLimit(1)
                        }
                    }
                    if r.count > 4 { Text("+\(r.count - 4) more").font(.caption).foregroundStyle(.secondary) }
                }
                Spacer(minLength: 0)
            }
            startRow
        }
        .gymCard()
    }

    @ViewBuilder private var startRow: some View {
        if places.atGym {
            WideButton(title: "Start a workout", icon: "play.fill") { link.tab = "gymstart" }
        } else {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Image(systemName: "location.fill").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                Text("A workout starts at the gym. Look through any part below meanwhile.")
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 4)
                SectionLink(title: "Check", icon: nil) { places.checkHere() }
            }
        }
    }

    private var round: some View {
        let n = book.parts.count
        return PageSection("Round \(book.saved.rounds)", icon: "arrow.triangle.2.circlepath",
                           note: "\(book.roundDone) of \(n) parts") {
            VStack(alignment: .leading, spacing: 12) {
                GeometryReader { geo in
                    ZStack(alignment: .leading) {
                        Capsule().fill(Color.primary.opacity(0.07))
                        Capsule().fill(acc).frame(width: max(8, geo.size.width * CGFloat(book.roundDone) / CGFloat(max(1, n))))
                    }
                }
                .frame(height: 8)
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 96), spacing: 8)], alignment: .leading, spacing: 8) {
                    ForEach(book.parts) { g in
                        let done = book.inRound(g.id)
                        HStack(spacing: 5) {
                            Image(systemName: done ? "checkmark.circle.fill" : "circle")
                                .font(.system(size: 13, weight: .semibold)).foregroundStyle(done ? acc : Color.secondary)
                            Text(g.name).font(.subheadline.weight(done ? .semibold : .regular)).lineLimit(1)
                        }
                    }
                }
                Text("Each part once, then the round starts again.").font(.footnote).foregroundStyle(.secondary)
            }
            .gymCard()
        }
    }

    private var muscles: some View {
        PageSection("Target muscles", icon: "figure.strengthtraining.traditional") {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 12) {
                    ForEach(book.parts) { g in
                        NavigationLink(value: g.id) { muscleCard(g) }.buttonStyle(.plain)
                    }
                }
                .padding(.vertical, 8)
            }
            .contentMargins(.horizontal, 16, for: .scrollContent)
            .padding(.horizontal, -16)
        }
    }

    private func muscleCard(_ g: GymGroup) -> some View {
        let why = book.why(g.id)
        let next = book.nextPart == g.id && book.live == nil
        return VStack(alignment: .leading, spacing: 6) {
            MuscleMap(muscles: g.muscles, dim: !why.isEmpty).frame(height: 118).frame(maxWidth: .infinity)
            Text(g.name).font(.headline)
            Text("\(book.routine(g.id).count) in routine · \(book.lifts(g.id).count) in all")
                .font(.caption).foregroundStyle(.secondary).lineLimit(1)
            Text(next ? "Up next" : why.isEmpty ? (book.lastTrained(g.id).map { "Last " + GymBook.ago($0) } ?? "Not trained yet") : why)
                .font(.caption.weight(.semibold)).foregroundStyle(next ? acc : Color.secondary).lineLimit(1)
        }
        .frame(width: 136)
        .gymCard(12)
    }

    private var plan: some View {
        let p = GymPace.of(pace)
        return PageSection("Your plan", icon: "slider.horizontal.3") {
            VStack(alignment: .leading, spacing: 12) {
                Text("Time").font(.subheadline.weight(.semibold))
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach([30, 45, 60, 75, 90], id: \.self) { m in
                            Button { minutes = m; Haptic.tap() } label: { GymChip(text: "\(m) min", on: minutes == m) }
                                .buttonStyle(.plain)
                        }
                    }
                }
                Text("Intensity").font(.subheadline.weight(.semibold))
                HStack(spacing: 8) {
                    ForEach(GymPace.all) { q in
                        Button { pace = q.id; Haptic.tap() } label: { GymChip(text: q.name, on: pace == q.id) }
                            .buttonStyle(.plain)
                    }
                }
                Text("\(p.sets) sets of \(p.reps) · \(p.rest) s rest · \(max(2, min(8, minutes / 15 + 1))) exercises a session")
                    .font(.footnote).foregroundStyle(.secondary)
            }
            .gymCard()
        }
    }

    @ViewBuilder private var history: some View {
        let done = book.finished
        if !done.isEmpty {
            PageSection("Workouts", icon: "clock.arrow.circlepath", note: "\(done.count) on this phone") {
                VStack(spacing: 0) {
                    ForEach(Array(done.prefix(8).enumerated()), id: \.element.id) { i, s in
                        if i > 0 { Rectangle().fill(Paper.line).frame(height: 1).padding(.leading, 4) }
                        HStack(alignment: .top, spacing: 12) {
                            VStack(alignment: .leading, spacing: 3) {
                                Text(GymStart.join(s.trained.compactMap { book.part($0)?.name }))
                                    .font(.subheadline.weight(.semibold)).lineLimit(1)
                                Text(GymText.line(s))
                                    .font(.caption).foregroundStyle(.secondary).monospacedDigit()
                            }
                            Spacer(minLength: 6)
                            Text(s.sync.done ? (s.sync.note.isEmpty ? "With Moo" : "Phone only") : "Waiting for Moo")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(s.sync.done && s.sync.note.isEmpty ? acc : Color.secondary)
                        }
                        .padding(.vertical, 10)
                    }
                }
                .gymCard(14)
                if book.waiting > 0 {
                    Text(link.on ? (book.syncing ? "Sending to Moo…" : "Goes to Moo in a moment.")
                         : "Saved on this phone: it goes to Moo by itself when she's on.")
                        .font(.footnote).foregroundStyle(.secondary)
                }
            }
        }
    }
}

struct GymPartView: View {
    let part: String
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var look = Look.shared
    @State private var muscle = ""
    @State private var shown: GymLift?

    var body: some View {
        let g = book.part(part)
        ScrollView {
            VStack(alignment: .leading, spacing: PageKit.gap) {
                if let g { header(g) }
                routine
                if let g { all(g) }
            }
            .padding(.horizontal, 16)
            .padding(.top, 18)
            .padding(.bottom, 24)
        }
        .background(Paper.page)
        .navigationTitle(g?.name ?? "")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .blackBar()
        .sheet(item: $shown) { GymLiftSheet(lift: $0, part: part) }
    }

    private var acc: Color { look.accent.color }

    private func header(_ g: GymGroup) -> some View {
        let why = book.why(g.id)
        return HStack(alignment: .center, spacing: 16) {
            MuscleMap(muscles: g.muscles).frame(width: 96, height: 160)
            VStack(alignment: .leading, spacing: 6) {
                Text(g.name).font(.title2.weight(.semibold))
                Text(g.muscles.map { $0.replacingOccurrences(of: "_", with: " ").capitalized }.joined(separator: ", "))
                    .font(.subheadline).foregroundStyle(.secondary)
                Text(book.lastTrained(g.id).map { "Last trained " + GymBook.ago($0) } ?? "Not trained yet")
                    .font(.footnote).foregroundStyle(.secondary)
                if !why.isEmpty {
                    GymChip(text: why, dim: true).padding(.top, 2)
                } else if book.nextPart == g.id {
                    GymChip(text: "Up next", on: true).padding(.top, 2)
                }
            }
            Spacer(minLength: 0)
        }
        .gymCard()
    }

    private var routine: some View {
        let r = book.routine(part)
        return PageSection("Your routine", icon: "list.number", note: "a session does these in order") {
            VStack(spacing: 0) {
                if r.isEmpty {
                    Text("Add exercises from the list below.").font(.subheadline).foregroundStyle(.secondary)
                        .frame(maxWidth: .infinity, alignment: .leading).padding(.vertical, 8)
                }
                ForEach(Array(r.enumerated()), id: \.element) { i, lib in
                    if let l = GymLibrary.byID[lib] {
                        if i > 0 { Rectangle().fill(Paper.line).frame(height: 1).padding(.leading, 84) }
                        HStack(spacing: 12) {
                            Text("\(i + 1)").font(.subheadline.weight(.semibold)).monospacedDigit().foregroundStyle(acc)
                                .frame(width: 18)
                            GymThumb(lib: lib, size: 48)
                            VStack(alignment: .leading, spacing: 3) {
                                Text(l.title).font(.subheadline.weight(.semibold)).lineLimit(2)
                                Text(GymText.last(book.last(lib)).map { "Last " + $0 } ?? l.gear)
                                    .font(.caption).foregroundStyle(.secondary)
                            }
                            Spacer(minLength: 4)
                            Menu {
                                Button { move(i, -1) } label: { Label("Move up", systemImage: "arrow.up") }.disabled(i == 0)
                                Button { move(i, 1) } label: { Label("Move down", systemImage: "arrow.down") }.disabled(i == r.count - 1)
                                Button(role: .destructive) { book.toggleRoutine(part, lib) } label: {
                                    Label("Take out", systemImage: "minus.circle")
                                }
                            } label: {
                                Image(systemName: "ellipsis").font(.system(size: 15, weight: .semibold))
                                    .foregroundStyle(.secondary).frame(width: 34, height: 34).contentShape(Rectangle())
                            }
                        }
                        .padding(.vertical, 8)
                        .contentShape(Rectangle())
                        .onTapGesture { shown = l }
                    }
                }
            }
            .gymCard(12)
        }
    }

    private func move(_ i: Int, _ by: Int) {
        let r = book.routine(part)
        let to = i + by
        guard r.indices.contains(i), r.indices.contains(to) else { return }
        book.moveRoutine(part, from: IndexSet(integer: i), to: by > 0 ? to + 1 : to)
        Haptic.tap()
    }

    private func all(_ g: GymGroup) -> some View {
        let lifts = book.lifts(part).filter { muscle.isEmpty || $0.muscle == muscle }
        return PageSection("All exercises", icon: "square.grid.2x2", note: "\(lifts.count)") {
            if g.muscles.count > 1 {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        Button { muscle = "" } label: { GymChip(text: "All", on: muscle.isEmpty) }.buttonStyle(.plain)
                        ForEach(g.muscles, id: \.self) { m in
                            Button { muscle = m } label: {
                                GymChip(text: m.replacingOccurrences(of: "_", with: " ").capitalized, on: muscle == m)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
            LazyVStack(spacing: 0) {
                ForEach(Array(lifts.enumerated()), id: \.element.id) { i, l in
                    if i > 0 { Rectangle().fill(Paper.line).frame(height: 1).padding(.leading, 66) }
                    let mine = book.inRoutine(part, l.id)
                    HStack(spacing: 12) {
                        GymThumb(lib: l.id, size: 54)
                        VStack(alignment: .leading, spacing: 3) {
                            Text(l.title).font(.subheadline.weight(.semibold)).lineLimit(2)
                            Text(GymText.tags(l))
                                .font(.caption).foregroundStyle(.secondary).lineLimit(1)
                        }
                        Spacer(minLength: 4)
                        Button { book.toggleRoutine(part, l.id) } label: {
                            Image(systemName: mine ? "checkmark.circle.fill" : "plus.circle")
                                .font(.system(size: 22, weight: .regular))
                                .foregroundStyle(mine ? acc : Color.secondary)
                                .frame(width: 40, height: 40)
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel(mine ? "Take out of the routine" : "Add to the routine")
                    }
                    .padding(.vertical, 8)
                    .contentShape(Rectangle())
                    .onTapGesture { shown = l }
                }
            }
            .gymCard(12)
        }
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
                VStack(alignment: .leading, spacing: 18) {
                    ExercisePicture(lib: lift.id)
                        .frame(height: 230).frame(maxWidth: .infinity)
                        .padding(12)
                        .background(RoundedRectangle(cornerRadius: 22, style: .continuous).fill(Color.white)
                            .shadow(color: Color.black.opacity(0.08), radius: 14, x: 0, y: 4))
                    VStack(alignment: .leading, spacing: 4) {
                        Text(lift.title).font(.title2.weight(.semibold))
                        Text(GymText.tags(lift))
                            .font(.subheadline).foregroundStyle(.secondary)
                    }
                    if book.last(lift.id) != nil || book.best(lift.id) != nil {
                        HStack(spacing: 10) {
                            stat("Last time", GymText.last(book.last(lift.id)) ?? "–")
                            stat("Heaviest", book.best(lift.id).map { GymText.kg($0) + " kg" } ?? "–")
                        }
                    }
                    if let steps = lift.steps, !steps.isEmpty {
                        PageSection("How to", icon: "list.bullet") {
                            VStack(alignment: .leading, spacing: 10) {
                                ForEach(Array(steps.enumerated()), id: \.offset) { i, s in
                                    HStack(alignment: .firstTextBaseline, spacing: 10) {
                                        Text("\(i + 1)").font(.subheadline.weight(.semibold)).monospacedDigit()
                                            .foregroundStyle(Look.shared.accent.color).frame(width: 18, alignment: .leading)
                                        Text(s).font(.subheadline).fixedSize(horizontal: false, vertical: true)
                                    }
                                }
                            }
                        }
                    }
                    if let tips = lift.tips, !tips.isEmpty {
                        PageSection("Tips", icon: "lightbulb") {
                            VStack(alignment: .leading, spacing: 8) {
                                ForEach(tips, id: \.self) { t in
                                    Text(t).font(.subheadline).fixedSize(horizontal: false, vertical: true)
                                }
                            }
                        }
                    }
                    if let part {
                        let mine = book.inRoutine(part, lift.id)
                        WideButton(title: mine ? "In your routine" : "Add to your routine", icon: mine ? "checkmark" : "plus",
                                   quiet: mine) { book.toggleRoutine(part, lift.id) }
                    }
                    Text("Drawings and steps: Everkinetic, CC BY-SA.").font(.caption2).foregroundStyle(.secondary)
                }
                .padding(16)
            }
            .background(Paper.page)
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
        .gymCard(12, radius: 16)
    }
}
