import { forwardRef } from 'react'

interface PreviewCanvasProps {
  width: number
  height: number
}

export const PreviewCanvas = forwardRef<HTMLCanvasElement, PreviewCanvasProps>(
  ({ width, height }, ref) => {
    return (
      <canvas
        ref={ref}
        width={width}
        height={height}
        style={{ position: 'absolute', top: 0, left: 0, zIndex: 60, pointerEvents: 'none' }}
      />
    )
  }
)
PreviewCanvas.displayName = 'PreviewCanvas'
