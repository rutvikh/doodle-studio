interface TracingOverlayProps {
  imageUrl: string
  opacity?: number
  width: number
  height: number
}

export function TracingOverlay({ imageUrl, opacity = 0.35, width, height }: TracingOverlayProps) {
  return (
    <img
      src={imageUrl}
      alt="Tracing reference"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        opacity: Math.max(0.25, Math.min(0.5, opacity)),
        pointerEvents: 'none',
        objectFit: 'contain',
        userSelect: 'none',
      }}
      draggable={false}
    />
  )
}
