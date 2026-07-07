'use client'

import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'
import {
  ChevronRight,
  MapPin,
  Camera,
  UploadCloud,
  Check,
  CircleAlert,
  Loader2,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'

type Tone = 'primary' | 'success' | 'warning' | 'info' | 'destructive' | 'muted'

const toneBg: Record<Tone, string> = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/15 text-warning',
  info: 'bg-info/10 text-info',
  destructive: 'bg-destructive/10 text-destructive',
  muted: 'bg-muted text-muted-foreground',
}

/* ------------------------------- Buttons ------------------------------- */
export function PrimaryButton({
  children,
  onClick,
  className,
  icon: Icon,
  type = 'button',
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
  icon?: LucideIcon
  type?: 'button' | 'submit'
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        'flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 text-[0.95rem] font-semibold text-primary-foreground shadow-sm transition-all active:translate-y-px active:opacity-90',
        className,
      )}
    >
      {Icon ? <Icon className="size-5" /> : null}
      {children}
    </button>
  )
}

export function SecondaryButton({
  children,
  onClick,
  className,
  icon: Icon,
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
  icon?: LucideIcon
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card px-5 text-[0.95rem] font-semibold text-foreground transition-all active:translate-y-px',
        className,
      )}
    >
      {Icon ? <Icon className="size-5" /> : null}
      {children}
    </button>
  )
}

