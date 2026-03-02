import type { Profile } from '@/types'

interface ProfileCardProps {
  profile: Profile
  isActive?: boolean
  onClick?: () => void
}

export function ProfileCard({ profile, isActive, onClick }: ProfileCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center gap-3 p-6 rounded-3xl border-3 transition-all duration-200 w-40
        ${isActive
          ? 'border-orange-400 bg-orange-50 scale-105 shadow-lg'
          : 'border-gray-200 bg-white hover:border-orange-300 hover:shadow-md active:scale-95'
        }
      `}
    >
      <div className="text-5xl">{profile.avatarEmoji}</div>
      <div className="font-bold text-gray-800 text-center text-sm">{profile.name}</div>
      <div className={`text-xs px-2 py-0.5 rounded-full font-medium ${
        profile.ageGroup === 'young' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
      }`}>
        {profile.ageGroup === 'young' ? 'Ages 4–7' : 'Ages 8–12'}
      </div>
    </button>
  )
}
