'use client'

import { useNav } from '@/lib/ptb-navigation'
import { AppBar, ScreenBody, BottomActionBar, BottomNav } from '@/components/ptb/shell'
import {
  KpiCard,
  ActionTile,
  Section,
  Card,
  Field,
  SelectField,
  StepIndicator,
  PrimaryButton,
  SecondaryButton,
  UploadField,
  GpsWidget,
  SyncBanner,
  InfoRow,
  StatusBadge,
} from '@/components/ptb/primitives'
import { GLT_KPIS } from '@/lib/ptb-data'
import { cn } from '@/lib/utils'
import {
  Building,
  Boxes,
  Cog,
  Ship,
  FileBarChart,
  Leaf,
  Cigarette,
  ChevronRight,
} from 'lucide-react'

const STEPS = ['Facility', 'Module', 'Stock', 'Process', 'Export', 'Submit']

/* ------------------------------ Dashboard ------------------------------ */
export function GltDashboard() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="GLT & Manufacturer" subtitle="Stock & Reporting Dashboard" />
      <ScreenBody className="pb-4">
        <div className="mb-4">
          <SyncBanner status="synced" />
        </div>
        <Section title="Stock Overview" className="mb-5">
          <div className="grid grid-cols-2 gap-3">
            {GLT_KPIS.map((k) => (
              <KpiCard key={k.label} {...k} />
            ))}
          </div>
        </Section>

        <Section title="Quick Actions">
          <div className="grid grid-cols-4 gap-3">
            <ActionTile label="Facility" icon={Building} onClick={() => navigate('g-facility')} />
            <ActionTile label="Stock Entry" icon={Boxes} tone="info" onClick={() => navigate('g-stock')} />
            <ActionTile label="Processing" icon={Cog} tone="warning" onClick={() => navigate('g-processing')} />
            <ActionTile label="Export" icon={Ship} tone="success" onClick={() => navigate('g-export')} />
          </div>
          <div className="mt-3">
            <ActionTile label="Reports" icon={FileBarChart} onClick={() => navigate('g-summary')} />
          </div>
        </Section>
      </ScreenBody>
      <BottomNav active="home" />
    </div>
  )
}

/* -------------------------- Facility Registration ---------------------- */
export function FacilityRegistration() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Facility Registration" subtitle="Step 1 of 6" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={0} />
        <Card className="space-y-4">
          <Field label="Facility Name" placeholder="e.g. Frontier GLT Plant" />
          <SelectField label="Facility Type" options={['GLT Processing', 'Cigarette Manufacturing', 'Integrated Unit']} />
          <Field label="Address" placeholder="Facility address" />
          <div className="grid grid-cols-2 gap-3">
            <SelectField label="District" options={['Mardan', 'Swabi', 'Nowshera', 'Peshawar']} />
            <SelectField label="Tehsil" options={['Takht Bhai', 'Katlang', 'Risalpur', 'Pabbi']} />
          </div>
          <GpsWidget />
          <Field label="Representative Name" placeholder="Full name" />
          <Field label="Annual Tobacco Requirement (kg)" placeholder="e.g. 480,000" type="number" />
        </Card>
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton onClick={() => navigate('g-module')}>Save & Continue</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* ---------------------------- Module Selection ------------------------- */
export function GltModuleSelection() {
  const { navigate } = useNav()
  const options = [
    { title: 'GLT Operations', desc: 'Green leaf threshing, stock & processing', icon: Leaf, tone: 'primary' as const },
    { title: 'Cigarette Manufacturer', desc: 'Production, dispatch & export reporting', icon: Cigarette, tone: 'info' as const },
  ]
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Module Selection" subtitle="Step 2 of 6" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={1} />
        <p className="text-sm text-muted-foreground">Select the operation type you are reporting for.</p>
        <div className="space-y-3">
          {options.map((o) => (
            <button
              key={o.title}
              type="button"
              onClick={() => navigate('g-stock')}
              className="flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-4 text-left shadow-sm transition-all active:bg-muted"
            >
              <span
                className={cn(
                  'flex size-14 items-center justify-center rounded-2xl',
                  o.tone === 'primary' ? 'bg-primary/10 text-primary' : 'bg-info/10 text-info',
                )}
              >
                <o.icon className="size-7" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-foreground">{o.title}</p>
                <p className="text-xs text-muted-foreground text-pretty">{o.desc}</p>
              </div>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
            </button>
          ))}
        </div>
      </ScreenBody>
    </div>
  )
}

