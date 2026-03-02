interface BadgeProps {
  emoji: string
  name: string
  description: string
  earned?: boolean
}

export function Badge({ emoji, name, description, earned = false }: BadgeProps) {
  return (
    <div className={`
      flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all
      ${earned ? 'border-yellow-400 bg-yellow-50' : 'border-gray-200 bg-gray-50 opacity-50 grayscale'}
    `}>
      <div className="text-4xl">{emoji}</div>
      <div className="font-bold text-sm text-gray-800">{name}</div>
      <div className="text-xs text-gray-500 text-center">{description}</div>
      {earned && <div className="text-xs font-semibold text-yellow-600">✨ Earned!</div>}
    </div>
  )
}
