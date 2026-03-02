import { useRef, useCallback, useState } from 'react'
import { useGesture } from '@use-gesture/react'
import { useCanvasStore } from '@/store/canvasStore'

interface CanvasStageProps {
  children: React.ReactNode
  disabled?: boolean
}

export function CanvasStage({ children, disabled }: CanvasStageProps) {
  const { transform, setTransform, resetTransform } = useCanvasStore()
  const stageRef = useRef<HTMLDivElement>(null)

  const bind = useGesture(
    {
      onPinch: ({ offset: [s], origin: [ox, oy], first }) => {
        if (disabled) return
        setTransform({
          scale: Math.max(0.1, Math.min(10, s)),
        })
      },
      onWheel: ({ delta: [, dy] }) => {
        if (disabled) return
        const factor = dy > 0 ? 0.9 : 1.1
        setTransform({ scale: Math.max(0.1, Math.min(10, transform.scale * factor)) })
      },
    },
    { target: stageRef, eventOptions: { passive: false } }
  )

  return (
    <div
      ref={stageRef}
      className="relative flex-1 overflow-hidden bg-gray-200 cursor-crosshair"
      style={{ touchAction: 'none' }}
      onDoubleClick={resetTransform}
    >
      <div
        style={{
          transform: `translate(${transform.offsetX}px, ${transform.offsetY}px) scale(${transform.scale})`,
          transformOrigin: '0 0',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        {children}
      </div>
    </div>
  )
}
