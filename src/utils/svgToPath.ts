export function svgPathToPath2D(d: string, transform?: DOMMatrix): Path2D {
  const path = new Path2D(d)
  if (transform) {
    const transformed = new Path2D()
    transformed.addPath(path, transform)
    return transformed
  }
  return path
}

export function buildStencilMatrix(
  x: number, y: number, scale: number, rotation: number,
  originX: number, originY: number
): DOMMatrix {
  return new DOMMatrix()
    .translate(x, y)
    .rotate(rotation * (180 / Math.PI))
    .scale(scale)
    .translate(-originX, -originY)
}
