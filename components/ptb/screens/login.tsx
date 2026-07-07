'use client'

import { useNav } from '@/lib/ptb-navigation'
import { StatusBar } from '@/components/ptb/shell'
import { PrimaryButton, Field } from '@/components/ptb/primitives'
import { ShieldCheck, Fingerprint } from 'lucide-react'

export function LoginScreen() {
  const { navigate } = useNav()

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header with Logo - respects safe area, proper padding */}
      <div className="shrink-0 bg-primary pb-8 pt-2 text-primary-foreground sm:pb-10 sm:pt-3">
        <StatusBar dark />
        <div className="flex flex-col items-center gap-3 px-6 pt-6 sm:gap-4 sm:pt-8">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-primary-foreground/95 p-2 shadow-lg sm:size-20 sm:p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ptb-logo.png" alt="Pakistan Tobacco Board logo" className="size-full object-contain" />
          </span>
          <div className="text-center">
            <h1 className="text-lg font-bold text-balance sm:text-xl">Pakistan Tobacco Board</h1>
            <p className="mt-0.5 text-xs text-primary-foreground/80">Secure Enterprise Login</p>
          </div>
        </div>
      </div>

      {/* Scrollable Form Content - allows content to scroll on small screens */}
      <div className="flex-1 overflow-y-auto px-6 py-6 sm:py-8">
        {/* Form Card - no negative margin, proper spacing below header */}
        <div className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-lg sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-foreground">Welcome back</h2>
            <p className="text-sm text-muted-foreground">Sign in to access your modules</p>
          </div>
          <Field label="Username / CNIC" placeholder="17301-1234567-8" defaultValue="asif.khan" />
          <Field label="Password" placeholder="••••••••" type="password" defaultValue="ptb-demo" />
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted-foreground">
              <input type="checkbox" defaultChecked className="size-4 rounded border-input accent-primary" />
              Remember me
            </label>
            <button type="button" className="font-medium text-primary">
              Forgot password?
            </button>
          </div>
          <PrimaryButton icon={ShieldCheck} onClick={() => navigate('role-select')}>
            Secure Login
          </PrimaryButton>
          <button
            type="button"
            onClick={() => navigate('role-select')}
            className="flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-primary"
          >
            <Fingerprint className="size-4" />
            Login with Biometrics
          </button>
        </div>

        {/* Footer Text - with proper bottom padding for scroll area */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5" />
          Protected by PTB Government Security
        </div>
        <p className="mt-2 pb-4 text-center text-[0.7rem] text-muted-foreground">Version 2.4.0 · Demo build</p>
      </div>
    </div>
  )
}
