import PDFKit
import SwiftUI
import UIKit

@MainActor final class MktDeepBox: ObservableObject {
    static let shared = MktDeepBox()
    struct Run { var steps: [String]; var since: Date }

    @Published private(set) var reads: [String: [MktDeepRead]] = [:]
    @Published private(set) var running: [String: Run] = [:]
    @Published private(set) var faults: [String: String] = [:]
    private var jobs: [String: Task<Void, Never>] = [:]
    private var holds: [String: UIBackgroundTaskIdentifier] = [:]
    private static let most = 6

    private static let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.urlCache = nil
        c.httpCookieStorage = nil
        c.timeoutIntervalForRequest = 180
        c.timeoutIntervalForResource = 1200
        return URLSession(configuration: c)
    }()

    private func file(_ id: String) -> String { "deep_\(MktDisk.safe(id)).json" }
    func open(_ id: String) {
        guard reads[id] == nil else { return }
        reads[id] = MktMade.shot ? [MktMade.deep] : MktDisk.read(file(id), [MktDeepRead].self) ?? []
    }
    func remove(_ r: MktDeepRead, _ id: String) {
        reads[id]?.removeAll { $0.id == r.id }
        MktDisk.write(file(id), reads[id] ?? [], keep: true)
    }

    func start(_ s: MktDeepSubject, question: String? = nil) {
        guard running[s.id] == nil, !MktMade.shot else { return }
        open(s.id)
        faults[s.id] = nil
        running[s.id] = Run(steps: ["Starting"], since: Date())
        jobs[s.id] = Task {
            holds[s.id] = UIApplication.shared.beginBackgroundTask(withName: "markets.read") { [weak self] in self?.letGo(s.id) }
            do {
                let r = try await run(s, question)
                reads[s.id] = Array(([r] + (reads[s.id] ?? [])).prefix(Self.most))
                MktDisk.write(file(s.id), reads[s.id] ?? [], keep: true)
                Haptic.done()
            } catch {
                if !Task.isCancelled { faults[s.id] = Self.says(error); Haptic.warn() }
            }
            running[s.id] = nil
            jobs[s.id] = nil
            letGo(s.id)
        }
    }
    private func letGo(_ id: String) {
        if let h = holds.removeValue(forKey: id), h != .invalid { UIApplication.shared.endBackgroundTask(h) }
    }
    func stop(_ id: String) { jobs[id]?.cancel() }

    private func step(_ id: String, _ s: String) {
        guard running[id] != nil, running[id]?.steps.last != s else { return }
        running[id]?.steps.append(s)
    }
    private static func says(_ e: Error) -> String {
        if let f = e as? MktFault { return f.says }
        switch (e as? URLError)?.code {
        case .notConnectedToInternet?: return "No internet. Nothing was kept."
        case .networkConnectionLost?: return "The connection broke before the answer was complete. Keep Kosmos open while it reads."
        case .timedOut?: return "Claude took too long. Try again."
        default: return "Claude couldn't be reached. Try again."
        }
    }

    private func run(_ s: MktDeepSubject, _ question: String?) async throws -> MktDeepRead {
        guard let key = ClaudeKey.read() else { throw MktFault(says: "Add your Claude API key in Setup first.", noKey: true) }
        var paper: String?
        if s.kind == .issue, s.market == .india, let u = s.links.first(where: { $0.link.lowercased().contains(".pdf") }).flatMap({ URL(string: $0.link) }) {
            step(s.id, "Reading the prospectus")
            paper = await Self.pages(u)
            try Task.checkCancellation()
        }
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_GB"); f.dateFormat = "d MMMM yyyy"
        let user = MktDeep.user(s, question: question, paper: paper, today: f.string(from: Date()))
        var past: [[[String: Any]]] = [], used: [[String: Any]] = [], box: String?
        for _ in 0...MktDeep.resumes {
            let got = try await ask(MktDeep.body(s, model: Claude.model, user: user, past: past, box: box), key, s.id)
            used.append(got.usage)
            box = got.box ?? box
            switch got.stop {
            case "end_turn":
                guard let r = MktDeep.read(got.content, question: question, usage: used, now: Date()) else { throw MktFault(says: "Claude's answer could not be read. Try again.") }
                return r
            case "pause_turn": past.append(got.content)
            case "refusal": throw MktFault(says: "Claude declined this one.")
            case "max_tokens": throw MktFault(says: "The answer grew too long and was cut off. Ask something narrower.")
            default: throw MktFault(says: "Claude stopped before the answer was complete. Try again.")
            }
        }
        throw MktFault(says: "The research took too many rounds. Ask something narrower.")
    }

    private func ask(_ body: [String: Any], _ key: String, _ id: String) async throws -> MktDeepStream {
        guard let url = URL(string: "https://api.anthropic.com/v1/messages") else { throw URLError(.badURL) }
        var r = URLRequest(url: url)
        r.httpMethod = "POST"
        r.setValue(key, forHTTPHeaderField: "x-api-key")
        r.setValue("2026-10-21", forHTTPHeaderField: "anthropic-version")
        r.setValue("application/json", forHTTPHeaderField: "content-type")
        r.setValue("server-side-fallback-2026-07-01", forHTTPHeaderField: "anthropic-beta")
        r.httpBody = try JSONSerialization.data(withJSONObject: body)
        let (bytes, answer) = try await Self.session.bytes(for: r)
        let code = (answer as? HTTPURLResponse)?.statusCode ?? 0
        guard code == 200 else {
            var d = Data()
            for try await b in bytes { d.append(b); if d.count > 20_000 { break } }
            if code == 401 { throw MktFault(says: "Your Claude API key was refused.", code: code) }
            let m = MktRead.str((MktRead.json(d)?["error"] as? [String: Any])?["message"])
            throw MktFault(says: m.map { "Claude: \($0.prefix(200))" } ?? "Claude answered \(code).", code: code)
        }
        var s = MktDeepStream()
        for try await line in bytes.lines {
            switch s.take(line) {
            case .search(let q)?: step(id, "Searching: \(q)")
            case .open(let h)?: step(id, "Reading \(h)")
            case .think?: step(id, "Thinking it through")
            case .write?: step(id, "Writing it up")
            case nil: break
            }
            if let f = s.fault { throw MktFault(says: "Claude: \(f.prefix(200))") }
        }
        guard s.ended else { throw URLError(.networkConnectionLost) }
        return s
    }

    private static func pages(_ u: URL) async -> String? {
        guard u.scheme == "https", let (d, r) = try? await session.data(from: u), (r as? HTTPURLResponse)?.statusCode == 200, d.count < 80_000_000 else { return nil }
        return await Task.detached(priority: .userInitiated) { () -> String? in
            guard let doc = PDFDocument(data: d) else { return nil }
            var all: [String] = []
            for n in 0..<min(doc.pageCount, 900) { autoreleasepool { all.append(doc.page(at: n)?.string ?? "") } }
            let t = MktProspectus.pick(all)
            return t.isEmpty ? nil : t
        }.value
    }
}

