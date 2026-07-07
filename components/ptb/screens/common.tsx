'use client'

import { useNav } from '@/lib/ptb-navigation'
import { AppBar, ScreenBody, BottomNav, StatusBar, BottomActionBar } from '@/components/ptb/shell'
import {
  Card,
  Section,
  ListTile,
  StatusBadge,
  PrimaryButton,
  SecondaryButton,
  InfoRow,
  ProgressBar,
  SyncBanner,
} from '@/components/ptb/primitives'
import { NOTIFICATIONS, CURRENT_USER } from '@/lib/ptb-data'
import { cn } from '@/lib/utils'
import {
  CircleAlert,
  CircleCheck,
  Info,
  ChevronRight,
  Bell,
  ShieldCheck,
  Globe,
  Moon,
  LogOut,
  CircleHelp,
  Phone,
  Mail,
  MessageSquare,
  FileText,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/* ---------------------------- Notifications ---------------------------- */
const NOTIF_ICON: Record<string, { icon: LucideIcon; tone: 'warning' | 'success' | 'info' }> = {
  warning: { icon: CircleAlert, tone: 'warning' },
  success: { icon: CircleCheck, tone: 'success' },
  info: { icon: Info, tone: 'info' },
}

export function NotificationsScreen() {
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Notifications" subtitle="Alerts & updates" />
      <ScreenBody className="space-y-3">
        {NOTIFICATIONS.map((n) => {
          const meta = NOTIF_ICON[n.type]
          return (
            <div
              key={n.id}
              className={cn(
                'flex gap-3 rounded-2xl border p-3.5 shadow-sm',
                n.unread ? 'border-primary/30 bg-primary/5' : 'border-border bg-card',
              )}
            >
              <span
                className={cn(
                  'flex size-10 shrink-0 items-center justify-center rounded-xl',
                  meta.tone === 'warning' && 'bg-warning/15 text-warning',
                  meta.tone === 'success' && 'bg-success/10 text-success',
                  meta.tone === 'info' && 'bg-info/10 text-info',
                )}
              >
                <meta.icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">{n.title}</p>
                  {n.unread ? <span className="size-2 shrink-0 rounded-full bg-primary" /> : null}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground text-pretty">{n.body}</p>
                <p className="mt-1 text-[0.7rem] text-muted-foreground">{n.time}</p>
              </div>
            </div>
          )
        })}
      </ScreenBody>
      <BottomNav active="notifications" />
    </div>
  )
}

/* ------------------------------- Profile ------------------------------- */
export function ProfileScreen() {
  const { navigate, reset } = useNav()
  const menu: { label: string; icon: LucideIcon; go: () => void }[] = [
    { label: 'Settings', icon: ShieldCheck, go: () => navigate('settings') },
    { label: 'Help & Support', icon: CircleHelp, go: () => navigate('help') },
    { label: 'About PTB', icon: Info, go: () => navigate('about') },
    { label: 'Offline Sync Status', icon: RefreshCw, go: () => navigate('sync') },
  ]
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="shrink-0 bg-primary px-4 pb-6 text-primary-foreground">
        <StatusBar dark />
        <div className="flex flex-col items-center gap-3 pt-4">
          <span className="flex size-20 items-center justify-center rounded-full bg-primary-foreground/15 text-2xl font-bold">
            MA
          </span>
          <div className="text-center">
            <p className="text-lg font-bold">{CURRENT_USER.name}</p>
            <p className="text-sm text-primary-foreground/80">{CURRENT_USER.designation}</p>
            <StatusBadge tone="success" className="mt-2">
              Verified Officer
            </StatusBadge>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <Section title="Personal Information" className="mb-5">
          <Card className="divide-y divide-border">
            <InfoRow label="Employee ID" value={CURRENT_USER.employeeId} />
            <InfoRow label="CNIC" value={CURRENT_USER.cnic} />
            <InfoRow label="Mobile" value={CURRENT_USER.mobile} />
            <InfoRow label="Email" value={CURRENT_USER.email} />
            <InfoRow label="District" value={CURRENT_USER.district} />
          </Card>
        </Section>
        <Section title="Account" className="mb-5">
          <div className="space-y-2.5">
            {menu.map((m) => (
              <ListTile
                key={m.label}
                title={m.label}
                leading={
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <m.icon className="size-5" />
                  </span>
                }
                onClick={m.go}
              />
            ))}
          </div>
        </Section>
        <button
          type="button"
          onClick={() => reset('login')}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-destructive/30 bg-destructive/10 p-3.5 text-sm font-semibold text-destructive"
        >
          <LogOut className="size-5" />
          Log Out
        </button>
      </div>
      <BottomNav active="profile" />
    </div>
  )
}

