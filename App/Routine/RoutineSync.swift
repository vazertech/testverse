import Combine
import Foundation
import SwiftUI

@MainActor
final class RoutineSync: ObservableObject {
    static let shared = RoutineSync()

    struct PC: Codable, Equatable, Identifiable { var id: String; var name: String; var seen: Double }
    struct Clock: Equatable {
        var mode: String
        var until: Date?
        var left: Int
        var pc: Bool
    }

    @Published private(set) var pcs: [PC] = []
    @Published private(set) var clock: Clock?
    private(set) var call: Date?
    @Published private(set) var code = ""
    @Published private(set) var codeUntil: Date?
    @Published private(set) var problem = ""

    private let keep = UserDefaults.standard
    private var rev: Int?
    private var whole = Date.distantPast
    private var loop: Task<Void, Never>?
    private var pending: Task<Void, Never>?
    private var busy = false
    private var applying = false

    private(set) var active: Bool {
        get { keep.bool(forKey: "routine.sync.on") }
        set { keep.set(newValue, forKey: "routine.sync.on") }
    }
    private var taken: Int {
        get { keep.integer(forKey: "routine.sync.acts") }
        set { keep.set(newValue, forKey: "routine.sync.acts") }
    }
    private var dirty: Bool {
        get { keep.bool(forKey: "routine.sync.dirty") }
        set { keep.set(newValue, forKey: "routine.sync.dirty") }
    }

    init() {
        if let d = keep.data(forKey: "routine.sync.pcs"), let l = try? JSONDecoder().decode([PC].self, from: d) { pcs = l }
        let until = Date(timeIntervalSince1970: keep.double(forKey: "routine.sync.until"))
        if until > Date(), let c = keep.string(forKey: "routine.sync.code") { code = c; codeUntil = until }
    }

    private func setCode(_ c: String, _ until: Date?) {
        if code != c { code = c }
        codeUntil = until
        keep.set(c, forKey: "routine.sync.code")
        keep.set(until?.timeIntervalSince1970 ?? 0, forKey: "routine.sync.until")
    }

    func start() {
        guard loop == nil else { return }
        loop = Task { [weak self] in
            while !Task.isCancelled {
                RoutineStore.shared.tick()
                await self?.pull()
                await RoutinePlay.shared.look()
                if RoutineAlarms.shared.stale {
                    RoutineAlarms.shared.reschedule()
                    self?.changed()
                }
                try? await Task.sleep(nanoseconds: 10_000_000_000)
            }
        }
    }

    func stop() { loop?.cancel(); loop = nil }

    func changed() {
        guard active, !applying else { return }
        dirty = true
        pending?.cancel()
        pending = Task { [weak self] in
            try? await Task.sleep(nanoseconds: 1_200_000_000)
            guard !Task.isCancelled else { return }
            await self?.push()
        }
    }

    @discardableResult
    private func push(_ more: [String: Any] = [:]) async -> Bool {
        guard active else { return false }
        var body = more
        body["plan"] = plan()
        let got = await MooLink.shared.relay("/relay/routine", body)
        note(got.code)
        guard got.code == 200 else { return false }
        dirty = false
        return true
    }

    private func note(_ code: Int) {
        switch code {
        case 200: problem = ""
        case 404: problem = "The relay needs its update first (Moo's relay_setup)."
        case 401: problem = "The relay doesn't know this phone yet. Open Kosmos once while her PC is on."
        case 0: problem = "No internet, or the relay can't be reached."
        default: problem = "The relay answered \(code)."
        }
    }

