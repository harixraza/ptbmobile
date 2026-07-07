'use client'

import { useNav } from '@/lib/ptb-navigation'
import { AppBar, ScreenBody } from '@/components/ptb/shell'
import { ROLES, type Role } from '@/lib/ptb-data'
import { cn } from '@/lib/utils'
import { ShoppingCart, Receipt, Factory, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { PrimaryButton } from '@/components/ptb/primitives'

const ICONS: Record<Role, typeof ShoppingCart> = {
  purchaser: ShoppingCart,
  cess: Receipt,
  glt: Factory,
}

export function RoleSelectScreen() {
  const { navigate, setRole } = useNav()
  const [selected, setSelected] = useState<Role | null>(null)

  function proceed() {
    if (!selected) return
    setRole(selected)
    navigate('home')
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Select Your Role" subtitle="Choose the module you want to access" showBack={false} />
      <ScreenBody>
        <div className="mb-4 rounded-2xl bg-accent/50 p-4">
          <p className="text-sm text-accent-foreground">
            Your access is assigned by PTB. Select a role to continue to the home dashboard.
          </p>
        </div>
        <div className="space-y-3">
          {ROLES.map((role) => {
            const Icon = ICONS[role.id]
            const isActive = selected === role.id
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelected(role.id)}
                className={cn(
                  'flex w-full items-center gap-4 rounded-2xl border-2 bg-card p-4 text-left shadow-sm transition-all',
                  isActive ? 'border-primary bg-primary/5' : 'border-border',
                )}
              >
                <span
                  className={cn(
                    'flex size-12 items-center justify-center rounded-xl',
                    isActive ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary',
                  )}
                >
                  <Icon className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground">{role.title}</p>
                  <p className="text-xs text-muted-foreground text-pretty">{role.subtitle}</p>
                </div>
                <span
                  className={cn(
                    'flex size-6 items-center justify-center rounded-full border-2',
                    isActive ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
                  )}
                >
                  {isActive ? <ChevronRight className="size-4" /> : null}
                </span>
              </button>
            )
          })}
        </div>
      </ScreenBody>
      <div className="shrink-0 border-t border-border bg-card p-4 pb-6">
        <PrimaryButton onClick={proceed} className={cn(!selected && 'opacity-50')}>
          Continue to Dashboard
        </PrimaryButton>
      </div>
    </div>
  )
}
