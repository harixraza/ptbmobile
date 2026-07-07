'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Role } from './ptb-data'

export type ScreenId =
  | 'splash'
  | 'login'
  | 'role-select'
  | 'home'
  // Purchaser
  | 'p-dashboard'
  | 'p-depot'
  | 'p-grower'
  | 'p-procurement'
  | 'p-grade'
  | 'p-calc'
  | 'p-summary'
  // Cess
  | 'c-dashboard'
  | 'c-point'
  | 'c-entry'
  | 'c-calc'
  | 'c-balance'
  | 'c-summary'
  // GLT
  | 'g-dashboard'
  | 'g-facility'
  | 'g-module'
  | 'g-stock'
  | 'g-processing'
  | 'g-export'
  | 'g-summary'
  // Common
  | 'notifications'
  | 'profile'
  | 'settings'
  | 'help'
  | 'about'
  | 'sync'
  | 'success'

type SuccessPayload = { title: string; message: string; returnTo: ScreenId }

interface NavContextValue {
  screen: ScreenId
  role: Role | null
  success: SuccessPayload | null
  navigate: (screen: ScreenId) => void
  back: () => void
  reset: (screen: ScreenId) => void
  setRole: (role: Role) => void
  showSuccess: (payload: SuccessPayload) => void
  canGoBack: boolean
}

const NavContext = createContext<NavContextValue | null>(null)

export function NavProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<ScreenId[]>(['splash'])
  const [role, setRoleState] = useState<Role | null>(null)
  const [success, setSuccess] = useState<SuccessPayload | null>(null)

  const navigate = useCallback((screen: ScreenId) => {
    setStack((prev) => [...prev, screen])
  }, [])

  const back = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev))
  }, [])

  const reset = useCallback((screen: ScreenId) => {
    setStack([screen])
  }, [])

  const setRole = useCallback((r: Role) => setRoleState(r), [])

  const showSuccess = useCallback((payload: SuccessPayload) => {
    setSuccess(payload)
    setStack((prev) => [...prev, 'success'])
  }, [])

  const screen = stack[stack.length - 1]

  return (
    <NavContext.Provider
      value={{
        screen,
        role,
        success,
        navigate,
        back,
        reset,
        setRole,
        showSuccess,
        canGoBack: stack.length > 1,
      }}
    >
      {children}
    </NavContext.Provider>
  )
}

export function useNav() {
  const ctx = useContext(NavContext)
  if (!ctx) throw new Error('useNav must be used within NavProvider')
  return ctx
}
