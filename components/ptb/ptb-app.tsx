'use client'

import { NavProvider, useNav } from '@/lib/ptb-navigation'
import { PhoneFrame } from '@/components/ptb/shell'

import { SplashScreen } from '@/components/ptb/screens/splash'
import { LoginScreen } from '@/components/ptb/screens/login'
import { RoleSelectScreen } from '@/components/ptb/screens/role-select'
import { HomeScreen } from '@/components/ptb/screens/home'
import {
  PurchaserDashboard,
  DepotRegistration,
  GrowerRegistration,
  ProcurementEntry,
  GradeDetails,
  AutoCalc,
  PurchaserSummary,
} from '@/components/ptb/screens/purchaser'
import {
  CessDashboard,
  CollectionPointRegistration,
  CessEntry,
  CessCalculation,
  OutstandingBalance,
  CessSummary,
} from '@/components/ptb/screens/cess'
import {
  GltDashboard,
  FacilityRegistration,
  GltModuleSelection,
  StockReporting,
  ProcessingOperations,
  ExportClosing,
  GltSummary,
} from '@/components/ptb/screens/glt'
import {
  NotificationsScreen,
  ProfileScreen,
  SettingsScreen,
  HelpScreen,
  AboutScreen,
  SyncScreen,
  SuccessScreen,
} from '@/components/ptb/screens/common'
import type { ScreenId } from '@/lib/ptb-navigation'
import type { JSX } from 'react'

const SCREENS: Record<ScreenId, () => JSX.Element> = {
  splash: SplashScreen,
  login: LoginScreen,
  'role-select': RoleSelectScreen,
  home: HomeScreen,
  'p-dashboard': PurchaserDashboard,
  'p-depot': DepotRegistration,
  'p-grower': GrowerRegistration,
  'p-procurement': ProcurementEntry,
  'p-grade': GradeDetails,
  'p-calc': AutoCalc,
  'p-summary': PurchaserSummary,
  'c-dashboard': CessDashboard,
  'c-point': CollectionPointRegistration,
  'c-entry': CessEntry,
  'c-calc': CessCalculation,
  'c-balance': OutstandingBalance,
  'c-summary': CessSummary,
  'g-dashboard': GltDashboard,
  'g-facility': FacilityRegistration,
  'g-module': GltModuleSelection,
  'g-stock': StockReporting,
  'g-processing': ProcessingOperations,
  'g-export': ExportClosing,
  'g-summary': GltSummary,
  notifications: NotificationsScreen,
  profile: ProfileScreen,
  settings: SettingsScreen,
  help: HelpScreen,
  about: AboutScreen,
  sync: SyncScreen,
  success: SuccessScreen,
}

function Router() {
  const { screen } = useNav()
  const Screen = SCREENS[screen] ?? HomeScreen
  return <Screen />
}

export function PtbApp() {
  return (
    <NavProvider>
      <PhoneFrame>
        <Router />
      </PhoneFrame>
    </NavProvider>
  )
}