/* ---------------------- Stock & Procurement Reporting ------------------ */
export function StockReporting() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Stock Reporting" subtitle="Step 3 of 6 · Procurement" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={2} />
        <Card className="space-y-4">
          <Field label="Opening Stock (kg)" defaultValue="52,000" readOnly hint="Carried from previous period" />
          <Field label="Tobacco Received (kg)" placeholder="0" type="number" />
          <Field label="Tobacco Imported (kg)" placeholder="0" type="number" />
          <UploadField label="Procurement Records" variant="file" />
        </Card>
        <Card className="divide-y divide-border">
          <InfoRow label="Total Available Stock" value="61,200 kg" />
          <InfoRow label="Local vs Imported" value="88% / 12%" />
        </Card>
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton onClick={() => navigate('g-processing')}>Continue to Processing</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* -------------------------- Processing & Operations -------------------- */
export function ProcessingOperations() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Processing" subtitle="Step 4 of 6 · Operations" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={3} />
        <Card className="space-y-4">
          <Field label="Processed Quantity (kg)" placeholder="0" type="number" defaultValue="9,200" />
          <Field label="Waste Generated (kg)" placeholder="0" type="number" defaultValue="640" />
          <Field label="Dispatch Quantity (kg)" placeholder="0" type="number" defaultValue="8,100" />
          <Field label="Tobacco Used (kg)" placeholder="0" type="number" defaultValue="9,840" />
        </Card>
        <div className="grid grid-cols-2 gap-3">
          <KpiCard label="Yield Rate" value="93.5%" tone="success" />
          <KpiCard label="Waste Rate" value="6.5%" tone="warning" />
        </div>
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton onClick={() => navigate('g-export')}>Continue to Export</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* --------------------- Export & Closing Stock -------------------------- */
export function ExportClosing() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Export & Closing" subtitle="Step 5 of 6" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={4} />
        <Card className="space-y-4">
          <Field label="Export Quantity (kg)" placeholder="0" type="number" defaultValue="14,600" />
          <UploadField label="Shipment Record" variant="file" />
          <Field label="Closing Stock (kg)" defaultValue="28,800" readOnly hint="Auto-calculated" />
        </Card>
        <Section title="Audit Trail">
          <Card className="divide-y divide-border p-0">
            {[
              { t: 'Stock received', d: '09:12 AM · +9,200 kg', tone: 'success' as const },
              { t: 'Processing logged', d: '11:40 AM · 9,840 kg used', tone: 'info' as const },
              { t: 'Export shipment', d: '02:15 PM · 14,600 kg', tone: 'primary' as const },
            ].map((e) => (
              <div key={e.t} className="flex items-center justify-between p-3.5">
                <div>
                  <p className="text-sm font-semibold text-foreground">{e.t}</p>
                  <p className="text-xs text-muted-foreground">{e.d}</p>
                </div>
                <StatusBadge tone={e.tone}>Logged</StatusBadge>
              </div>
            ))}
          </Card>
        </Section>
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton onClick={() => navigate('g-summary')}>Review & Submit</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* ------------------------- Summary & Submission ------------------------ */
export function GltSummary() {
  const { showSuccess } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Summary & Submission" subtitle="Step 6 of 6 · Audit Ready" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={5} />
        <Card>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">Reporting Summary</p>
            <StatusBadge tone="success">Validated</StatusBadge>
          </div>
        </Card>
        <Card className="divide-y divide-border">
          <InfoRow label="Opening Stock" value="52,000 kg" />
          <InfoRow label="Received + Imported" value="9,200 kg" />
          <InfoRow label="Processed" value="9,200 kg" />
          <InfoRow label="Exported" value="14,600 kg" />
          <InfoRow label="Closing Stock" value="28,800 kg" />
        </Card>
        <div className="rounded-2xl bg-success/10 p-4 text-success">
          <p className="text-sm font-semibold">Audit Ready Report</p>
          <p className="text-xs opacity-90">
            All entries validated against PTB reporting standards. Ready for final submission.
          </p>
        </div>
      </ScreenBody>
      <BottomActionBar>
        <div className="space-y-3">
          <PrimaryButton
            onClick={() =>
              showSuccess({
                title: 'Report Submitted',
                message: 'Your GLT & manufacturing report has been submitted to PTB and is audit ready.',
                returnTo: 'g-dashboard',
              })
            }
          >
            Final Submission
          </PrimaryButton>
          <SecondaryButton>Download Audit Report</SecondaryButton>
        </div>
      </BottomActionBar>
    </div>
  )
}
