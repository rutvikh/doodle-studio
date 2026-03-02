import { forwardRef } from 'react'
import type { Layer } from '@/types'

interface CanvasStackProps {
  layers: Layer[]
  width: number
  height: number
  displayCanvasRef: React.RefObject<HTMLCanvasElement | null>
  previewCanvasRef: React.RefObject<HTMLCanvasElement | null>
  style?: React.CSSProperties
}

export const CanvasStack = forwardRef<HTMLDivElement, CanvasStackProps>(
  ({ width, height, displayCanvasRef, previewCanvasRef, style }, ref) => {
    return (
      <div
        ref={ref}
        style={{ width, height, position: 'relative', ...style }}
      >
        {/* Display canvas (composite output) */}
        <canvas
          ref={displayCanvasRef}
          width={width}
          height={height}
          style={{ position: 'absolute', top: 0, left: 0, zIndex: 10 }}
        />
        {/* Preview canvas (live stroke) */}
        <canvas
          ref={previewCanvasRef}
          width={width}
          height={height}
          style={{ position: 'absolute', top: 0, left: 0, zIndex: 60, pointerEvents: 'none' }}
        />
      </div>
    )
  }
)
CanvasStack.displayName = 'CanvasStack'