    private func plan() -> [String: Any] {
        let store = RoutineStore.shared, today = RTime.today()
        let schedule = RoutineAlarms.shared.schedule(Date())
        let names = ["gym": "Gym day", "rest": "Rest day", "sunday": "Sunday, half day", "office": "Office day"]
        let days: [[String: Any]] = (0..<3).map { i in
            let day = RTime.add(today, i), ans = store.answers(day)
            let list: [[String: Any]] = store.blocks(day).compactMap { b in
                guard let at = RTime.moment(day, b.at) else { return nil }
                let effective = schedule.first { $0.day == day && $0.b.id == b.id }?.at ?? at
                let start = effective.timeIntervalSince1970 * 1000
                var state = "open"
                if let a = ans[b.key] {
                    state = a.choice == "going" ? "going" : ["none","skip","tomorrow"].contains(a.choice) ? "off" : "done"
                } else if store.isOff(b, day) { state = "off" }
                return ["id": b.id, "key": b.key, "kind": b.kind, "title": b.title, "sub": b.cut > 0 ? "\(b.cut) min less today" : "",
                        "tip": store.tip(b, day)?.line ?? "", "start": Int(start), "end": Int(start) + b.mins * 60000,
                        "ring": store.dayData(day).alarmEnabled(b) && (b.of.isEmpty || !Routine.stays.contains(b.kind)) && !store.settled(day, b), "state": state,
                        "ask": (Routine.choices[b.kind] ?? []).filter { choice in
                            choice.0 != "none" && (choice.0 != "planned" || !store.food(day, b).isEmpty)
                        }.map { [$0.0, $0.1] }]
            }
            return ["day": day, "label": names[store.type(day)] ?? "", "blocks": list]
        }
        let r = store.settings.ringSet
        let why: [[String: Any]] = Routine.lateReasons.map { ["id": $0.id, "label": $0.name, "kinds": $0.kinds] }
        return ["v": 1, "days": days, "ring": ["secs": r.secs, "every": r.every, "times": r.times, "pc": r.pc] as [String: Any],
                "stand": ["at": [30, 60], "mins": 2] as [String: Any], "reasons": why, "acts": taken]
    }

    func hush(_ day: String, _ block: String) async {
        guard active, !pcs.isEmpty else { return }
        await push(["hush": ["day": day, "block": block]])
    }

    func setClock(_ mode: String, minutes: Int = 0, block: String = "") async {
        var c: [String: Any] = ["mode": mode, "block": block]
        let until = minutes > 0 ? Date().addingTimeInterval(Double(minutes) * 60) : nil
        if let until { c["until"] = Int(until.timeIntervalSince1970 * 1000) }
        clock = Clock(mode: mode, until: until, left: 0, pc: false)
        let got = await MooLink.shared.relay("/relay/routine", ["clock": c])
        note(got.code)
    }

    @discardableResult
    func pull() async -> Bool {
        guard active, !busy else { return false }
        busy = true
        defer { busy = false }
        if dirty { await push() }
        if Date().timeIntervalSince(whole) >= 290 { rev = nil }
        let got = await MooLink.shared.relay("/relay/routine?since=" + (rev.map { String($0) } ?? ""))
        note(got.code)
        guard got.code == 200, let j = got.json else { return false }
        if let until = codeUntil, until < Date() { setCode("", nil) }
        if j["same"] as? Bool == true { closeIfEmpty(); return false }
        rev = (j["rev"] as? NSNumber)?.intValue
        whole = Date()
        let now = ((j["now"] as? NSNumber)?.doubleValue ?? 0) / 1000, skew = now > 0 ? now - Date().timeIntervalSince1970 : 0
        readPCs(j["timers"] as? [[String: Any]] ?? [])
        readClock(j["clock"] as? [String: Any], skew)
        let c = j["call"] as? [String: Any]
        call = c?["on"] as? Bool == true ? Date(timeIntervalSince1970: ((c?["at"] as? NSNumber)?.doubleValue ?? 0) / 1000 - skew) : nil
        RoutineCalls.shared.look()
        if let h = j["hush"] as? [String: Any], h["by"] as? String == "pc", let d = h["day"] as? String, let b = h["block"] as? String {
            let at = (h["at"] as? NSNumber)?.doubleValue ?? 0
            if at > keep.double(forKey: "routine.sync.hush") {
                keep.set(at, forKey: "routine.sync.hush")
                RoutineAlarms.shared.silence(d, b, at: at > 0 ? Date(timeIntervalSince1970: at / 1000 - skew) : Date())
            }
        }
        if !(j["plan"] is [String: Any]) { taken = 0; dirty = true }
        await takeActs(j["acts"] as? [[String: Any]] ?? [])
        if dirty { await push() }
        closeIfEmpty()
        return true
    }

    var pcHere: Bool { pcs.contains { Date().timeIntervalSince1970 - $0.seen < 1800 } }

    var pcCall: Bool {
        guard let call, Date().timeIntervalSince(call) < 6 * 3600, Date().timeIntervalSince(whole) < 1800 else { return false }
        return pcs.contains { whole.timeIntervalSince1970 - $0.seen < 900 }
    }

    @discardableResult
    func look() async -> Bool { rev = nil; return await pull() }

