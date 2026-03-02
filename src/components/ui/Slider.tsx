import type { InputHTMLAttributes } from 'react'

interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  showValue?: boolean
  formatValue?: (v: number) => string
}

export function Slider({ label, showValue, formatValue, className = '', value, ...props }: SliderProps) {
  const display = formatValue ? formatValue(Number(value)) : String(value)
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between items-center text-xs text-gray-500">
          {label && <span className="font-medium">{label}</span>}
          {showValue && <span className="tabular-nums">{display}</span>}
        </div>
      )}
      <input
        type="range"
        value={value}
        className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-orange-500"
        {...props}
      />
    </div>
  )
}