/* ---------------------------- Status Badge ----------------------------- */
export function StatusBadge({
  children,
  tone = 'muted',
  className,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        toneBg[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

/* ------------------------------ KPI Card ------------------------------- */
export function KpiCard({
  label,
  value,
  trend,
  tone = 'primary',
}: {
  label: string
  value: string
  trend?: string
  tone?: Tone
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <span className={cn('size-2.5 rounded-full', toneBg[tone].split(' ')[0].replace('/10', '').replace('/15', ''))} />
        {trend ? <StatusBadge tone={tone}>{trend}</StatusBadge> : null}
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight text-foreground">{value}</p>
      <p className="mt-1 text-[0.8rem] leading-snug text-muted-foreground text-pretty">{label}</p>
    </div>
  )
}

/* ---------------------------- Action Tile ------------------------------ */
export function ActionTile({
  label,
  icon: Icon,
  onClick,
  tone = 'primary',
}: {
  label: string
  icon: LucideIcon
  onClick?: () => void
  tone?: Tone
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 text-center shadow-sm transition-all active:translate-y-px active:bg-muted"
    >
      <span className={cn('flex size-11 items-center justify-center rounded-xl', toneBg[tone])}>
        <Icon className="size-5" />
      </span>
      <span className="text-[0.72rem] font-medium leading-tight text-foreground">{label}</span>
    </button>
  )
}

/* ------------------------------ Section -------------------------------- */
export function Section({
  title,
  action,
  children,
  className,
}: {
  title?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn('space-y-3', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between">
          {title ? (
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {title}
            </h2>
          ) : (
            <span />
          )}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

/* ------------------------------- Card ---------------------------------- */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-2xl border border-border bg-card p-4 shadow-sm', className)}>
      {children}
    </div>
  )
}

/* ----------------------------- List Tile ------------------------------- */
export function ListTile({
  title,
  subtitle,
  leading,
  trailing,
  onClick,
}: {
  title: string
  subtitle?: string
  leading?: ReactNode
  trailing?: ReactNode
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left shadow-sm transition-all active:bg-muted"
    >
      {leading}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{title}</p>
        {subtitle ? <p className="truncate text-xs text-muted-foreground">{subtitle}</p> : null}
      </div>
      {trailing ?? <ChevronRight className="size-4 shrink-0 text-muted-foreground" />}
    </button>
  )
}

/* --------------------------- Info Row (display) ------------------------ */
export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-right text-sm font-semibold text-foreground">{value}</span>
    </div>
  )
}

/* ------------------------------ Form fields ---------------------------- */
export function Field({
  label,
  placeholder,
  value,
  defaultValue,
  hint,
  readOnly,
  type = 'text',
}: {
  label: string
  placeholder?: string
  value?: string
  defaultValue?: string
  hint?: string
  readOnly?: boolean
  type?: string
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        value={value}
        readOnly={readOnly}
        className={cn(
          'h-12 w-full rounded-xl border border-input bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20',
          readOnly && 'bg-muted text-muted-foreground',
        )}
      />
      {hint ? <span className="mt-1 block text-xs text-muted-foreground">{hint}</span> : null}
    </label>
  )
}

export function SelectField({
  label,
  options,
  hint,
}: {
  label: string
  options: string[]
  hint?: string
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <select
        defaultValue=""
        className="h-12 w-full appearance-none rounded-xl border border-input bg-card px-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
      >
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {hint ? <span className="mt-1 block text-xs text-muted-foreground">{hint}</span> : null}
    </label>
  )
}

export function TextareaField({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <textarea
        rows={3}
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </label>
  )
}

/* ---------------------------- Search Bar ------------------------------- */
export function SearchBar({ placeholder = 'Search…' }: { placeholder?: string }) {
  return (
    <div className="flex h-12 items-center gap-2 rounded-xl border border-input bg-card px-4">
      <svg className="size-4 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        placeholder={placeholder}
        className="h-full flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
      />
    </div>
  )
}

/* ---------------------------- Filter Chips ----------------------------- */
export function FilterChips({ items }: { items: string[] }) {
  const [active, setActive] = useState(0)
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {items.map((item, i) => (
        <button
          key={item}
          type="button"
          onClick={() => setActive(i)}
          className={cn(
            'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
            active === i
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-card text-muted-foreground',
          )}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

/* --------------------------- Step Indicator ---------------------------- */
export function StepIndicator({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {steps.map((s, i) => (
        <div key={s} className="flex flex-1 flex-col items-center gap-1.5">
          <div className="flex w-full items-center">
            <span
              className={cn(
                'flex size-6 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold',
                i < current
                  ? 'bg-primary text-primary-foreground'
                  : i === current
                    ? 'bg-primary text-primary-foreground ring-4 ring-primary/20'
                    : 'bg-muted text-muted-foreground',
              )}
            >
              {i < current ? <Check className="size-3.5" /> : i + 1}
            </span>
          </div>
          <span
            className={cn(
              'text-center text-[0.6rem] leading-tight',
              i === current ? 'font-semibold text-foreground' : 'text-muted-foreground',
            )}
          >
            {s}
          </span>
        </div>
      ))}
    </div>
  )
}

/* --------------------------- Progress Bar ------------------------------ */
export function ProgressBar({ value, tone = 'primary' }: { value: number; tone?: Tone }) {
  const barColor: Record<Tone, string> = {
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    info: 'bg-info',
    destructive: 'bg-destructive',
    muted: 'bg-muted-foreground',
  }
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
      <div className={cn('h-full rounded-full transition-all', barColor[tone])} style={{ width: `${value}%` }} />
    </div>
  )
}

/* ---------------------------- GPS Widget ------------------------------- */
export function GpsWidget() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-accent/40 p-3">
      <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <MapPin className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">GPS Location Captured</p>
        <p className="truncate text-xs text-muted-foreground">34.1989° N, 72.0231° E · Accuracy 4m</p>
      </div>
      <StatusBadge tone="success">Locked</StatusBadge>
    </div>
  )
}

/* --------------------------- Upload Field ------------------------------ */
export function UploadField({
  label,
  variant = 'file',
}: {
  label: string
  variant?: 'file' | 'camera'
}) {
  const Icon = variant === 'camera' ? Camera : UploadCloud
  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <button
        type="button"
        className="flex w-full flex-col items-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-5 text-center transition-colors active:bg-primary/10"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <span className="text-sm font-medium text-foreground">
          {variant === 'camera' ? 'Open Camera' : 'Upload Document'}
        </span>
        <span className="text-xs text-muted-foreground">
          {variant === 'camera' ? 'Capture photo evidence' : 'JPG, PNG or PDF · Max 5MB'}
        </span>
      </button>
    </div>
  )
}

/* --------------------------- Sync Banner ------------------------------- */
export function SyncBanner({
  status = 'synced',
}: {
  status?: 'synced' | 'pending' | 'offline'
}) {
  const map = {
    synced: { tone: 'success' as Tone, icon: Check, text: 'All data synced', sub: 'Last sync 2 min ago' },
    pending: { tone: 'warning' as Tone, icon: Loader2, text: '5 entries pending sync', sub: 'Will sync when online' },
    offline: { tone: 'destructive' as Tone, icon: CircleAlert, text: 'You are offline', sub: 'Working in offline mode' },
  }
  const { tone, icon: Icon, text, sub } = map[status]
  return (
    <div className={cn('flex items-center gap-3 rounded-2xl p-3', toneBg[tone])}>
      <Icon className={cn('size-5 shrink-0', status === 'pending' && 'animate-spin')} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{text}</p>
        <p className="text-xs opacity-80">{sub}</p>
      </div>
    </div>
  )
}

export { toneBg }
export type { Tone }