    private func readPCs(_ list: [[String: Any]]) {
        let new = list.compactMap { t -> PC? in
            guard let id = t["id"] as? String else { return nil }
            return PC(id: id, name: t["name"] as? String ?? "PC", seen: ((t["seen"] as? NSNumber)?.doubleValue ?? 0) / 1000)
        }
        if new.count > pcs.count { setCode("", nil) }
        guard new != pcs else { return }
        pcs = new
        keep.set(try? JSONEncoder().encode(new), forKey: "routine.sync.pcs")
    }

    private func readClock(_ c: [String: Any]?, _ skew: Double) {
        guard let c, let mode = c["mode"] as? String else { if clock != nil { clock = nil }; return }
        let ms = (c["until"] as? NSNumber)?.doubleValue ?? 0
        let new = Clock(mode: mode, until: ms > 0 ? Date(timeIntervalSince1970: ms / 1000 - skew) : nil,
                        left: (c["left"] as? NSNumber)?.intValue ?? 0, pc: c["by"] as? String == "pc")
        if new != clock { clock = new }
    }

    private func takeActs(_ list: [[String: Any]]) async {
        let new = list.compactMap { a -> (Int, [String: Any])? in (a["seq"] as? NSNumber).map { ($0.intValue, a) } }
            .filter { $0.0 > taken }.sorted { $0.0 < $1.0 }
        guard !new.isEmpty else { return }
        applying = true
        for (seq, act) in new {
            RoutineStore.shared.apply(act)
            taken = seq
        }
        applying = false
        dirty = true
        await push()
    }

    private func closeIfEmpty() {
        if pcs.isEmpty && code.isEmpty { active = false; clock = nil; call = nil; rev = nil }
    }

    func askCode() async {
        active = true
        let got = await MooLink.shared.relay("/relay/routine/code", [:])
        note(got.code)
        guard got.code == 200, let c = got.json?["code"] as? String else {
            if pcs.isEmpty { active = false }
            return
        }
        let now = (got.json?["now"] as? NSNumber)?.doubleValue ?? 0, until = (got.json?["until"] as? NSNumber)?.doubleValue ?? 0
        setCode(c, Date().addingTimeInterval(max(60, (until - now) / 1000)))
        rev = nil
        await push()
    }

    func forget(_ pc: PC) async {
        let got = await MooLink.shared.relay("/relay/routine", ["forget": pc.id])
        note(got.code)
        guard got.code == 200 else { return }
        readPCs(pcs.filter { $0.id != pc.id }.map { ["id": $0.id, "name": $0.name, "seen": $0.seen * 1000] })
        closeIfEmpty()
    }

    #if targetEnvironment(simulator)
    func pretend(_ list: [PC], _ c: Clock?, _ secret: String = "") {
        pcs = list; clock = c; code = secret; codeUntil = secret.isEmpty ? nil : Date().addingTimeInterval(560)
    }
    #endif
}

struct RtTimerSheet: View {
    var body: some View {
        NavigationStack {
            RtTimerPage().toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button { MooLink.shared.tab = "moo" } label: { Image(systemName: "xmark") }.accessibilityLabel("Close")
                }
            }
        }
    }
}

