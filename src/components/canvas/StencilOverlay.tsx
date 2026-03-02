import { useRef, useCallback } from 'react'
import { useStencilStore } from '@/store/stencilStore'
import { useGesture } from '@use-gesture/react'

export function StencilOverlay() {
  const { activeStencil, updateTransform } = useStencilStore()
  const ref = useRef<SVGSVGElement>(null)

  const bind = useGesture({
    onDrag: ({ delta: [dx, dy] }) => {
      updateTransform({ x: (activeStencil?.transform.x ?? 0) + dx, y: (activeStencil?.transform.y ?? 0) + dy })
    },
    onPinch: ({ da: [d], offset: [s] }) => {
      updateTransform({ scale: Math.max(0.1, s) })
    },
  }, { drag: { pointer: { touch: true } } })

  if (!activeStencil) return null

  const { transform, definition } = activeStencil

  return (
    <svg
      ref={ref}
      {...bind()}
      viewBox={definition.viewBox}
      width={100 * transform.scale}
      height={100 * transform.scale}
      style={{
        position: 'absolute',
        left: transform.x,
        top: transform.y,
        zIndex: 50,
        cursor: 'move',
        opacity: 0.5,
        transform: `rotate(${transform.rotation}rad)`,
        touchAction: 'none',
        pointerEvents: 'all',
      }}
      fill="rgba(0,0,255,0.3)"
      stroke="blue"
      strokeWidth="2"
    >
      <path d={definition.svgPath} />
    </svg>
  )
}
