import AVFoundation
import Foundation
import SwiftUI
import UIKit

enum ChiefVoiceKey {
    private static let q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: "moo.elevenlabs", kSecAttrAccount as String: "api"]

    static func read() -> String? {
        var out: AnyObject?
        let ask = q.merging([kSecReturnData as String: true, kSecMatchLimit as String: kSecMatchLimitOne] as [String: Any]) { a, _ in a }
        guard SecItemCopyMatching(ask as CFDictionary, &out) == errSecSuccess, let d = out as? Data, let s = String(data: d, encoding: .utf8), !s.isEmpty else { return nil }
        return s
    }

    @discardableResult static func set(_ v: String?) -> Bool {
        SecItemDelete(q as CFDictionary)
        guard let v = v?.trimmingCharacters(in: .whitespacesAndNewlines), !v.isEmpty else { return true }
        let add = q.merging([kSecValueData as String: Data(v.utf8), kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly,
                             kSecAttrSynchronizable as String: false] as [String: Any]) { a, _ in a }
        return SecItemAdd(add as CFDictionary, nil) == errSecSuccess
    }

    static var agent: String {
        get { UserDefaults.standard.string(forKey: "chief.agent") ?? "" }
        set { UserDefaults.standard.set(newValue.trimmingCharacters(in: .whitespacesAndNewlines), forKey: "chief.agent") }
    }
    static var voice: String {
        get { UserDefaults.standard.string(forKey: "chief.voice") ?? "" }
        set { UserDefaults.standard.set(newValue, forKey: "chief.voice") }
    }
    static var voiceName: String {
        get { UserDefaults.standard.string(forKey: "chief.voiceName") ?? "" }
        set { UserDefaults.standard.set(newValue, forKey: "chief.voiceName") }
    }
    static var ready: Bool { !agent.isEmpty && read() != nil }
}

enum ChiefMinutes {
    private static var month: String { "chief.min." + String(Board.dayF.string(from: Date()).prefix(7)) }
    static var used: Double { UserDefaults.standard.double(forKey: month) }
    static func add(_ m: Double) { UserDefaults.standard.set(used + m, forKey: month) }
    static let choices = [60, 120, 240, 600]
    static var most: Int {
        get { UserDefaults.standard.object(forKey: "chief.minMost") as? Int ?? 120 }
        set { UserDefaults.standard.set(newValue, forKey: "chief.minMost") }
    }
    static var left: Double { max(0, Double(most) - used) }
}

enum ChiefLabs {
    struct Voice: Identifiable, Equatable { let id: String; let name: String; let about: String; let sample: URL? }
    enum Got<T> { case ok(T), no(String) }

    private static let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.timeoutIntervalForRequest = 20
        return URLSession(configuration: c)
    }()

    static func ask(_ method: String, _ path: String, _ body: [String: Any]?) async -> (Int, J) {
        guard let key = ChiefVoiceKey.read() else { return (-1, J(nil)) }
        guard let u = URL(string: "https://api.elevenlabs.io" + path) else { return (404, J(nil)) }
        var r = URLRequest(url: u)
        r.httpMethod = method
        r.setValue(key, forHTTPHeaderField: "xi-api-key")
        if let body {
            r.httpBody = try? JSONSerialization.data(withJSONObject: body)
            r.setValue("application/json", forHTTPHeaderField: "Content-Type")
        }
        guard let (d, resp) = try? await session.data(for: r), let code = (resp as? HTTPURLResponse)?.statusCode else { return (0, J(nil)) }
        return ((200...299).contains(code) ? 200 : code, J(try? JSONSerialization.jsonObject(with: d)))
    }

    static func why(_ code: Int) -> String {
        switch code {
        case -1: return "The ElevenLabs key can't be read. Is it in Setup?"
        case 0: return "ElevenLabs can't be reached. Is there internet?"
        case 401, 403: return "ElevenLabs refused the key. It needs access to agents and voices."
        case 404: return "ElevenLabs doesn't know this agent. Check its id in Setup."
        case 429: return "ElevenLabs is busy, or the plan's limit is reached."
        default: return "ElevenLabs answered \(code)."
        }
    }

    private static func get(_ path: String) async -> Got<J> {
        let (code, j) = await ask("GET", path, nil)
        return code == 200 ? .ok(j) : .no(why(code))
    }

    static func address() async -> Got<URL> {
        let id = ChiefVoiceKey.agent.addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? ""
        switch await get("/v1/convai/conversation/get-signed-url?agent_id=" + id) {
        case .no(let why): return .no(why)
        case .ok(let j):
            guard let u = j["signed_url"].string.flatMap({ URL(string: $0) }), u.scheme == "wss", u.host?.hasSuffix("elevenlabs.io") == true else { return .no("ElevenLabs gave no address.") }
            return .ok(u)
        }
    }

    static func voices() async -> Got<[Voice]> {
        switch await get("/v2/voices?page_size=100") {
        case .no(let why): return .no(why)
        case .ok(let j):
            return .ok(j["voices"].array.compactMap { v in
                guard let id = v["voice_id"].string, let name = v["name"].string else { return nil }
                let l = v["labels"]
                let about = [l["gender"].string, l["age"].string, l["accent"].string, l["descriptive"].string].compactMap { $0 }.filter { !$0.isEmpty }
                return Voice(id: id, name: name, about: about.joined(separator: ", ").replacingOccurrences(of: "_", with: " "), sample: v["preview_url"].string.flatMap { URL(string: $0) })
            })
        }
    }
}

