import UIKit
import UniformTypeIdentifiers

final class ShareController: UIViewController {
    private var began = false
    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        guard !began else { return }
        began = true
        Task {
            var ok = false
            do {
                let items = extensionContext?.inputItems as? [NSExtensionItem] ?? []
                let providers = items.flatMap { $0.attachments ?? [] }
                for type in [UTType.url,.pdf,.image,.plainText] {
                    guard let p = providers.first(where: { $0.hasItemConformingToTypeIdentifier(type.identifier) }) else { continue }
                    let data: Data? = await withCheckedContinuation { c in
                        p.loadDataRepresentation(forTypeIdentifier:type.identifier) { data,_ in c.resume(returning:data) }
                    }
                    guard let bytes = data else { continue }
                    var mime = type.preferredMIMEType ?? "text/plain", raw = bytes
                    if type == .image {
                        guard let converted = UIImage(data:bytes)?.jpegData(compressionQuality:0.9) else { continue }
                        mime = "image/jpeg"; raw = converted
                    } else if type == .url {
                        guard let link = URL(dataRepresentation:bytes,relativeTo:nil), ["https","http"].contains(link.scheme?.lowercased() ?? "") else { continue }
                        raw = Data(link.absoluteString.utf8); mime = "text/plain"
                    }
                    try SharedItem(id:UUID().uuidString,type:mime,data:raw).file()
                    ok = true
                    break
                }
            } catch {}
            let title = ok ? "Open Kosmos to review" : "Couldn’t save this item"
            let alert = UIAlertController(title:title,message:ok ? "Choose Chats, Money, Food or Person there." : "Check the app group and choose a link, photo or PDF under 20 MB.",preferredStyle:.alert)
            alert.addAction(UIAlertAction(title:"Done",style:.default) { _ in self.extensionContext?.completeRequest(returningItems:nil) })
            present(alert,animated:true)
        }
    }
}
