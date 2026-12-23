// The subject of each photo, found by macOS itself: `cut` puts it alone on transparency, trimmed, `mask` paints it white
// on black at the photo's size.
//
// swiftc -O cut.swift -o <somewhere>/cut && <somewhere>/cut <cut|mask> <outDir> <image>...
import CoreImage
import Foundation
import Vision

let mode = CommandLine.arguments[1], out = URL(fileURLWithPath: CommandLine.arguments[2]), context = CIContext()

for path in CommandLine.arguments.dropFirst(3) {
  let file = URL(fileURLWithPath: path), name = file.deletingPathExtension().lastPathComponent
  let target = out.appendingPathComponent(name + ".png")
  guard let photo = CIImage(contentsOf: file, options: [.applyOrientationProperty: true]) else { print("unreadable", name); continue }
  let handler = VNImageRequestHandler(ciImage: photo), request = VNGenerateForegroundInstanceMaskRequest()
  do {
    try handler.perform([request])
    guard let found = request.results?.first else { print("nothing found", name); continue }
    if mode == "mask" {
      let mask = CIImage(cvPixelBuffer: try found.generateScaledMaskForImage(forInstances: found.allInstances, from: handler))
      try context.writePNGRepresentation(of: mask, to: target, format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
    } else {
      let subject = CIImage(cvPixelBuffer: try found.generateMaskedImage(ofInstances: found.allInstances, from: handler, croppedToInstancesExtent: true))
      try context.writePNGRepresentation(of: subject, to: target, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    }
    print(name)
  } catch { print("failed", name, error.localizedDescription) }
}
