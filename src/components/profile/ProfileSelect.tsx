import { useState } from 'react'
import { useProfile } from '@/hooks/useProfile'
import { ProfileCard } from './ProfileCard'
import { ProfileCreate } from './ProfileCreate'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import type { AgeGroup } from '@/types'

export function ProfileSelect() {
  const { profiles, activeProfile, createProfile, switchProfile } = useProfile()
  const [showCreate, setShowCreate] = useState(false)

  const handleCreate = (name: string, ageGroup: AgeGroup, avatar: string) => {
    createProfile(name, ageGroup, avatar)
    setShowCreate(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-10">
        <div className="text-7xl mb-4">🎨</div>
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Doodle Studio</h1>
        <p className="text-gray-500 text-lg">Who's painting today?</p>
      </div>

      <div className="flex flex-wrap gap-4 justify-center mb-8">
        {profiles.map(p => (
          <ProfileCard
            key={p.id}
            profile={p}
            isActive={p.id === activeProfile?.id}
            onClick={() => switchProfile(p.id)}
          />
        ))}
        <button
          onClick={() => setShowCreate(true)}
          className="flex flex-col items-center gap-3 p-6 rounded-3xl border-3 border-dashed border-gray-300 hover:border-orange-400 transition-all w-40 text-gray-400 hover:text-orange-500"
        >
          <div className="text-5xl">＋</div>
          <div className="font-semibold text-sm">New Painter</div>
        </button>
      </div>

      {activeProfile && (
        <div className="text-center">
          <p className="text-gray-600 mb-3">Hi, {activeProfile.name}! Ready to paint?</p>
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Create Profile" size="md">
        <ProfileCreate onCreated={handleCreate} onCancel={() => setShowCreate(false)} />
      </Modal>
    </div>
  )
}
