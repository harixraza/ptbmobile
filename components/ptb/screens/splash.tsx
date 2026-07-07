'use client'

import { useNav } from '@/lib/ptb-navigation'
import { StatusBar } from '@/components/ptb/shell'
import { useEffect } from 'react'

export function SplashScreen() {
  const { reset } = useNav()

  useEffect(() => {
    const t = setTimeout(() => reset('login'), 2200)
    return () => clearTimeout(t)
  }, [reset])

  return (
    <div className="flex h-full flex-col bg-primary text-primary-foreground">
      <StatusBar dark />
      <button
        type="button"
        onClick={() => reset('login')}
        className="flex flex-1 flex-col items-center justify-center gap-6 px-8"
      >
        <span className="flex size-32 items-center justify-center rounded-3xl bg-primary-foreground/95 p-4 shadow-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ptb-logo.png" alt="Pakistan Tobacco Board logo" className="size-full object-contain" />
        </span>
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-balance">Pakistan Tobacco Board</h1>
          <p className="mt-1 text-sm text-primary-foreground/80">پاکستان تمباکو بورڈ</p>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/70">
            Enterprise Portal
          </p>
        </div>
      </button>
      <div className="flex flex-col items-center gap-3 pb-12">
        <span className="size-6 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
        <p className="text-xs text-primary-foreground/70">Government of Pakistan</p>
      </div>
    </div>
  )
}
