import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  label: string
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

const sizes = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-14 h-14 text-2xl',
}

export function IconButton({ active, label, size = 'md', children, className = '', ...props }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      title={label}
      className={`
        flex items-center justify-center rounded-xl transition-all duration-150
        active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed
        ${active ? 'bg-orange-500 text-white shadow-md scale-105' : 'bg-white hover:bg-gray-100 text-gray-700 shadow-sm'}
        ${sizes[size]} ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
