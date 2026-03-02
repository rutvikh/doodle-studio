import { useEffect, useRef } from 'react'
import type { SurfaceType } from '@/types'

interface SurfaceCanvasProps {
  width: number
  height: number
  surfaceType: SurfaceType
}

const SURFACE_COLORS: Record<SurfaceType, string> = {
  paper: '#fefefe',
  canvas: '#f5f0e8',
  wood: '#c8a96e',
  'watercolor-paper': '#f8f5ef',
  cardboard: '#c4a35a',
}

export function SurfaceCanvas({ width, height, surfaceType }: SurfaceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = SURFACE_COLORS[surfaceType]
    ctx.fillRect(0, 0, width, height)

    // Add subtle texture noise
    const imageData = ctx.getImageData(0, 0, width, height)
    for (let i = 0; i < imageData.data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 8
      imageData.data[i] = Math.max(0, Math.min(255, imageData.data[i] + noise))
      imageData.data[i+1] = Math.max(0, Math.min(255, imageData.data[i+1] + noise))
      imageData.data[i+2] = Math.max(0, Math.min(255, imageData.data[i+2] + noise))
    }
    ctx.putImageData(imageData, 0, 0)
  }, [width, height, surfaceType])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ position: 'absolute', top: 0, left: 0, zIndex: 5 }}
    />
  )
}
