export function normalizePressure(raw: number): number {
  if (raw === 0) return 0.5
  return Math.max(0.05, Math.min(1, raw))
}

export function pressureToOpacity(pressure: number, min: number, max: number): number {
  return min + (max - min) * pressure
}

export function pressureToRadius(pressure: number, baseRadius: number, sensitivity = 0.5): number {
  return baseRadius * (1 - sensitivity + sensitivity * pressure)
}
