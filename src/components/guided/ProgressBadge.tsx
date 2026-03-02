import type { BadgeDefinition } from '@/types'

interface ProgressBadgeProps {
  badge: BadgeDefinition
}

export function ProgressBadge({ badge }: ProgressBadgeProps) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Confetti dots */}
      <div className="absolute inset-0 pointer-events-none overflow-visible">
        {['#ff6b6b', '#ffd93d', '#6bcb77'].map((color, i) => (
          <span
            key={i}
            style={{
              position: 'absolute',
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: color,
              top: '50%',
              left: '50%',
              animation: `confetti-${i} 0.6s ease-out forwards`,
              animationDelay: `${i * 0.08}s`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes confetti-0 { from { transform: translate(0,0) scale(1); opacity:1; } to { transform: translate(-40px,-50px) scale(0.3); opacity:0; } }
        @keyframes confetti-1 { from { transform: translate(0,0) scale(1); opacity:1; } to { transform: translate(0,-65px) scale(0.3); opacity:0; } }
        @keyframes confetti-2 { from { transform: translate(0,0) scale(1); opacity:1; } to { transform: translate(40px,-50px) scale(0.3); opacity:0; } }
      `}</style>

      <div className="text-6xl mb-2">{badge.emoji}</div>
      <div className="font-extrabold text-xl text-gray-800 text-center">{badge.name}</div>
      <div className="text-sm text-gray-500 text-center mt-1">{badge.description}</div>
    </div>
  )
}
