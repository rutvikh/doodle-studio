import { useState } from 'react'
import type { AgeGroup } from '@/types'
import { Button } from '../ui/Button'

const AVATARS = ['🐱', '🐶', '🦊', '🐼', '🦄', '🐸', '🦋', '🐙', '🦁', '🐨', '🐯', '🦖']

interface ProfileCreateProps {
  onCreated: (name: string, ageGroup: AgeGroup, avatar: string) => void
  onCancel: () => void
}

export function ProfileCreate({ onCreated, onCancel }: ProfileCreateProps) {
  const [name, setName] = useState('')
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('young')
  const [avatar, setAvatar] = useState(AVATARS[0])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Your name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter your name..."
          maxLength={20}
          className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-lg focus:border-orange-400 outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">How old are you?</label>
        <div className="flex gap-3">
          {(['young', 'older'] as AgeGroup[]).map(g => (
            <button
              key={g}
              onClick={() => setAgeGroup(g)}
              className={`flex-1 py-3 rounded-2xl border-2 font-semibold transition-all ${
                ageGroup === g ? 'border-orange-400 bg-orange-50 text-orange-700' : 'border-gray-200 text-gray-600'
              }`}
            >
              {g === 'young' ? '🌱 Ages 4–7' : '⭐ Ages 8–12'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Pick your avatar</label>
        <div className="grid grid-cols-6 gap-2">
          {AVATARS.map(a => (
            <button
              key={a}
              onClick={() => setAvatar(a)}
              className={`text-3xl p-2 rounded-xl transition-all ${
                avatar === a ? 'bg-orange-100 scale-110' : 'hover:bg-gray-100'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onCancel} className="flex-1">Cancel</Button>
        <Button
          onClick={() => { if (name.trim()) onCreated(name.trim(), ageGroup, avatar) }}
          disabled={!name.trim()}
          className="flex-1"
        >
          Let's Paint! 🎨
        </Button>
      </div>
    </div>
  )
}
