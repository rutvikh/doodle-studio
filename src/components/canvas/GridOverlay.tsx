interface GridOverlayProps {
  width: number
  height: number
  cellSize?: number
  visible: boolean
}

export function GridOverlay({ width, height, cellSize = 50, visible }: GridOverlayProps) {
  if (!visible) return null

  const cols = Math.ceil(width / cellSize)
  const rows = Math.ceil(height / cellSize)

  return (
    <svg
      width={width}
      height={height}
      style={{ position: 'absolute', top: 0, left: 0, zIndex: 35, pointerEvents: 'none' }}
    >
      <defs>
        <pattern id="grid" width={cellSize} height={cellSize} patternUnits="userSpaceOnUse">
          <path d={`M ${cellSize} 0 L 0 0 0 ${cellSize}`} fill="none" stroke="rgba(100,100,200,0.15)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill="url(#grid)" />
    </svg>
  )
}