final class ChiefSound: @unchecked Sendable {
    private final class Once: @unchecked Sendable { var given = false }
    private let engine = AVAudioEngine(), player = AVAudioPlayerNode()
    private let queue = DispatchQueue(label: "chief.sound")
    private var bits = Data()
    private var waiting = 0
    private var round = 0
    private var silent = false
    private var inRate = 16000.0, outRate = 16000.0
    private var watch: NSObjectProtocol?
    private let heard: @Sendable (Data) -> Void
    private let talks: @Sendable (Bool) -> Void

    init(heard: @escaping @Sendable (Data) -> Void, talks: @escaping @Sendable (Bool) -> Void) {
        self.heard = heard
        self.talks = talks
    }

    func start(inRate: Double, outRate: Double) throws {
        self.inRate = inRate
        self.outRate = outRate
        try engine.inputNode.setVoiceProcessingEnabled(true)
        engine.attach(player)
        engine.connect(player, to: engine.mainMixerNode, format: AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: outRate, channels: 1, interleaved: false))
        try run()
        watch = NotificationCenter.default.addObserver(forName: .AVAudioEngineConfigurationChange, object: engine, queue: nil) { [weak self] _ in
            self?.queue.async { [weak self] in try? self?.run() }
        }
    }

    private func run() throws {
        let mic = engine.inputNode
        mic.removeTap(onBus: 0)
        let from = mic.outputFormat(forBus: 0)
        guard from.sampleRate > 0, from.channelCount > 0,
              let to = AVAudioFormat(commonFormat: .pcmFormatInt16, sampleRate: inRate, channels: 1, interleaved: true),
              let conv = AVAudioConverter(from: from, to: to) else { throw NSError(domain: "chief", code: 1) }
        if from.channelCount > 1 { conv.channelMap = [0] }
        mic.installTap(onBus: 0, bufferSize: 2048, format: from) { [weak self] buf, _ in
            guard let self, let out = AVAudioPCMBuffer(pcmFormat: to, frameCapacity: AVAudioFrameCount(Double(buf.frameLength) * self.inRate / from.sampleRate) + 64) else { return }
            let once = Once()
            conv.convert(to: out, error: nil) { _, state in
                if once.given { state.pointee = .noDataNow; return nil }
                once.given = true
                state.pointee = .haveData
                return buf
            }
            guard out.frameLength > 0, let p = out.int16ChannelData else { return }
            let d = Data(bytes: p[0], count: Int(out.frameLength) * 2)
            self.queue.async { self.take(d) }
        }
        engine.prepare()
        try engine.start()
        player.play()
    }

    private func take(_ d: Data) {
        bits.append(silent ? Data(count: d.count) : d)
        let piece = Int(inRate / 10) * 2
        while bits.count >= piece {
            heard(Data(bits.prefix(piece)))
            bits = Data(bits.dropFirst(piece))
        }
    }

    func mute(_ on: Bool) { queue.async { self.silent = on } }

    func play(_ d: Data) {
        queue.async { [self] in
            let n = d.count / 2
            guard n > 0, engine.isRunning, let f = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: outRate, channels: 1, interleaved: false),
                  let b = AVAudioPCMBuffer(pcmFormat: f, frameCapacity: AVAudioFrameCount(n)), let to = b.floatChannelData else { return }
            b.frameLength = AVAudioFrameCount(n)
            d.withUnsafeBytes { raw in
                for i in 0..<n { to[0][i] = Float(Int16(littleEndian: raw.loadUnaligned(fromByteOffset: i * 2, as: Int16.self))) / 32768 }
            }
            waiting += 1
            if waiting == 1 { talks(true) }
            let now = round
            player.scheduleBuffer(b, completionCallbackType: .dataPlayedBack) { [weak self] _ in
                self?.queue.async { [weak self] in
                    guard let self, self.round == now else { return }
                    self.waiting -= 1
                    if self.waiting == 0 { self.talks(false) }
                }
            }
        }
    }

    func hush() {
        queue.async { [self] in
            round += 1
            waiting = 0
            player.stop()
            player.play()
            talks(false)
        }
    }

    func stop() {
        if let watch { NotificationCenter.default.removeObserver(watch) }
        watch = nil
        queue.sync {
            round += 1
            engine.inputNode.removeTap(onBus: 0)
            player.stop()
            engine.stop()
        }
    }
}