struct MktDeepBlock: View {
    let subject: MktDeepSubject
    @ObservedObject private var deep = MktDeepBox.shared
    @ObservedObject private var box = Markets.shared
    @State private var hasKey = false

    var body: some View {
        if MktMade.shot || !box.settings.sample {
            VStack(alignment: .leading, spacing: 12) {
                MktHead("Deep read by Claude")
                if let run = deep.running[subject.id] { MktDeepRun(id: subject.id, run: run) }
                else if let r = deep.reads[subject.id]?.first { last(r) }
                else if hasKey { offer }
                else { MktQuiet(text: "Claude can research \(subject.name) on the web: filings, results, rivals and news, then write up the reasons for and against with their sources. It needs your Claude API key, in Setup under Claude.", icon: "sparkles") }
                if let f = deep.faults[subject.id] { MktQuiet(text: f, icon: "exclamationmark.triangle") }
            }
            .onAppear { hasKey = MktMade.shot || ClaudeKey.saved; deep.open(subject.id) }
        }
    }

    private var offer: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Claude reads filings, results, rivals and recent news, then writes up the reasons for and against with their sources." + (subject.kind == .issue && subject.market == .india ? " For a new issue it also reads the prospectus, which can be a large download." : ""))
                .font(.system(size: 15)).fixedSize(horizontal: false, vertical: true)
            Button { Haptic.bump(); deep.start(subject) } label: {
                Text("Research \(subject.symbol ?? subject.name)").font(.system(size: 16, weight: .semibold)).lineLimit(1).foregroundStyle(MoneyLook.onSolid)
                    .frame(maxWidth: .infinity).frame(height: 48).background(Pill().fill(MoneyLook.solid))
            }
            .buttonStyle(.plain)
            MktDeepAsk(subject: subject)
            Text("Uses your Claude credit: up to \(MktDeep.searches) web searches at $0.01 each and the pages it reads. The cost is shown afterwards. No prices from your accounts are sent.")
                .font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
        .padding(16).background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
    }

    private func last(_ r: MktDeepRead) -> some View {
        NavigationLink { MktDeepPage(subject: subject) } label: {
            VStack(alignment: .leading, spacing: 12) {
                if let q = r.question { Text(q).font(.system(size: 16, weight: .semibold)).multilineTextAlignment(.leading) }
                if let v = r.score(subject.rated) {
                    HStack(spacing: 14) {
                        MktRing(score: v, size: 52)
                        VStack(alignment: .leading, spacing: 2) {
                            Text("\(MktRating.word(v)), by Claude").font(.system(size: 17, weight: .semibold))
                            Text("From what it read, by the same steps").font(.system(size: 14)).foregroundStyle(.secondary)
                        }
                        .multilineTextAlignment(.leading)
                    }
                }
                Text(r.summary).font(.system(size: 16)).multilineTextAlignment(.leading).lineLimit(9)
                if !r.good.isEmpty || !r.bad.isEmpty {
                    MktBalance(good: r.good.reduce(0) { $0 + $1.weight }, bad: r.bad.reduce(0) { $0 + $1.weight })
                }
                HStack { Text("\(r.count) · \(MktWhen.ago(r.at))").monospacedDigit().foregroundStyle(.secondary); Spacer(minLength: 8); MktMore("Read it all") }
                    .font(.system(size: 14, weight: .medium))
            }
            .padding(16).frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct MktDeepRun: View {
    let id: String
    let run: MktDeepBox.Run
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(spacing: 10) {
                ProgressView()
                TimelineView(.periodic(from: run.since, by: 1)) { t in
                    let s = max(0, Int(t.date.timeIntervalSince(run.since)))
                    Text("Researching, \(s / 60):\(String(format: "%02d", s % 60))").font(.system(size: 16, weight: .medium)).monospacedDigit()
                }
                Spacer(minLength: 8)
                Button("Stop") { Haptic.tap(); MktDeepBox.shared.stop(id) }.font(.system(size: 15, weight: .medium)).foregroundStyle(.secondary).buttonStyle(.plain)
            }
            VStack(alignment: .leading, spacing: 6) {
                let few = Array(run.steps.enumerated().suffix(4))
                ForEach(few, id: \.offset) { n, s in
                    Text(s).font(.system(size: 14)).lineLimit(1).foregroundStyle(n == run.steps.count - 1 ? .primary : .secondary)
                }
            }
            Text("Keep Kosmos open until it is done. You can look at other pages meanwhile.").font(.system(size: 13)).foregroundStyle(.secondary)
        }
        .padding(16).frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
    }
}

