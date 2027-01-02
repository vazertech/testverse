import Foundation

func checkDeep() {
    let share = MktDeepSubject.of(MktItem(market: .us, kind: .share, symbol: "AAPL", name: "Apple", exchange: "Nasdaq", key: "AAPL", sector: "Technology"), cik: 320193)
    let issue = MktDeepSubject(id: "india:x", kind: .issue, name: "X Foods", symbol: "XF", market: .india, place: "NSE", links: [MktLink(name: "Prospectus", link: "https://example.com/rhp.pdf")])

    let ask = MktDeep.user(issue, question: nil, paper: "PAGE TEXT", today: "30 December 2026")
    ok("ask: the link stands in the reader's turn", ask.contains("https://example.com/rhp.pdf") && ask.contains("PAGE TEXT"))
    ok("ask: every field once", MktDeep.fields(.india).allSatisfy { f in ask.components(separatedBy: "\n- \(f.id): ").count == 2 })
    ok("ask: a share has no fields", !MktDeep.user(share, question: "Is it dear?", paper: nil, today: "x").contains("figures:"))
    ok("ask: the question is in", MktDeep.user(share, question: "Is it dear?", paper: nil, today: "x").contains("The reader asks: Is it dear?"))
    let paused: [[String: Any]] = [["type": "text", "text": "a"]]
    let b = MktDeep.body(issue, model: "m", user: ask, past: [paused], box: "c1")
    ok("body: is JSON", JSONSerialization.isValidJSONObject(b))
    ok("body: resumes with the paused answer, no new turn", (b["messages"] as? [[String: Any]])?.map { $0["role"] as? String } == ["user", "assistant"] && b["container"] as? String == "c1")
    ok("body: no temperature, no forced tool", b["temperature"] == nil && b["tool_choice"] == nil)
    func closed(_ v: Any) -> Bool {
        guard let d = v as? [String: Any] else { return true }
        if d["type"] as? String == "object" {
            guard let p = d["properties"] as? [String: Any], d["additionalProperties"] as? Bool == false, Set((d["required"] as? [String]) ?? []) == Set(p.keys) else { return false }
            return p.values.allSatisfy(closed)
        }
        return d["items"].map(closed) ?? true
    }
    ok("schema: closed, issue", closed(MktDeep.schema(issue)))
    ok("schema: closed, share", closed(MktDeep.schema(share)) && (MktDeep.schema(share)["properties"] as? [String: Any])?["figures"] == nil)

    let answer = #"{"sources":[{"name":"RHP","link":"https://example.com/rhp.pdf"},{"name":"Bad","link":"javascript:alert(1)"}],"summary":"Short.","business":"Food.","numbers":[{"name":"Sales","value":"₹450 crore","means":"Up.","source":1}],"news":[],"good":[{"title":"Small","why":"a","weight":1,"source":1},{"title":"Large","why":"b","weight":3,"source":2}],"bad":[{"title":"Dear","why":"c","weight":2,"source":9}],"change":["x"],"check":[],"unknown":["y"],"figures":[{"id":"sales","value":4500000000,"words":null,"source":1},{"id":"profit","value":45,"words":null,"source":1},{"id":"use","value":null,"words":"A plant","source":1},{"id":"pe","value":31.5,"words":null,"source":1},{"id":"fresh","value":140,"words":null,"source":1},{"id":"nonsense","value":1,"words":null,"source":0}],"judged":[{"part":"business","points":8,"why":"m","source":1},{"part":"price","points":14,"why":"p","source":1},{"part":"safety","points":null,"why":"s","source":0},{"part":"business","points":1,"why":"twice","source":1}],"held":"flags"}"#
    func json(_ v: Any) -> String { String(decoding: try! JSONSerialization.data(withJSONObject: v), as: UTF8.self) }
    let half = answer.index(answer.startIndex, offsetBy: 200)
    let events: [[String: Any]] = [
        ["type": "message_start", "message": ["content": [], "usage": ["input_tokens": 1000, "output_tokens": 1]] as [String: Any]],
        ["type": "ping"],
        ["type": "content_block_start", "index": 0, "content_block": ["type": "thinking", "thinking": "", "signature": ""]],
        ["type": "content_block_delta", "index": 0, "delta": ["type": "signature_delta", "signature": "sig"]],
        ["type": "content_block_stop", "index": 0],
        ["type": "content_block_start", "index": 1, "content_block": ["type": "server_tool_use", "id": "s1", "name": "web_search", "input": [String: Any]()] as [String: Any]],
        ["type": "content_block_delta", "index": 1, "delta": ["type": "input_json_delta", "partial_json": "{\"que"]],
        ["type": "content_block_delta", "index": 1, "delta": ["type": "input_json_delta", "partial_json": "ry\":\"x foods ipo\"}"]],
        ["type": "content_block_stop", "index": 1],
        ["type": "content_block_start", "index": 2, "content_block": ["type": "web_search_tool_result", "tool_use_id": "s1", "content": [["type": "web_search_result", "url": "https://a.b"]]] as [String: Any]],
        ["type": "content_block_stop", "index": 2],
        ["type": "something_new", "index": 2],
        ["type": "content_block_start", "index": 3, "content_block": ["type": "text", "text": ""]],
        ["type": "content_block_delta", "index": 3, "delta": ["type": "text_delta", "text": String(answer[..<half])]],
        ["type": "content_block_delta", "index": 3, "delta": ["type": "text_delta", "text": String(answer[half...])]],
        ["type": "content_block_stop", "index": 3],
        ["type": "message_delta", "delta": ["stop_reason": "end_turn", "container": ["id": "c9"]] as [String: Any], "usage": ["input_tokens": 100_000, "output_tokens": 5000, "server_tool_use": ["web_search_requests": 3]] as [String: Any]],
        ["type": "message_stop"],
    ]
    var s = MktDeepStream(), steps: [MktDeepStream.Step] = []
    for e in events { _ = s.take("event: \(e["type"]!)"); if let x = s.take("data: " + json(e)) { steps.append(x) } }
    ok("stream: what it does", steps == [.think, .search("x foods ipo"), .write], steps)
    ok("stream: ended", s.ended && s.stop == "end_turn" && s.box == "c9" && s.fault == nil)
    ok("stream: every block kept", s.content.map { $0["type"] as? String } == ["thinking", "server_tool_use", "web_search_tool_result", "text"])
    ok("stream: signature and input", s.content[0]["signature"] as? String == "sig" && (s.content[1]["input"] as? [String: Any])?["query"] as? String == "x foods ipo")
    var e = MktDeepStream(); _ = e.take(#"data: {"type":"error","error":{"type":"overloaded_error","message":"Overloaded"}}"#)
    ok("stream: an error in the middle", e.fault == "Overloaded")

    let now = Date(timeIntervalSince1970: 1_798_600_000)
    guard let r = MktDeep.read(s.content, question: nil, usage: [s.usage], now: now) else { ok("read: an answer", false); return }
    near("read: cost", r.cost, 0.2 + 0.05 + 0.03, 1e-9)
    ok("read: searches", r.searches == 3)
    ok("read: heavy reasons first", r.good.map(\.title) == ["Large", "Small"])
    ok("read: only safe links", r.sources.map(\.link) == ["https://example.com/rhp.pdf", ""] && r.link(9) == nil && r.link(1)?.name == "RHP")
    ok("read: kept and read again", (try? JSONDecoder().decode(MktDeepRead.self, from: JSONEncoder().encode(r))) == r)
    ok("judged: one for each part, inside 0 to 10", r.judged?.map(\.id) == ["business", "price", "safety"] && r.judged?.map(\.points) == [8, 10, nil], r.judged as Any)
    ok("judged: held down", r.held == "flags" && r.score(.years) == 4, r.score(.years) as Any)
    var free = r; free.held = nil
    near("judged: weighed as the app does", free.score(.years) ?? 0, (8 * 30 + 10 * 30) / 60, 1e-9)
    free.judged = [.init(id: "business", points: 8, why: "", source: 0)]
    ok("judged: one part alone is no rating", free.score(.years) == nil)
    var before = (try? JSONSerialization.jsonObject(with: JSONEncoder().encode(r))) as? [String: Any] ?? [:]
    before["judged"] = nil; before["held"] = nil
    let older = (try? JSONSerialization.data(withJSONObject: before)).flatMap { try? JSONDecoder().decode(MktDeepRead.self, from: $0) }
    ok("judged: a read from before still opens", older?.summary == "Short." && older?.judged == nil && older?.score(.share) == nil)
    for k in MktRated.allCases {
        let t = MktGuide.of(k).steps(.us)
        ok("steps in words: \(k.rawValue)", MktGuide.of(k).parts.allSatisfy { t.contains("- \($0.id) (") } && t.contains(" = ") && !t.contains("nan"), t)
    }
    let small = MktGuide.of(.years).steps(.us)
    ok("steps in words: sales in dollars", small.contains("Size of its sales in $ million: 10 = 1, 50 = 2.5, 100 = 4.5, 501 = 7, 1000 = 8"), small)
    ok("asked: the parts and the lids", MktDeep.user(issue, question: nil, paper: nil, today: "x").contains("- business (30% of the whole)") && MktDeep.user(share, question: nil, paper: nil, today: "x").contains("held: geared"))
    ok("read: broken text is no answer", MktDeep.read([["type": "text", "text": "{\"summary\":"]], question: nil, usage: [], now: now) == nil)

    var mine = MktSheet(); mine.values["pe"] = 20
    let f = MktDeep.fill(mine, r, .india, now: now)
    ok("fill: sales and words in", f.sheet.values["sales"] == 4.5e9 && f.sheet.notes["use"] == "A plant" && f.added == 2, f.added)
    ok("fill: his own stays", f.sheet.values["pe"] == 20 && f.sheet.from?["pe"] == nil)
    ok("fill: a wrong unit, 140% and an unknown field stay out", f.sheet.values["profit"] == nil && f.sheet.values["fresh"] == nil && f.sheet.values["nonsense"] == nil)
    ok("fill: says where from", f.sheet.from?["sales"] == "RHP")
    let old = try? JSONDecoder().decode(MktSheet.self, from: Data(#"{"values":{"pe":3},"notes":{}}"#.utf8))
    ok("sheet: one saved before still opens", old?.values["pe"] == 3 && old?.from == nil)

    var pages = (0..<200).map { "Page \($0)\nplain words about nothing" }
    pages[0] = "RED HERRING PROSPECTUS\nX Foods Limited"
    pages[2] = "TABLE OF CONTENTS\nRISK FACTORS ... 30\nCAPITAL STRUCTURE ... 60\nOBJECTS OF THE OFFER ... 80\nBASIS FOR OFFER PRICE ... 95\nOUR BUSINESS ... 120\nRISK FACTORS\nCAPITAL STRUCTURE"
    pages[29] = "29\nSECTION II: RISK FACTORS\nAn investment in shares is risky"
    pages[50] = "see the chapter Basis for Offer Price on page 95"
    pages[94] = "BASIS FOR OFFER PRICE\nP/E 31.5"
    let got = MktProspectus.pick(pages)
    ok("paper: chapters by their title page", MktProspectus.start(["RISK FACTORS"], pages) == 29 && MktProspectus.start(["BASIS FOR OFFER PRICE"], pages) == 94)
    ok("paper: page numbers, in order", got.hasPrefix("[page 1 of the file]\nRED HERRING") && got.contains("[page 95 of the file]\nBASIS FOR OFFER PRICE\nP/E 31.5") && got.range(of: "[page 30 ")!.lowerBound < got.range(of: "[page 95 ")!.lowerBound)
    ok("paper: no contents, no mention", !got.contains("TABLE OF CONTENTS") && !got.contains("see the chapter"))
    ok("paper: stays under its limit", MktProspectus.pick(pages.map { $0 + String(repeating: " word", count: 2000) }, most: 30_000).count < 31_000)
    ok("paper: nothing from nothing", MktProspectus.pick([]).isEmpty)
}
