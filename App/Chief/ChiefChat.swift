import SwiftUI

struct ChiefChat: View {
    static var call = false

    @ObservedObject private var store = ChiefStore.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var voice = ChiefVoice.shared
    @Environment(\.scenePhase) private var phase
    @State private var draft = ""
    @State private var profile = false
    @State private var asked: [String: String] = [:]
    @FocusState private var typing: Bool

    var body: some View {
        VStack(spacing: 0) {
            top
            VStack(spacing: 0) {
                talk
                composer
            }
            .background(page)
            .clipShape(TopBar.sheet)
        }
        .foregroundStyle(Skin.ink)
        .background {
            VStack(spacing: 0) {
                Rectangle().fill(Skin.top)
                Rectangle().fill(page)
            }
            .ignoresSafeArea()
        }
        .environment(\.topKind, .opened)
        .fullScreenCover(isPresented: $profile) { ChiefProfile() }
        .fullScreenCover(isPresented: Binding(get: { voice.open }, set: { if !$0 { voice.end() } })) { ChiefCall() }
        .task {
            store.load()
            store.read()
            ChiefNight.allow()
            if Self.call { Self.call = false; ring() }
            await store.refresh(now: true)
            await ChiefAgent.sweep()
        }
        .onChange(of: store.lines.count) { if phase == .active { store.read() } }
        .onChange(of: phase) { if phase == .active { store.read() } }
    }

    private var page: Color { Skin.v2 ? Skin.page : Paper.page }

    @ViewBuilder private var top: some View {
        if Skin.v2 {
            V2OpenedTop(store.name, sub: under, back: close) {
                V2TopButton("phone.fill", "Call \(store.name)") { ring() }
                Button { V2.haptic(); profile = true } label: { ChiefFace(size: 40, dark: true) }
                    .buttonStyle(PressStyle()).accessibilityLabel("Her profile")
            }
        } else {
            CardChatTop(store.name, line: under, leading: close) {
                TopButton(icon: "phone.fill", label: "Call \(store.name)") { ring() }
                Button { profile = true } label: { ChiefFace(size: 36) }.buttonStyle(PressStyle()).accessibilityLabel("Her profile")
            }
        }
    }

    private var under: String {
        if !store.busy.isEmpty { return store.busy }
        return store.name == ChiefStore.role ? "" : ChiefStore.role
    }

    private func close() { typing = false; link.tab = "moo" }

    private func ring() {
        typing = false
        voice.start()
    }

    private var talk: some View {
        ScrollView {
            LazyVStack(alignment: .leading, spacing: 4) {
                if store.lines.isEmpty { hello } else {
                    ForEach(Array(store.lines.enumerated()), id: \.element.id) { n, l in
                        if newDay(n) { dayLine(l.date) }
                        ChiefBubble(line: l, asked: $asked, last: n == store.lines.count - 1)
                    }
                }
                if !store.busy.isEmpty { ChiefThinking(what: store.busy).transition(.opacity) }
            }
            .padding(.vertical, 14)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .defaultScrollAnchor(store.lines.isEmpty ? .top : .bottom)
        .scrollDismissesKeyboard(.interactively)
        .animation(Live.still ? nil : .snappy(duration: 0.25), value: store.lines.count)
        .animation(Live.still ? nil : .snappy(duration: 0.25), value: store.busy)
    }

    private func newDay(_ n: Int) -> Bool { n == 0 || !Calendar.current.isDate(store.lines[n].date, inSameDayAs: store.lines[n - 1].date) }

    private func dayLine(_ d: Date) -> some View {
        let day = Board.dayF.string(from: d), today = Board.dayF.string(from: Date())
        return Text(day == today ? "Today" : day == BriefTime.add(today, -1) ? "Yesterday" : BriefTime.long(day))
            .font(.system(size: 13, weight: .medium)).foregroundStyle(Skin.mut)
            .frame(maxWidth: .infinity)
            .padding(.vertical, 10)
    }

    private var hello: some View {
        VStack(alignment: .leading, spacing: 0) {
            ChiefFace(size: 88).padding(.bottom, 16)
            Text(store.name).font(.system(size: 30, weight: .semibold)).kerning(-0.8)
            Text(helloLine).font(.system(size: 16)).foregroundStyle(Skin.mut).padding(.top, 6)
                .fixedSize(horizontal: false, vertical: true)
            if !ClaudeKey.saved {
                V2Button("Open Setup") { link.tab = "setup" }.padding(.top, 24)
            } else {
                asks.padding(.top, 24)
            }
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 20)
    }

    private var asks: some View {
        VStack(spacing: 2) {
            ForEach(["What needs me today?", "What is still open?", "Plan tomorrow with me"], id: \.self) { q in
                Button { V2.haptic(); store.say(q) } label: {
                    HStack {
                        Text(q).font(.system(size: 17, weight: .medium))
                        Spacer(minLength: 8)
                        Image(systemName: "arrow.up").font(.system(size: 14, weight: .semibold)).foregroundStyle(Skin.mut)
                    }
                    .padding(.horizontal, 16).frame(minHeight: 54)
                    .background(RoundedRectangle(cornerRadius: Skin.b(18), style: .continuous).fill(Skin.soft))
                }
                .buttonStyle(PressStyle())
            }
        }
    }

    private var helloLine: String {
        if !ClaudeKey.saved { return "Add your Claude key in Setup, then we can talk. It works with the PC off." }
        if store.me == nil { return store.old ? "We can talk. What I know about the company comes with the PC's next update." : "We can talk now. What I know about the company comes as soon as the PC answers once." }
        return "I know the company, your work and what we decided. Ask me, tell me, or call."
    }

    private var canSend: Bool { !draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty && store.busy.isEmpty }

    private var composer: some View {
        HStack(alignment: .bottom, spacing: 10) {
            TextField("Message", text: $draft, axis: .vertical)
                .font(.system(size: 17))
                .lineLimit(1...6)
                .focused($typing)
                .padding(.horizontal, 15)
                .padding(.vertical, 10)
                .background(RoundedRectangle(cornerRadius: Skin.b(21), style: .continuous).fill(Skin.soft))
            if store.busy.isEmpty {
                Button { send() } label: { face("arrow.up", canSend) }
                    .buttonStyle(PressStyle()).disabled(!canSend).accessibilityLabel("Send")
            } else {
                Button { V2.haptic(); store.stop() } label: { face("stop.fill", true) }
                    .buttonStyle(PressStyle()).accessibilityLabel("Stop")
            }
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 8)
        .background(page)
    }

    private func face(_ icon: String, _ on: Bool) -> some View {
        Image(systemName: icon).font(.system(size: 16, weight: .semibold))
            .foregroundStyle(on ? Color.white : Skin.mut)
            .frame(width: 41, height: 41)
            .background(Circle().fill(on ? Skin.red : Skin.soft))
            .contentShape(Circle())
    }

    private func send() {
        guard canSend else { return }
        let t = draft
        draft = ""
        V2.haptic()
        store.say(t)
    }
}

private struct ChiefBubble: View {
    let line: ChiefLine
    @Binding var asked: [String: String]
    let last: Bool
    @ObservedObject private var store = ChiefStore.shared