struct MktDeepAsk: View {
    let subject: MktDeepSubject
    @State private var text = ""
    private var asked: String { text.trimmingCharacters(in: .whitespacesAndNewlines) }
    var body: some View {
        HStack(alignment: .bottom, spacing: 8) {
            TextField("Or ask something about it", text: $text, axis: .vertical).lineLimit(1...4).font(.system(size: 16))
                .padding(.horizontal, 14).padding(.vertical, 11)
                .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).fill(Color(.systemBackground)))
            Button { Haptic.bump(); MktDeepBox.shared.start(subject, question: asked); text = "" } label: {
                Image(systemName: "arrow.up").font(.system(size: 16, weight: .semibold)).foregroundStyle(MoneyLook.onSolid)
                    .frame(width: 42, height: 42).background(Circle().fill(MoneyLook.solid))
            }
            .buttonStyle(.plain).disabled(asked.isEmpty).opacity(asked.isEmpty ? 0.35 : 1).accessibilityLabel("Ask Claude")
        }
    }
}

struct MktDeepPage: View {
    let subject: MktDeepSubject
    @ObservedObject private var deep = MktDeepBox.shared
    @ObservedObject private var box = Markets.shared
    @State private var shown: Double?
    @State private var filled: Int?
    @State private var removing = false
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var openURL