@MainActor
final class ChiefVoice: ObservableObject {
    static let shared = ChiefVoice()

    enum Stage: Equatable { case ringing, on, closing, failed(String) }

    @Published private(set) var open = false
    @Published private(set) var stage: Stage = .ringing
    @Published private(set) var hers = ""
    @Published private(set) var doing = ""
    @Published private(set) var talks = false
    @Published private(set) var since: Date?
    @Published var muted = false { didSet { sound?.mute(muted) } }
    @Published var loud = true { didSet { if open { route() } } }

    private var sound: ChiefSound?
    private var socket: URLSessionWebSocketTask?
    private var job: Task<Void, Never>?
    private var words: [(him: Bool, text: String)] = []
    private var done = ChiefDone()
    private var cut = 0
    private var run = 0
    private var trouble = ""
    private var left: [(words: [(him: Bool, text: String)], done: ChiefDone, mins: Double, at: Date)] = []
    private var watch: [NSObjectProtocol] = []

    private init() {
        let c = NotificationCenter.default
        watch.append(c.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] n in
            let began = (n.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt) == AVAudioSession.InterruptionType.began.rawValue
            guard began else { return }
            Task { @MainActor in if self?.open == true { self?.end() } }
        })
        watch.append(c.addObserver(forName: UIApplication.protectedDataDidBecomeAvailableNotification, object: nil, queue: .main) { [weak self] _ in
            Task { @MainActor in await self?.keep() }
        })
    }

    func start() {
        guard !open || isFailed else { return }
        ChiefStore.shared.load()
        job?.cancel()
        run += 1
        open = true
        stage = .ringing
        hers = ""
        doing = ""
        talks = false
        since = nil
        muted = false
        words = []
        done = ChiefDone()
        cut = 0
        trouble = ""
        guard !TabState.shared.inCall else { return fail("You are on a call with Moo. End that one first.") }
        guard ChiefVoiceKey.ready else { return fail("Calls need your own ElevenLabs key. Add it in Setup; her voice is made there.") }
        guard ChiefMinutes.left > 0.5 else { return fail("This month's \(ChiefMinutes.most) minutes are used. You can raise that in the profile.") }
        ChiefNight.talked()
        let me = run
        job = Task { await call(me, plain: false) }
    }

    private var isFailed: Bool { if case .failed = stage { return true } else { return false } }

    private func fail(_ why: String) {
        close()
        stage = .failed(why)
    }

    private func call(_ me: Int, plain: Bool) async {
        guard await AVAudioApplication.requestRecordPermission() else { return fail("Kosmos may not use the microphone. Switch it on in the iPhone's Settings.") }
        async let fresh: Void = ChiefStore.shared.refresh()
        let got = await ChiefLabs.address()
        _ = await fresh
        guard me == run, open, !Task.isCancelled else { return }
        switch got {
        case .no(let why): return fail(why)
        case .ok(let u):
            do {
                let s = AVAudioSession.sharedInstance()
                try s.setCategory(.playAndRecord, mode: .voiceChat, options: options)
                try s.setActive(true)
            } catch { return fail("The sound couldn't start. Is another call going on?") }
            UIApplication.shared.isIdleTimerDisabled = true
            let t = URLSession.shared.webSocketTask(with: u)
            t.maximumMessageSize = 8 << 20
            socket = t
            t.resume()
            hello(plain: plain)
            let late = Task {
                try? await Task.sleep(for: .seconds(20))
                if me == run, stage == .ringing, !Task.isCancelled { fail("She didn't answer. Try again in a moment.") }
            }
            defer { late.cancel() }
            await listen(t, me, plain: plain)
        }
    }

    private var options: AVAudioSession.CategoryOptions { loud ? [.allowBluetooth, .defaultToSpeaker] : [.allowBluetooth] }

    private func route() {
        try? AVAudioSession.sharedInstance().setCategory(.playAndRecord, mode: .voiceChat, options: options)
        UIDevice.current.isProximityMonitoringEnabled = !loud
    }

    private func send(_ o: [String: Any]) {
        guard let socket, let d = try? JSONSerialization.data(withJSONObject: o), let s = String(data: d, encoding: .utf8) else { return }
        socket.send(.string(s)) { _ in }
    }

    private func hello(plain: Bool) {
        var o: [String: Any] = ["type": "conversation_initiation_client_data"]
        if !plain {
            let first = ChiefNight.met(Board.dayF.string(from: Date())) || !ChiefStore.shared.lines.isEmpty ? "Hey. What's up?" : "Hey, it's \(ChiefStore.shared.name). Good to hear you."
            var with: [String: Any] = ["agent": ["prompt": ["prompt": brief()], "first_message": first] as [String: Any]]
            if !ChiefVoiceKey.voice.isEmpty { with["tts"] = ["voice_id": ChiefVoiceKey.voice] }
            o["conversation_config_override"] = with
        }
        send(o)
    }

    private func brief() -> String {
        let own = ChiefMind.standing(true).components(separatedBy: "\n").filter { !$0.contains("Moo") }.joined(separator: "\n")
        return own + "\n\n" + ChiefMind.now() + "\n\nIf a tool says that something can't be reached, tell him so plainly and go on with what you know."
    }

    private func listen(_ t: URLSessionWebSocketTask, _ me: Int, plain: Bool) async {
        while me == run, open {
            let m: URLSessionWebSocketTask.Message
            do { m = try await t.receive() } catch {
                guard me == run, open else { return }
                if stage == .ringing, !plain, t.closeCode != .invalid || !trouble.isEmpty {
                    close()
                    return await call(me, plain: true)
                }
                if stage == .ringing { return fail("The call didn't come through. " + (t.closeReason.flatMap { String(data: $0, encoding: .utf8) }.map { String($0.prefix(140)) } ?? (trouble.isEmpty ? "Is there internet?" : trouble))) }
                return await over(me)
            }
            let d: Data
            switch m {
            case .string(let s): d = Data(s.utf8)
            case .data(let x): d = x
            @unknown default: continue
            }
            guard let o = try? JSONSerialization.jsonObject(with: d) else { continue }
            take(J(o), me)
        }
    }

    private func rate(_ f: String?) -> Double? {
        guard let f, f.hasPrefix("pcm_") else { return nil }
        return Double(f.dropFirst(4))
    }

    private func take(_ j: J, _ me: Int) {
        switch j["type"].string ?? "" {
        case "conversation_initiation_metadata":
            let e = j["conversation_initiation_metadata_event"]
            ChiefAgent.began(e["conversation_id"].string ?? "")
            guard let down = rate(e["agent_output_audio_format"].string ?? "pcm_16000"), let up = rate(e["user_input_audio_format"].string ?? "pcm_16000") else {
                return fail("The agent speaks a sound format this app doesn't know. Set it to PCM 16000.")
            }
            let s = ChiefSound(heard: { [weak self] d in
                let b = d.base64EncodedString()
                Task { @MainActor in if self?.run == me { self?.send(["user_audio_chunk": b]) } }
            }, talks: { [weak self] on in Task { @MainActor in if self?.run == me { self?.talks = on } } })
            do { try s.start(inRate: up, outRate: down) } catch { return fail("The microphone couldn't start.") }
            sound = s
            s.mute(muted)
            route()
            since = Date()
            stage = .on
            V2.haptic()
        case "audio":
            let e = j["audio_event"]
            guard (e["event_id"].int ?? 0) >= cut, let b = e["audio_base_64"].string, let d = Data(base64Encoded: b) else { return }
            doing = ""
            sound?.play(d)
        case "interruption":
            cut = j["interruption_event"]["event_id"].int ?? cut
            sound?.hush()
        case "agent_response":
            let t = (j["agent_response_event"]["agent_response"].string ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            guard !t.isEmpty else { return }
            hers = t
            words.append((false, t))
        case "agent_response_correction":
            let t = j["agent_response_correction_event"]["corrected_agent_response"].string ?? ""
            if let i = words.lastIndex(where: { !$0.him }), !t.isEmpty { words[i].text = t; hers = t }
        case "user_transcript":
            let t = (j["user_transcription_event"]["user_transcript"].string ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            if !t.isEmpty { words.append((true, t)) }
        case "ping":
            if let id = j["ping_event"]["event_id"].int { send(["type": "pong", "event_id": id]) }
        case "client_tool_call":
            let c = j["client_tool_call"], name = c["tool_name"].string ?? "", id = c["tool_call_id"].string ?? ""
            let with = (c["parameters"].v as? [String: Any]) ?? [:]
            doing = ChiefTool.said(name)
            Task {
                let o = await ChiefHands.run(name, with, from: "call", done)
                guard me == run, open else { return }
                doing = ""
                send(["type": "client_tool_result", "tool_call_id": id, "result": o.text, "is_error": o.bad])
            }
        case "client_error":
            let e = j["client_error"]
            let why = e["message"].string ?? j["message"].string ?? ""
            if stage == .ringing { trouble = String(why.prefix(140)) }
        default: break
        }
    }

    private func over(_ me: Int) async {
        stage = .closing
        for _ in 0..<40 where talks && me == run { try? await Task.sleep(for: .milliseconds(200)) }
        if me == run { end() }
    }

    func end() {
        let had = since, all = words, d = done
        close()
        open = false
        run += 1
        if let had {
            let mins = Date().timeIntervalSince(had) / 60
            ChiefMinutes.add(mins)
            ChiefNight.talked()
            left.append((all, d, mins, had))
            Task { await keep() }
            Task { try? await Task.sleep(for: .seconds(6)); await ChiefAgent.sweep() }
        }
    }

    private func close() {
        socket?.cancel(with: .normalClosure, reason: nil)
        socket = nil
        sound?.stop()
        sound = nil
        UIApplication.shared.isIdleTimerDisabled = false
        UIDevice.current.isProximityMonitoringEnabled = false
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
        doing = ""
        talks = false
    }

    func keep() async {
        while let c = left.first {
            guard UIApplication.shared.isProtectedDataAvailable else { return }
            left.removeFirst()
            let long = c.mins < 1 ? "Less than a minute." : "\(Int(c.mins.rounded())) min."
            var text = long
            let said = c.words.map { ($0.him ? "Him: " : "You: ") + $0.text }.joined(separator: "\n")
            if c.words.contains(where: { $0.him }), ClaudeKey.saved {
                let sys = """
                You are \(ChiefStore.shared.name), Chief of Staff. You just had this call. First write what remains of it in one or two short sentences, in plain \
                English, to him ("You want…"). Then, each on its own line, what has to be kept and is not in ALREADY KEPT, as KIND | one full sentence with names \
                and dates, where KIND is decision, promise, person or task. Nothing to keep: no such lines. Never make anything up.
                """
                let user = "ALREADY KEPT\n" + (c.done.noted.isEmpty ? "nothing" : c.done.noted.joined(separator: "\n")) + "\n\nTHE CALL\n" + String(said.suffix(40_000))
                if case .got(let j) = await Claude.send(["max_tokens": 2000, "system": sys, "messages": [["role": "user", "content": user]]]) {
                    var plain: [String] = []
                    for l in Claude.text(j).components(separatedBy: "\n") {
                        let p = l.split(separator: "|", maxSplits: 1).map { $0.trimmingCharacters(in: CharacterSet(charactersIn: " -*")) }
                        if p.count == 2, ["decision", "promise", "person", "task"].contains(p[0].lowercased()) {
                            ChiefStore.shared.note(p[0].lowercased(), p[1], from: "call")
                            c.done.noted.append(p[1])
                        } else if !l.trimmingCharacters(in: .whitespaces).isEmpty { plain.append(l) }
                    }
                    if !plain.isEmpty { text = long + " " + plain.joined(separator: " ") }
                }
            }
            ChiefStore.shared.add(ChiefLine(who: .call, text: text, at: c.at.timeIntervalSince1970, drafts: c.done.drafts.isEmpty ? nil : c.done.drafts,
                                            noted: c.done.noted.isEmpty ? nil : c.done.noted, looked: c.done.looked.isEmpty ? nil : c.done.looked))
        }
    }

    #if targetEnvironment(simulator)
    func pretend(_ s: Stage, hers: String = "", doing: String = "", talks: Bool = false) {
        open = true
        stage = s
        self.hers = hers
        self.doing = doing
        self.talks = talks
        since = s == .on ? Date().addingTimeInterval(-134) : nil
    }
    #endif
}