struct RtTimerPage: View {
    @ObservedObject private var sync = RoutineSync.shared
    @ObservedObject private var store = RoutineStore.shared
    @State private var asking = false
    @State private var off: RoutineSync.PC?

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 26) {
                VStack(alignment: .leading, spacing: 6) {
                    Text("Break timer on my PC").font(.title2.weight(.semibold))
                    Text("The timer follows your day and rings with this phone. Answer, delay, cancel or start a break on either one. It works with Moo off too.")
                        .font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
                ForEach(sync.pcs) { p in pcRow(p) }
                if !sync.code.isEmpty { codeCard }
                if !sync.problem.isEmpty { Text(sync.problem).font(.subheadline).foregroundStyle(Skin.c(.orange)) }
                if !sync.pcs.isEmpty {
                    Toggle("Alarms ring on the PC too", isOn: Binding(get: { store.settings.ringSet.pc }, set: { on in
                        var r = store.settings.ringSet
                        r.pc = on
                        store.setRinging(r)
                    })).tint(Skin.on)
                    RtKeepRow()
                }
            }
            .padding(.horizontal, 20).padding(.top, 12).padding(.bottom, 24)
        }
        .background(Paper.page)
        .safeAreaInset(edge: .bottom) {
            RtButton(title: sync.code.isEmpty ? (sync.pcs.isEmpty ? "Show the code" : "Connect another PC") : "New code", strong: sync.code.isEmpty && sync.pcs.isEmpty) {
                asking = true
                Task { await sync.askCode(); asking = false }
            }
            .disabled(asking)
            .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 12)
            .background(Paper.page)
        }
        .navigationBarTitleDisplayMode(.inline)
        .task {
            while !Task.isCancelled {
                await sync.look()
                try? await Task.sleep(nanoseconds: 5_000_000_000)
            }
        }
        .confirmationDialog("Remove " + (off?.name ?? "this PC") + "?", isPresented: Binding(get: { off != nil }, set: { if !$0 { off = nil } }), titleVisibility: .visible) {
            Button("Remove", role: .destructive) { if let p = off { Task { await sync.forget(p) } } }
        } message: { Text("Its timer stops following your day until you connect it again.") }
    }

    private func pcRow(_ p: RoutineSync.PC) -> some View {
        HStack(spacing: 14) {
            Image(systemName: "desktopcomputer").font(.title3)
            VStack(alignment: .leading, spacing: 2) {
                Text(p.name).font(.body.weight(.semibold))
                Text(Self.seen(p)).font(.subheadline).foregroundStyle(.secondary)
            }
            Spacer(minLength: 8)
            Button("Remove") { off = p }.font(.subheadline).foregroundStyle(Color.secondary)
        }
        .rtCard()
    }

    static func seen(_ p: RoutineSync.PC) -> String {
        guard p.seen > 0 else { return "Connected" }
        let ago = Date().timeIntervalSince1970 - p.seen
        return ago < 180 ? "In step now" : "Last here " + Date(timeIntervalSince1970: p.seen).formatted(.relative(presentation: .named))
    }

    private var codeCard: some View {
        VStack(alignment: .leading, spacing: 16) {
            VStack(alignment: .leading, spacing: 6) {
                RtHeading(text: "Code")
                Text(sync.code.prefix(4) + " " + sync.code.dropFirst(4)).font(.system(size: 34, weight: .semibold)).kerning(2).textSelection(.enabled)
                if let u = sync.codeUntil { Text("Until " + RTime.hhmm(rtMinutes(u))).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
            }
            VStack(alignment: .leading, spacing: 6) {
                RtHeading(text: "Address")
                Text((Pairing.origin ?? "").replacingOccurrences(of: "https://", with: "")).font(.body).textSelection(.enabled)
            }
            Text("On the PC: click the break timer in the bar, then the small arrow beside Break now, then Kosmos. Type both there and press Connect.").font(.subheadline).foregroundStyle(.secondary)
        }
        .rtCard(26)
    }
}

struct RtClock: View {
    @ObservedObject private var sync = RoutineSync.shared
    let now: Date

    var body: some View {
        if !sync.pcs.isEmpty {
            HStack(spacing: 10) {
                Image(systemName: icon).font(.subheadline).foregroundStyle(.secondary)
                Text(line).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 6)
                if resting { RtChip(title: "End break", on: false) { go("work") } } else if sync.clock?.mode == "paused" {
                    RtChip(title: "Go on", on: false) { go("work", (sync.clock?.left ?? 0) / 60) }
                } else {
                    Menu {
                        ForEach([5, 10, 15, 30], id: \.self) { n in Button("\(n) min") { go("break", n) } }
                    } label: {
                        Text("Take a break").font(.subheadline.weight(.medium)).foregroundStyle(Color.primary)
                            .padding(.horizontal, 14).frame(height: 38).background(Pill().fill(RtFill.chip))
                    }
                }
            }
        }
    }

    private var resting: Bool { sync.clock?.mode == "break" && (sync.clock?.until ?? .distantPast) > now }
    private var icon: String { resting ? "cup.and.saucer" : "desktopcomputer" }
    private var line: String {
        guard let c = sync.clock else { return "PC timer" }
        if resting, let u = c.until { return "On a break until " + RTime.hhmm(rtMinutes(u)) }
        if c.mode == "paused" { return "Timer paused" }
        if c.mode == "work", let u = c.until, u > now { return "Break at " + RTime.hhmm(rtMinutes(u)) }
        return "PC timer"
    }
    private func go(_ mode: String, _ n: Int = 0) {
        Haptic.tap()
        let b = RoutineStore.shared.next()?.key ?? ""
        Task { await sync.setClock(mode, minutes: n, block: b) }
    }
}
