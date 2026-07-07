'use client'

import { useNav, type ScreenId } from '@/lib/ptb-navigation'
import { BottomNav, StatusBar } from '@/components/ptb/shell'
import { SyncBanner } from '@/components/ptb/primitives'
import { CURRENT_USER } from '@/lib/ptb-data'
import { ShoppingCart, Receipt, Factory, Bell, ChevronRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const MODULES: {
  id: string
  title: string
  desc: string
  icon: LucideIcon
  screen: ScreenId
  stat: string
}[] = [
  {
    id: 'm1',
    title: 'Purchaser Application',
    desc: 'Depot, growers & daily procurement',
    icon: ShoppingCart,
    screen: 'p-dashboard',
    stat: '4,820 kg today',
  },
  {
    id: 'm2',
    title: 'Cess Contractor',
    desc: 'Collection points & cess deposits',
    icon: Receipt,
    screen: 'c-dashboard',
    stat: 'Rs. 342,500 today',
  },
  {
    id: 'm3',
    title: 'GLT & Cigarette Manufacturer',
    desc: 'Stock, processing & exports',
    icon: Factory,
    screen: 'g-dashboard',
    stat: '38,400 kg in stock',
  },
]

export function HomeScreen() {
  const { navigate } = useNav()

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <div className="shrink-0 bg-primary px-4 pb-5 text-primary-foreground">
        <StatusBar dark />
        <div className="flex items-center gap-3 pt-2">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary-foreground/95 p-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ptb-logo.png" alt="PTB logo" className="size-full object-contain" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-primary-foreground/80">Welcome back,</p>
            <p className="truncate text-base font-bold">{CURRENT_USER.name}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('notifications')}
            aria-label="Notifications"
            className="relative flex size-10 items-center justify-center rounded-full bg-primary-foreground/10"
          >
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-warning" />
          </button>
        </div>
        <div className="mt-4 rounded-2xl bg-primary-foreground/10 p-3">
          <p className="text-xs text-primary-foreground/80">{CURRENT_USER.designation}</p>
          <p className="text-sm font-semibold">
            {CURRENT_USER.employeeId} · District {CURRENT_USER.district}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-4">
          <SyncBanner status="synced" />
        </div>

        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Your Modules
        </h2>
        <div className="space-y-3">
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => navigate(m.screen)}
              className="flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-4 text-left shadow-sm transition-all active:translate-y-px active:bg-muted"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <m.icon className="size-7" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-foreground text-pretty">{m.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{m.desc}</p>
                <p className="mt-1.5 inline-flex rounded-full bg-primary/10 px-2 py-0.5 text-[0.7rem] font-semibold text-primary">
                  {m.stat}
                </p>
              </div>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: 'Growers', value: '312' },
            { label: 'Depots', value: '14' },
            { label: 'Pending', value: '5' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-3 text-center shadow-sm">
              <p className="text-xl font-bold text-primary">{s.value}</p>
              <p className="text-[0.7rem] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  )
}