    var body: some View {
        switch line.who {
        case .him: him
        case .call: call
        case .her: her
        }
    }

    private var him: some View {
        HStack(spacing: 0) {
            Spacer(minLength: 56)
            Text(line.text).font(.system(size: 17)).foregroundStyle(Skin.page)
                .padding(.horizontal, 15).padding(.vertical, 10)
                .background(RoundedRectangle(cornerRadius: Skin.b(20), style: .continuous).fill(Skin.ink))
                .textSelection(.enabled)
                .contextMenu { copy(line.text) }
        }
        .padding(.horizontal, 14)
        .padding(.top, 6)
    }

    private var her: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(spacing: 0) {
                VStack(alignment: .leading, spacing: 8) {
                    ForEach(Array(line.text.components(separatedBy: "\n\n").enumerated()), id: \.offset) { _, p in Text(ChiefLine.rich(p)) }
                }
                .font(.system(size: 17))
                .foregroundStyle(Skin.ink)
                .tint(Skin.ink)
                .textSelection(.enabled)
                .padding(.horizontal, 15).padding(.vertical, 10)
                .background(RoundedRectangle(cornerRadius: Skin.b(20), style: .continuous).fill(Skin.soft))
                .contextMenu { copy(line.text) }
                Spacer(minLength: 40)
            }
            .padding(.horizontal, 14)
            ForEach(line.drafts ?? []) { d in draft(d) }
            if let p = line.picks { picks(p) }
            if !foot.isEmpty {
                Text(foot).font(.system(size: 13)).foregroundStyle(Skin.mut).padding(.horizontal, 29)
                    .fixedSize(horizontal: false, vertical: true)
            }
            if line.failed == true, last {
                Button { V2.haptic(); store.again() } label: {
                    Text("Try again").font(.system(size: 15, weight: .semibold)).foregroundStyle(Skin.red).padding(.horizontal, 29).frame(minHeight: 36)
                }
                .buttonStyle(PressStyle())
            }
        }
        .padding(.top, 6)
    }

    private var foot: String {
        var out: [String] = []
        if let n = line.noted, !n.isEmpty { out.append("Noted: " + n.joined(separator: " · ")) }
        if let l = line.looked, !l.isEmpty { out.append("From " + l.joined(separator: ", ")) }
        return out.joined(separator: "\n")
    }

    private var call: some View {
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: "phone.fill").font(.system(size: 15, weight: .semibold)).foregroundStyle(Skin.mut).frame(width: 20, height: 22)
            VStack(alignment: .leading, spacing: 3) {
                Text("Call, \(BriefTime.clock(line.date))").font(.system(size: 15, weight: .semibold))
                Text(line.text).font(.system(size: 15)).foregroundStyle(Skin.mut).fixedSize(horizontal: false, vertical: true)
                if !foot.isEmpty { Text(foot).font(.system(size: 13)).foregroundStyle(Skin.mut).padding(.top, 2).fixedSize(horizontal: false, vertical: true) }
            }
            Spacer(minLength: 0)
        }
        .padding(.horizontal, 29)
        .padding(.vertical, 12)
    }

    private func draft(_ d: ChiefDraft) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(d.kind == .prompt ? "For the session \(d.to)" : "To \(d.to)").font(.system(size: 15, weight: .semibold))
            Text(d.text).font(.system(size: 16)).textSelection(.enabled).padding(.top, 8).fixedSize(horizontal: false, vertical: true)
            Text(d.off ? "Dropped. It won't be sent." : "Only a draft. It goes out from the PC, after your yes there.").font(.system(size: 13)).foregroundStyle(Skin.mut).padding(.top, 10)
            if !d.off {
                HStack(spacing: 10) {
                    V2Button("Copy", icon: "doc.on.doc", .gray) { UIPasteboard.general.string = d.text }
                    V2Button("Drop it", .gray) {
                        store.change(line.id) { l in l.drafts = l.drafts?.map { x in var y = x; if x.id == d.id { y.off = true }; return y } }
                        store.note("note", "He dropped the \(d.kind == .prompt ? "prompt" : "message") for \(d.to). Don't send it: \(d.text.prefix(200))", from: "chat", about: d.to)
                    }
                }
                .padding(.top, 14)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .opacity(d.off ? 0.55 : 1)
        .padding(.horizontal, V2.side)
        .padding(.vertical, 18)
        .background(Skin.soft)
        .padding(.vertical, 6)
    }

    private func picks(_ all: [ChiefPick]) -> some View {
        let done = line.picked != nil
        return VStack(alignment: .leading, spacing: 0) {
            ForEach(WorkRule.kinds.filter { k in all.contains { $0.work == k } }, id: \.self) { k in
                Text(Self.kind(k)).font(.system(size: 15, weight: .semibold)).padding(.top, 18).padding(.bottom, 8)
                VStack(spacing: 2) {
                    ForEach(all.filter { $0.work == k }) { p in
                        let on = (line.picked ?? asked)[k] == p.id
                        Button {
                            V2.haptic()
                            asked[k] = on ? nil : p.id
                        } label: {
                            HStack(spacing: 12) {
                                Text(p.title).font(.system(size: 16, weight: on ? .semibold : .regular)).multilineTextAlignment(.leading)
                                Spacer(minLength: 8)
                                if p.mins > 0 { Text(WorkRule.about(p.mins)).font(.system(size: 14)).opacity(0.7) }
                                Image(systemName: on ? "checkmark.circle.fill" : "circle").font(.system(size: 19))
                            }
                            .foregroundStyle(on ? Skin.page : Skin.ink)
                            .padding(.horizontal, 16).padding(.vertical, 12).frame(minHeight: 52)
                            .background(on ? Skin.ink : Skin.page)
                        }
                        .buttonStyle(PressStyle())
                        .disabled(done)
                        .accessibilityAddTraits(on ? .isSelected : [])
                    }
                }
                .clipShape(RoundedRectangle(cornerRadius: Skin.b(16), style: .continuous))
            }
            if !done {
                let n = WorkRule.kinds.filter { asked[$0] != nil }.count
                V2Button(n == 0 ? "Pick one of each" : n == 1 ? "Take this one" : "Take these \(n)", .red) {
                    ChiefNight.take(line, asked)
                    asked = [:]
                }
                .disabled(n == 0)
                .opacity(n == 0 ? 0.5 : 1)
                .padding(.top, 18)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.horizontal, V2.side)
        .padding(.bottom, 20)
        .background(Skin.soft)
        .padding(.vertical, 6)
    }

    static func kind(_ k: String) -> String {
        switch k {
        case "assigned": return "Assigned work"
        case "team": return "Team"
        case "focus": return "Focus work"
        default: return "Mixed"
        }
    }

    private func copy(_ t: String) -> some View {
        Button { UIPasteboard.general.string = t } label: { Label("Copy", systemImage: "doc.on.doc") }
    }

}

extension ChiefLine {
    static func rich(_ t: String) -> AttributedString {
        (try? AttributedString(markdown: t, options: .init(interpretedSyntax: .inlineOnlyPreservingWhitespace))) ?? AttributedString(t)
    }
}

private struct ChiefThinking: View {
    let what: String
    @State private var low = false

    var body: some View {
        Text(what).font(.system(size: 15)).foregroundStyle(Skin.mut)
            .opacity(low ? 0.45 : 1)
            .padding(.horizontal, 29)
            .padding(.vertical, 12)
            .onAppear {
                guard !Live.still else { return }
                withAnimation(.easeInOut(duration: 0.9).repeatForever(autoreverses: true)) { low = true }
            }
    }
}
