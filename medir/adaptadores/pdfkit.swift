// Adaptador de PDFKit (el motor de Apple: Vista Previa, Safari, Quick Look). Protocolo: ver comun.h.
// Se compila con `medir/arena.py compilar` (swiftc -O).
import Foundation
import PDFKit

func evento(_ o: [String: Any]) {
    let d = try! JSONSerialization.data(withJSONObject: o, options: [.sortedKeys])
    FileHandle.standardOutput.write(d)
    FileHandle.standardOutput.write("\n".data(using: .utf8)!)
}
func ahora() -> Double { Double(DispatchTime.now().uptimeNanoseconds) / 1e9 }

let args = CommandLine.arguments
guard args.count >= 5, let lado = Int(args[2]) else {
    FileHandle.standardError.write("uso: pdfkit FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]\n".data(using: .utf8)!)
    exit(2)
}
let fichero = args[1], prefijo = args[3]
let v = ProcessInfo.processInfo.operatingSystemVersion
evento(["paso": "motor", "nombre": "PDFKit", "version": "macOS \(v.majorVersion).\(v.minorVersion).\(v.patchVersion)"])

var t = ahora()
guard let doc = PDFDocument(url: URL(fileURLWithPath: fichero)) else {
    evento(["paso": "abrir", "error": "PDFDocument devuelve nil"])
    exit(1)
}
let n = doc.pageCount
evento(["paso": "abrir", "s": ahora() - t, "paginas": n])

var fallos = 0
for arg in args[4...] {
    let p = Int(arg) ?? 0
    if p < 1 || p > n { evento(["paso": "pagina", "n": p, "error": "la página no existe"]); fallos += 1; continue }
    t = ahora()
    guard let page = doc.page(at: p - 1) else {
        evento(["paso": "pagina", "n": p, "error": "page(at:) devuelve nil"]); fallos += 1; continue
    }
    var caja = page.bounds(for: .cropBox)  // la página visible: sin /CropBox, la MediaBox
    if page.rotation % 180 != 0 { caja = CGRect(x: 0, y: 0, width: caja.height, height: caja.width) }
    let w = Double(caja.width), h = Double(caja.height)
    let escala = Double(lado) / max(w, h)
    let wpx = max(1, Int((w * escala).rounded())), hpx = max(1, Int((h * escala).rounded()))
    guard let ctx = CGContext(data: nil, width: wpx, height: hpx, bitsPerComponent: 8, bytesPerRow: wpx * 4,
                              space: CGColorSpace(name: CGColorSpace.sRGB)!,
                              bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else {
        evento(["paso": "pagina", "n": p, "error": "no se pudo crear el bitmap"]); fallos += 1; continue
    }
    ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
    ctx.fill(CGRect(x: 0, y: 0, width: wpx, height: hpx))
    ctx.scaleBy(x: CGFloat(escala), y: CGFloat(escala))
    page.draw(with: .cropBox, to: ctx)  // aplica /Rotate
    evento(["paso": "pagina", "n": p, "s": ahora() - t, "pt": [w, h], "px": [wpx, hpx]])

    // CGContext guarda las filas de arriba abajo: se copian tal cual a PPM, quitando el alfa.
    let buf = ctx.data!.bindMemory(to: UInt8.self, capacity: wpx * hpx * 4)
    var rgb = [UInt8](repeating: 0, count: wpx * hpx * 3)
    for i in 0..<(wpx * hpx) { rgb[i * 3] = buf[i * 4]; rgb[i * 3 + 1] = buf[i * 4 + 1]; rgb[i * 3 + 2] = buf[i * 4 + 2] }
    var datos = "P6\n\(wpx) \(hpx)\n255\n".data(using: .ascii)!
    datos.append(contentsOf: rgb)
    try? datos.write(to: URL(fileURLWithPath: "\(prefijo)_p\(p).ppm"))
}
exit(fallos > 0 ? 1 : 0)
