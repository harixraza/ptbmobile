'use client'

import { cn } from '@/lib/utils'
import { useNav, type ScreenId } from '@/lib/ptb-navigation'
import {
  ChevronLeft,
  Bell,
  Home,
  RefreshCw,
  User,
  LayoutGrid,
  Plus,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

/* ---------------------------- Phone Frame ------------------------------ */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-secondary/60 p-0 md:p-6">
      <div className="relative flex h-dvh w-full max-w-[420px] flex-col overflow-hidden bg-background shadow-2xl md:h-[880px] md:rounded-[2.75rem] md:border-8 md:border-foreground/90 md:ring-1 md:ring-border">
        {/* Notch */}
        <div className="pointer-events-none absolute left-1/2 top-0 z-50 hidden h-6 w-36 -translate-x-1/2 rounded-b-2xl bg-foreground/90 md:block" />
        {children}
      </div>
    </div>
  )
}

/* ------------------------------ Status Bar ----------------------------- */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={cn(
        'flex h-8 shrink-0 items-center justify-between px-6 pt-1 text-xs font-semibold',
        dark ? 'text-primary-foreground' : 'text-foreground',
      )}
    >
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
          <path d="M2 17h2v-4H2v4Zm4 0h2V9H6v8Zm4 0h2V5h-2v12Zm4 0h2V8h-2v9Zm4 0h2V3h-2v14Z" />
        </svg>
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
          <path d="M12 4C7 4 2.7 6 0 9l12 15L24 9c-2.7-3-7-5-12-5Z" opacity="0.9" />
        </svg>
        <span className="text-[0.7rem]">96%</span>
      </div>
    </div>
  )
}

/* ------------------------------- App Bar ------------------------------- */
export function AppBar({
  title,
  subtitle,
  showBack = true,
  actions,
}: {
  title: string
  subtitle?: string
  showBack?: boolean
  actions?: ReactNode
}) {
  const { back, navigate, canGoBack } = useNav()
  return (
    <header className="shrink-0 border-b border-border bg-card px-3 pb-3">
      <StatusBar />
      <div className="flex items-center gap-2 pt-1">
        {showBack && canGoBack ? (
          <button
            type="button"
            onClick={back}
            aria-label="Go back"
            className="flex size-10 items-center justify-center rounded-full text-foreground transition-colors active:bg-muted"
          >
            <ChevronLeft className="size-6" />
          </button>
        ) : (
          <span className="w-1" />
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-bold text-foreground">{title}</h1>
          {subtitle ? <p className="truncate text-xs text-muted-foreground">{subtitle}</p> : null}
        </div>
        {actions ?? (
          <button
            type="button"
            onClick={() => navigate('notifications')}
            aria-label="Notifications"
            className="relative flex size-10 items-center justify-center rounded-full text-foreground transition-colors active:bg-muted"
          >
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive" />
          </button>
        )}
      </div>
    </header>
  )
}

/* ---------------------------- Screen Body ------------------------------ */
export function ScreenBody({
  children,
  className,
  padded = true,
}: {
  children: ReactNode
  className?: string
  padded?: boolean
}) {
  return (
    <div className={cn('flex-1 overflow-y-auto', padded && 'p-4', className)}>{children}</div>
  )
}

/* ------------------------------ Bottom Bar ----------------------------- */
export function BottomActionBar({ children }: { children: ReactNode }) {
  return (
    <div className="shrink-0 border-t border-border bg-card p-4 pb-6">{children}</div>
  )
}

/* ------------------------------ Bottom Nav ----------------------------- */
export function BottomNav({ active }: { active: 'home' | 'notifications' | 'sync' | 'profile' }) {
  const { navigate, reset } = useNav()
  const items: { id: typeof active; label: string; icon: LucideIcon; go: () => void }[] = [
    { id: 'home', label: 'Home', icon: Home, go: () => reset('home') },
    { id: 'notifications', label: 'Alerts', icon: Bell, go: () => navigate('notifications') },
    { id: 'sync', label: 'Sync', icon: RefreshCw, go: () => navigate('sync') },
    { id: 'profile', label: 'Profile', icon: User, go: () => navigate('profile') },
  ]
  return (
    <nav className="shrink-0 border-t border-border bg-card px-2 pb-5 pt-2">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const isActive = item.id === active
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.go}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[0.65rem] font-medium transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              <item.icon className={cn('size-5', isActive && 'fill-primary/10')} />
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

/* --------------------------------- FAB --------------------------------- */
export function Fab({ onClick, icon: Icon = Plus }: { onClick?: () => void; icon?: LucideIcon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Primary action"
      className="absolute bottom-24 right-5 z-40 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-all active:translate-y-px"
    >
      <Icon className="size-6" />
    </button>
  )
}

export { LayoutGrid }