/* ------------------------------- Settings ------------------------------ */
function ToggleRow({ label, icon: Icon, on = false }: { label: string; icon: LucideIcon; on?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="size-4.5" />
      </span>
      <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
      <span
        className={cn(
          'flex h-6 w-11 items-center rounded-full p-0.5 transition-colors',
          on ? 'justify-end bg-primary' : 'justify-start bg-muted',
        )}
      >
        <span className="size-5 rounded-full bg-card shadow" />
      </span>
    </div>
  )
}

export function SettingsScreen() {
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Settings" subtitle="App preferences" />
      <ScreenBody className="space-y-5">
        <Section title="Notifications">
          <Card className="divide-y divide-border py-1">
            <ToggleRow label="Push Notifications" icon={Bell} on />
            <ToggleRow label="Submission Reminders" icon={CircleAlert} on />
            <ToggleRow label="Email Alerts" icon={Mail} />
          </Card>
        </Section>
        <Section title="Preferences">
          <Card className="divide-y divide-border py-1">
            <ToggleRow label="Dark Mode" icon={Moon} />
            <ToggleRow label="Offline Mode" icon={RefreshCw} on />
            <div className="flex items-center gap-3 py-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Globe className="size-4.5" />
              </span>
              <span className="flex-1 text-sm font-medium text-foreground">Language</span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                English <ChevronRight className="size-4" />
              </span>
            </div>
          </Card>
        </Section>
        <Section title="Security">
          <Card className="divide-y divide-border py-1">
            <ToggleRow label="Biometric Login" icon={ShieldCheck} on />
            <ToggleRow label="Auto-Lock" icon={ShieldCheck} on />
          </Card>
        </Section>
        <p className="text-center text-xs text-muted-foreground">PTB Enterprise · Version 2.4.0</p>
      </ScreenBody>
    </div>
  )
}

