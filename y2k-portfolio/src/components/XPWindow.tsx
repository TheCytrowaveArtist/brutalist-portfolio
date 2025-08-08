import React from 'react'
import clsx from 'clsx'

type XPWindowProps = {
  title: string
  children: React.ReactNode
  className?: string
}

export function XPWindow({ title, children, className }: XPWindowProps) {
  return (
    <div className={clsx('rounded-md border border-black/40 bg-[#f0f0f0]/10 text-white shadow-xp backdrop-blur-md', className)}>
      <div className="window-gradient px-3 py-2 rounded-t-md flex items-center justify-between">
        <div className="font-bold tracking-wide drop-shadow text-white">{title}</div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 bg-yellow-400 rounded-sm border border-white/60" />
          <span className="w-3 h-3 bg-green-400 rounded-sm border border-white/60" />
          <span className="w-3 h-3 bg-red-500 rounded-sm border border-white/60" />
        </div>
      </div>
      <div className="p-4 bg-black/30 rounded-b-md">
        {children}
      </div>
    </div>
  )
}