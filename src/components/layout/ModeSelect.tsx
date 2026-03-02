import { useProfileStore } from '@/store/profileStore'
import { Button } from '../ui/Button'

interface ModeSelectProps {
  onFreestyle: () => void
  onGuided: () => void
  onBack: () => void
}

export function ModeSelect({ onFreestyle, onGuided, onBack }: ModeSelectProps) {
  const { activeProfile } = useProfileStore()

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-10">
        <div className="text-5xl mb-2">{activeProfile?.avatarEmoji ?? '🎨'}</div>
        <h2 className="text-3xl font-extrabold text-gray-800 mb-1">Hi, {activeProfile?.name ?? 'Painter'}!</h2>
        <p className="text-gray-500">What do you want to do today?</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 w-full max-w-lg">
        <button
          onClick={onFreestyle}
          className="flex-1 flex flex-col items-center gap-4 p-8 bg-white rounded-3xl border-3 border-gray-200 hover:border-orange-400 hover:shadow-xl transition-all group active:scale-95"
        >
          <div className="text-6xl group-hover:scale-110 transition-transform">🖌️</div>
          <div className="font-extrabold text-xl text-gray-800">Freestyle Paint</div>
          <div className="text-gray-500 text-sm text-center">Create anything you imagine! No rules, just fun.</div>
        </button>

        <button
          onClick={onGuided}
          className="flex-1 flex flex-col items-center gap-4 p-8 bg-white rounded-3xl border-3 border-gray-200 hover:border-purple-400 hover:shadow-xl transition-all group active:scale-95"
        >
          <div className="text-6xl group-hover:scale-110 transition-transform">📚</div>
          <div className="font-extrabold text-xl text-gray-800">Learn & Create</div>
          <div className="text-gray-500 text-sm text-center">Follow fun lessons and earn badges!</div>
        </button>
      </div>

      <button onClick={onBack} className="mt-8 text-gray-400 hover:text-gray-600 text-sm">
        ← Switch Painter
      </button>
    </div>
  )
}