    private var all: [MktDeepRead] { deep.reads[subject.id] ?? [] }
    private var read: MktDeepRead? { all.first { $0.id == shown } ?? all.first }

    var body: some View {
        MktPage(title: "Deep read", top: { if let r = read { top(r) } }, sheet: {
            if let run = deep.running[subject.id] { MktDeepRun(id: subject.id, run: run) }
            if let f = deep.faults[subject.id] { MktQuiet(text: f, icon: "exclamationmark.triangle") }
            if let r = read { whole(r) }
        })
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Menu {
                    if all.count > 1 {
                        Section("Earlier") { ForEach(all) { r in FilterTick(title: r.question ?? "Research, \(MktWhen.ago(r.at))", on: r.id == read?.id) { shown = r.id; filled = nil } } }
                    }
                    Button { deep.start(subject); shown = nil } label: { Label("Research again", systemImage: "arrow.clockwise") }.disabled(deep.running[subject.id] != nil)
                    Button(role: .destructive) { removing = true } label: { Label("Remove this read", systemImage: "trash") }
                } label: { Image(systemName: "ellipsis") }
                .accessibilityLabel("More")
            }
        }
        .confirmationDialog("Remove this read from the phone?", isPresented: $removing, titleVisibility: .visible) {
            Button("Remove", role: .destructive) { if let r = read { deep.remove(r, subject.id); shown = nil; if all.isEmpty { dismiss() } } }
        }
        .onAppear { deep.open(subject.id) }
        .onChange(of: all.first?.id) { _, _ in shown = nil; filled = nil }
    }

    private func top(_ r: MktDeepRead) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(subject.name).font(.system(size: 24, weight: .semibold)).foregroundStyle(.white).fixedSize(horizontal: false, vertical: true)
            Text("\(r.count) · \(MktWhen.ago(r.at)) · about $\(String(format: "%.2f", r.cost))").font(.system(size: 14)).monospacedDigit().foregroundStyle(MktInk.quiet)
        }
        .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 18)
    }

    @ViewBuilder private func whole(_ r: MktDeepRead) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            if let q = r.question { Text(q).font(.system(size: 20, weight: .semibold)).fixedSize(horizontal: false, vertical: true) }
            Text(r.summary).font(.system(size: 17)).lineSpacing(3).fixedSize(horizontal: false, vertical: true)
            if !r.good.isEmpty || !r.bad.isEmpty { MktBalance(good: r.good.reduce(0) { $0 + $1.weight }, bad: r.bad.reduce(0) { $0 + $1.weight }).padding(.top, 2) }
        }
        judged(r)
        reasons("Reasons to buy", r.good, .good, r)
        reasons("Reasons to avoid", r.bad, .bad, r)
        if !r.business.isEmpty { part("How it works") { Text(r.business).font(.system(size: 16)).lineSpacing(2).fixedSize(horizontal: false, vertical: true) } }
        if !r.numbers.isEmpty { part("The numbers and what they mean") { numbers(r) } }
        if !r.news.isEmpty { part("News and why it matters") { news(r) } }
        bits("What could change this", r.change, "eye")
        bits("Check before you decide", r.check, "checklist")
        bits("Not found", r.unknown, "questionmark")
        if subject.kind == .issue, !r.figures.isEmpty { figures(r) }
        sources(r)
        MktHead("Ask more")
        MktDeepAsk(subject: subject).padding(12).background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft)).disabled(deep.running[subject.id] != nil)
        MktQuiet(text: "Written by Claude from the sources above. It can be wrong or out of date, so open the source of anything that matters. General information, not advice for you.")
    }

    @ViewBuilder private func judged(_ r: MktDeepRead) -> some View {
        if let all = r.judged, !all.isEmpty {
            let score = r.score(subject.rated), parts = MktGuide.of(subject.rated).parts
            VStack(alignment: .leading, spacing: 12) {
                MktHead("Claude's rating")
                VStack(alignment: .leading, spacing: 20) {
                    HStack(spacing: 18) {
                        MktRing(score: score, size: 76)
                        VStack(alignment: .leading, spacing: 4) {
                            Text(score.map(MktRating.word) ?? "Too little found").font(.system(size: 20, weight: .semibold))
                            if let o = own { Text("The app's own rating is \(MktRating.say(o)), from the figures alone.").font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true) }
                        }
                    }
                    if let l = r.held.flatMap(MktLid.named) {
                        Text("Held at \(MktRating.say(l.most)) at most, because \(l.why).").font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    }
                    ForEach(parts, id: \.id) { p in
                        if let a = all.first(where: { $0.id == p.id }) {
                            VStack(alignment: .leading, spacing: 6) {
                                MktPartBar(part: MktRating.Part(id: p.id, name: p.name, says: p.says, weight: p.weight, score: a.points, known: a.points == nil ? 0 : 1, of: 1))
                                if !a.why.isEmpty { Text(a.why).font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true) }
                            }
                        }
                    }
                }
                .padding(18).frame(maxWidth: .infinity, alignment: .leading)
                .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
            }
        }
    }
    private var own: Double? {
        if subject.kind == .issue { return box.ipos.first { $0.id == subject.id }.flatMap { MktIssueInsight.of($0, .years).rating?.score } }
        return subject.symbol.flatMap { MktRatings.shared.kept(subject.market, $0) }
    }

    private func part<C: View>(_ title: String, @ViewBuilder _ c: () -> C) -> some View {
        VStack(alignment: .leading, spacing: 10) { MktHead(title); c() }
    }
    @ViewBuilder private func from(_ n: Int, _ r: MktDeepRead) -> some View {
        if let l = r.link(n) {
            if let u = URL(string: l.link), !l.link.isEmpty {
                Button { openURL(u) } label: { Label(l.name, systemImage: "arrow.up.right").font(.system(size: 13, weight: .medium)).lineLimit(1).foregroundStyle(.secondary) }.buttonStyle(.plain)
            } else { Text(l.name).font(.system(size: 13)).lineLimit(1).foregroundStyle(.secondary) }
        }
    }
    @ViewBuilder private func reasons(_ title: String, _ some: [MktDeepRead.Reason], _ side: MktWhy.Side, _ r: MktDeepRead) -> some View {
        if !some.isEmpty {
            part(title) {
                ForEach(Array(some.enumerated()), id: \.offset) { n, w in
                    if n > 0 { Divider().padding(.leading, 38) }
                    HStack(alignment: .top, spacing: 14) {
                        MktSide(side: side)
                        VStack(alignment: .leading, spacing: 5) {
                            Text(w.title).font(.system(size: 16, weight: .medium))
                            Text(w.why).font(.system(size: 15)).foregroundStyle(.secondary)
                            from(w.source, r)
                        }
                        .fixedSize(horizontal: false, vertical: true)
                        Spacer(minLength: 0)
                    }
                }
            }
        }
    }
    private func numbers(_ r: MktDeepRead) -> some View {
        VStack(spacing: 0) {
            ForEach(Array(r.numbers.enumerated()), id: \.offset) { n, x in
                if n > 0 { Divider().padding(.leading, 16) }
                VStack(alignment: .leading, spacing: 5) {
                    Text(x.name).font(.system(size: 14)).foregroundStyle(.secondary)
                    Text(x.value).font(.system(size: 18, weight: .semibold)).monospacedDigit()
                    if !x.means.isEmpty { Text(x.means).font(.system(size: 15)) }
                    from(x.source, r)
                }
                .fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, 16).padding(.vertical, 13).frame(maxWidth: .infinity, alignment: .leading)
            }
        }
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
    }
    private func news(_ r: MktDeepRead) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            ForEach(Array(r.news.enumerated()), id: \.offset) { n, x in
                if n > 0 { Divider() }
                VStack(alignment: .leading, spacing: 5) {
                    if !x.when.isEmpty { Text(x.when).font(.system(size: 13)).foregroundStyle(.secondary) }
                    Text(x.what).font(.system(size: 16, weight: .medium))
                    Text(x.why).font(.system(size: 15)).foregroundStyle(.secondary)
                    from(x.source, r)
                }
                .fixedSize(horizontal: false, vertical: true)
            }
        }
    }
    @ViewBuilder private func bits(_ title: String, _ some: [String], _ icon: String) -> some View {
        if !some.isEmpty {
            part(title) {
                ForEach(Array(some.enumerated()), id: \.offset) { _, s in
                    HStack(alignment: .firstTextBaseline, spacing: 14) {
                        Image(systemName: icon).font(.system(size: 14)).foregroundStyle(.secondary).frame(width: 24)
                        Text(s).font(.system(size: 15)).fixedSize(horizontal: false, vertical: true)
                    }
                }
            }
        }
    }

    private func figures(_ r: MktDeepRead) -> some View {
        let new = MktDeep.fill(box.settings.sheets[subject.id], r, subject.market, now: Markets.now)
        return part("Figures for the scores") {
            VStack(alignment: .leading, spacing: 12) {
                Text(filled.map { "\($0) figures added. The insight and the scores now count them." }
                     ?? (new.added == 0 ? "Nothing new: the figures it found are already entered." : "It found \(new.added) figures the scores are missing. Yours are never replaced, and each keeps its source."))
                    .font(.system(size: 15)).fixedSize(horizontal: false, vertical: true)
                if new.added > 0, filled == nil {
                    Button { box.settings.sheets[subject.id] = new.sheet; filled = new.added; Haptic.done() } label: {
                        Text("Use these figures").font(.system(size: 15, weight: .semibold)).foregroundStyle(MoneyLook.onSolid)
                            .padding(.horizontal, 18).frame(height: 42).background(Pill().fill(MoneyLook.solid))
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(16).frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
        }
    }
    @ViewBuilder private func sources(_ r: MktDeepRead) -> some View {
        let some = r.sources.filter { !$0.link.isEmpty }
        if !some.isEmpty {
            part("Sources") {
                VStack(spacing: 0) {
                    ForEach(Array(some.enumerated()), id: \.offset) { n, l in
                        if n > 0 { Divider().padding(.leading, 16) }
                        Button { if let u = URL(string: l.link) { openURL(u) } } label: {
                            HStack(spacing: 10) {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(l.name).font(.system(size: 15, weight: .medium)).lineLimit(2).multilineTextAlignment(.leading)
                                    Text(URL(string: l.link)?.host ?? "").font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
                                }
                                Spacer(minLength: 0)
                                Image(systemName: "arrow.up.right").font(.system(size: 13, weight: .medium)).foregroundStyle(.tertiary)
                            }
                            .padding(.horizontal, 16).padding(.vertical, 12).contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                    }
                }
                .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
            }
        }
    }
}
