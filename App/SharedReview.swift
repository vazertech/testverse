import SwiftUI
import Vision
import PDFKit

struct SharedReview: View {
    let item: SharedItem
    @Environment(\.dismiss) private var dismiss
    @State private var text = ""
    @State private var status = ""
    @State private var busy = false
    @State private var applied = false
    @State private var amount = ""
    @State private var merchant = ""
    @State private var name = ""
    @State private var relation = ""
    @State private var mode = 0
    private var image: UIImage? { item.type.hasPrefix("image/") ? UIImage(data:item.data) : nil }
    var body: some View {
        NavigationStack {
            Form {
                Picker("Save to",selection:$mode) {
                    Text("Chats").tag(0); Text("Money").tag(1); Text("Food").tag(2); if image != nil { Text("Person").tag(3) }
                }.pickerStyle(.segmented).disabled(applied || busy)
                if let image { Image(uiImage:image).resizable().scaledToFit().frame(maxHeight:220) }
                if item.type == "application/pdf" { Label("PDF",systemImage:"doc") }
                if mode == 3 {
                    TextField("Name",text:$name)
                    TextField("How you know them",text:$relation)
                    Text("Saved on your PC. A matching name updates that card.").font(.footnote)
                }
                if mode == 1 {
                    TextField("Paid to",text:$merchant)
                    TextField("Total in rupees",text:$amount).keyboardType(.decimalPad)
                }
                if mode == 2, image != nil, LocalReader.ready {
                    #if compiler(>=6.4)
                    if #available(iOS 27, *) {
                        Button("Suggest foods") {
                            busy = true
                            Task { text = await LocalReader.plate(item.data); busy = false }
                        }.disabled(busy)
                    }
                    #endif
                }
                TextField(mode == 0 ? "Ask about this" : "Details",text:$text,axis:.vertical).lineLimit(2...7)
                if !status.isEmpty { Text(status).textSelection(.enabled) }
                if applied { Button("Done") { dismiss() } }
                else {
                    Button(["Send to Moo","Save expense","Log food","Save person"][mode]) {
                        busy = true
                        Task { await apply(); busy = false }
                    }.disabled(busy)
                    Button("Review later") { dismiss() }.disabled(busy)
                }
            }.navigationTitle("Shared with Kosmos").v2Bar().interactiveDismissDisabled(busy)
            .task { if item.type == "text/plain" { text = String(decoding:item.data,as:UTF8.self) } }
            .onChange(of:mode) { _,new in
                if item.type != "text/plain" { text = "" }
                status = ""
                if new == 1 && text.isEmpty {
                    if let cg = image?.cgImage {
                        let req = VNRecognizeTextRequest()
                        try? VNImageRequestHandler(cgImage:cg,options:[:]).perform([req])
                        text = (req.results ?? []).compactMap { $0.topCandidates(1).first?.string }.joined(separator:"\n")
                    } else if item.type == "application/pdf" { text = String((PDFDocument(data:item.data)?.string ?? "").prefix(2000)) }
                }
            }
        }
    }
    @MainActor private func apply() async {
        if mode == 0 {
            let link = MooLink.shared
            guard link.paired, link.on else { status = "Connect your PC and try again."; return }
            let prompt = text.isEmpty ? "Look at this." : text
            status = item.type == "text/plain" ? await link.askFromShortcut(prompt) : await link.sendSharedFile(item.data,type:item.type,caption:prompt)
            if status.hasPrefix("Upload failed") || status.hasPrefix("Check the PC") || status.hasPrefix("Couldn’t confirm") { return }
        } else if mode == 3 {
            guard await MooLink.shared.savePerson(name,relation:relation,words:text,data:item.data) else {
                status = "Check the name, relationship and PC connection."
                return
            }
            status = "Saved on your PC."
        } else if mode == 1 {
            guard let n = Double(amount), n.isFinite, n > 0, n < 1e10 else { status = "Confirm the receipt total."; return }
            let s = MoneyStore.shared
            s.reload()
            var e = MoneyEntry(amount:n,payee:merchant,note:String(text.prefix(300)))
            e.category = s.suggest(e)
            s.add(e)
            status = "Saved to Money."
        } else {
            status = LogPlate.log(text)
            guard status.hasPrefix("Saved") else { return }
        }
        applied = true
        do { try item.archive(processed:true) } catch { status += " Couldn’t archive. Don’t submit again." }
    }
}