/* ----------------------------- Help & Support -------------------------- */
export function HelpScreen() {
  const options: { label: string; sub: string; icon: LucideIcon }[] = [
    { label: 'Call PTB Helpline', sub: '+92 51 111 782 782', icon: Phone },
    { label: 'Email Support', sub: 'support@ptb.gov.pk', icon: Mail },
    { label: 'Live Chat', sub: 'Available 9 AM – 5 PM', icon: MessageSquare },
    { label: 'User Guide', sub: 'Read documentation', icon: FileText },
  ]
  const faqs = [
    'How do I submit a daily procurement summary?',
    'Why is my data not syncing?',
    'How is the cess amount calculated?',
    'How do I register a new grower?',
  ]
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Help & Support" subtitle="We're here to help" />
      <ScreenBody className="space-y-5">
        <Section title="Contact Us">
          <div className="grid grid-cols-2 gap-3">
            {options.map((o) => (
              <div key={o.label} className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
                <span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <o.icon className="size-5" />
                </span>
                <p className="mt-2 text-sm font-semibold text-foreground">{o.label}</p>
                <p className="text-xs text-muted-foreground">{o.sub}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section title="Frequently Asked">
          <Card className="divide-y divide-border p-0">
            {faqs.map((f) => (
              <button key={f} type="button" className="flex w-full items-center justify-between gap-2 p-3.5 text-left">
                <span className="text-sm font-medium text-foreground text-pretty">{f}</span>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
              </button>
            ))}
          </Card>
        </Section>
      </ScreenBody>
    </div>
  )
}

/* ------------------------------- About PTB ----------------------------- */
export function AboutScreen() {
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="About PTB" subtitle="Pakistan Tobacco Board" />
      <ScreenBody className="space-y-5">
        <div className="flex flex-col items-center gap-3 py-2 text-center">
          <span className="flex size-24 items-center justify-center rounded-3xl bg-primary/5 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ptb-logo.png" alt="Pakistan Tobacco Board logo" className="size-full object-contain" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-foreground">Pakistan Tobacco Board</h2>
            <p className="text-sm text-muted-foreground">Ministry of National Food Security</p>
          </div>
        </div>
        <Card>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            The Pakistan Tobacco Board (PTB) is a statutory body established to promote the export of
            tobacco and tobacco products, and to regulate the production, marketing, and grading of
            tobacco across Pakistan. This enterprise application digitises procurement, cess
            collection, and manufacturing reporting for registered stakeholders.
          </p>
        </Card>
        <Section title="Details">
          <Card className="divide-y divide-border">
            <InfoRow label="Established" value="1968" />
            <InfoRow label="Headquarters" value="Peshawar, KPK" />
            <InfoRow label="App Version" value="2.4.0" />
            <InfoRow label="Website" value="www.ptb.gov.pk" />
          </Card>
        </Section>
        <p className="text-center text-xs text-muted-foreground">
          © 2026 Pakistan Tobacco Board. Government of Pakistan.
        </p>
      </ScreenBody>
    </div>
  )
}

/* --------------------------- Offline Sync Status ----------------------- */
export function SyncScreen() {
  const items = [
    { label: 'Procurement Entries', done: 12, total: 12, status: 'Synced' as const },
    { label: 'Grower Registrations', done: 4, total: 4, status: 'Synced' as const },
    { label: 'Cess Collections', done: 3, total: 8, status: 'Pending' as const },
    { label: 'Uploaded Documents', done: 6, total: 9, status: 'Pending' as const },
  ]
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Offline Sync" subtitle="Data synchronisation" />
      <ScreenBody className="space-y-4">
        <SyncBanner status="pending" />
        <Card className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Overall Sync Progress</span>
            <span className="font-bold text-primary">72%</span>
          </div>
          <ProgressBar value={72} tone="primary" />
        </Card>
        <Section title="Sync Queue">
          <div className="space-y-2.5">
            {items.map((it) => (
              <Card key={it.label} className="flex items-center gap-3">
                <span
                  className={cn(
                    'flex size-10 items-center justify-center rounded-xl',
                    it.status === 'Synced' ? 'bg-success/10 text-success' : 'bg-warning/15 text-warning',
                  )}
                >
                  {it.status === 'Synced' ? <CheckCircle2 className="size-5" /> : <RefreshCw className="size-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">{it.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {it.done} of {it.total} records
                  </p>
                </div>
                <StatusBadge tone={it.status === 'Synced' ? 'success' : 'warning'}>{it.status}</StatusBadge>
              </Card>
            ))}
          </div>
        </Section>
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton icon={RefreshCw}>Sync Now</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* ------------------------------- Success ------------------------------- */
export function SuccessScreen() {
  const { success, reset, navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
        <span className="flex size-24 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-14" />
        </span>
        <div>
          <h1 className="text-2xl font-bold text-foreground text-balance">
            {success?.title ?? 'Success'}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground text-pretty">
            {success?.message ?? 'Your action was completed successfully.'}
          </p>
        </div>
        <div className="rounded-full bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
          Reference: PTB-{Math.floor(100000 + Math.random() * 899999)}
        </div>
      </div>
      <BottomActionBar>
        <div className="space-y-3">
          <PrimaryButton onClick={() => (success ? navigate(success.returnTo) : reset('home'))}>
            Back to Module
          </PrimaryButton>
          <SecondaryButton onClick={() => reset('home')}>Go to Home</SecondaryButton>
        </div>
      </BottomActionBar>
    </div>
  )
}
