import type { BrushDab, RGBAColor } from '@/types'

export function drawGaussianDab(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
  const { x, y, radius, hardness, opacity, color, brushShape } = dab
  if (radius <= 0) return

  ctx.save()
  ctx.globalAlpha = Math.min(1, opacity)
  ctx.globalCompositeOperation = 'source-over'

  if (brushShape === 'square') {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, `rgba(${color.r},${color.g},${color.b},1)`)
    gradient.addColorStop(hardness, `rgba(${color.r},${color.g},${color.b},1)`)
    gradient.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`)
    ctx.fillStyle = gradient
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  } else if (brushShape === 'flat') {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, `rgba(${color.r},${color.g},${color.b},1)`)
    gradient.addColorStop(hardness, `rgba(${color.r},${color.g},${color.b},0.5)`)
    gradient.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`)
    ctx.fillStyle = gradient
    ctx.save()
    ctx.scale(1, 0.3)
    ctx.beginPath()
    ctx.arc(x, y / 0.3, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  } else {
    // round (default)
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, `rgba(${color.r},${color.g},${color.b},1)`)
    gradient.addColorStop(hardness, `rgba(${color.r},${color.g},${color.b},${Math.max(0, 1 - hardness * 0.5)})`)
    gradient.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`)
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

export function drawNoiseDab(ctx: CanvasRenderingContext2D, dab: BrushDab, noiseAmount = 0.4): void {
  const { x, y, radius, color, opacity } = dab
  ctx.save()
  // Draw main dab
  drawGaussianDab(ctx, dab)
  // Add noise texture dots
  const dotCount = Math.floor(radius * radius * 0.5)
  ctx.globalAlpha = opacity * noiseAmount * 0.3
  ctx.fillStyle = `rgba(${color.r},${color.g},${color.b},1)`
  for (let i = 0; i < dotCount; i++) {
    const angle = Math.random() * Math.PI * 2
    const dist = Math.random() * radius
    const dotSize = Math.random() * 1.5 + 0.5
    ctx.beginPath()
    ctx.arc(x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, dotSize, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

export function colorToStyle(color: RGBAColor, alpha?: number): string {
  const a = alpha !== undefined ? alpha : color.a / 255
  return `rgba(${color.r},${color.g},${color.b},${a})`
}
