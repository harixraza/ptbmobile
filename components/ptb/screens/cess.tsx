'use client'

import { useNav } from '@/lib/ptb-navigation'
import { AppBar, ScreenBody, BottomActionBar, BottomNav, Fab } from '@/components/ptb/shell'
import {
  KpiCard,
  ActionTile,
  Section,
  Card,
  ListTile,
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
  ProgressBar,
  FilterChips,
} from '@/components/ptb/primitives'
import { CESS_KPIS, DEPOSITORS, TOBACCO_TYPES } from '@/lib/ptb-data'
import {
  MapPinPlus,
  Receipt,
  FileUp,
  FileBarChart,
  Building2,
  CircleAlert,
} from 'lucide-react'

const STEPS = ['Point', 'Entry', 'Calculate', 'Balance', 'Summary']

const statusTone: Record<string, 'success' | 'warning' | 'destructive'> = {
  Cleared: 'success',
  Partial: 'warning',
  Overdue: 'destructive',
}

/* ------------------------------ Dashboard ------------------------------ */
export function CessDashboard() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Cess Contractor" subtitle="Collection Dashboard" />
      <ScreenBody className="pb-4">
        <div className="mb-4">
          <SyncBanner status="synced" />
        </div>
        <Section title="Overview" className="mb-5">
          <div className="grid grid-cols-2 gap-3">
            {CESS_KPIS.map((k) => (
              <KpiCard key={k.label} {...k} />
            ))}
          </div>
        </Section>

        <Section title="Monthly Collection Progress" className="mb-5">
          <Card className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Rs. 8.9M of Rs. 12M target</span>
              <span className="font-bold text-primary">74%</span>
            </div>
            <ProgressBar value={74} tone="primary" />
          </Card>
        </Section>

        <Section title="Quick Actions" className="mb-5">
          <div className="grid grid-cols-4 gap-3">
            <ActionTile label="Collection Pt." icon={MapPinPlus} onClick={() => navigate('c-point')} />
            <ActionTile label="Cess Entry" icon={Receipt} tone="info" onClick={() => navigate('c-entry')} />
            <ActionTile label="Deposit Slip" icon={FileUp} tone="success" onClick={() => navigate('c-calc')} />
            <ActionTile label="Summary" icon={FileBarChart} tone="warning" onClick={() => navigate('c-summary')} />
          </div>
        </Section>

        <Section title="Depositors">
          <div className="space-y-2.5">
            {DEPOSITORS.slice(0, 3).map((d) => (
              <ListTile
                key={d.id}
                title={d.name}
                subtitle={`${d.id} · ${d.type}`}
                leading={
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Building2 className="size-5" />
                  </span>
                }
                trailing={<StatusBadge tone={statusTone[d.status]}>{d.status}</StatusBadge>}
                onClick={() => navigate('c-balance')}
              />
            ))}
          </div>
        </Section>
      </ScreenBody>
      <Fab icon={Receipt} onClick={() => navigate('c-entry')} />
      <BottomNav active="home" />
    </div>
  )
}

/* ----------------------- Collection Point Registration ----------------- */
export function CollectionPointRegistration() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Collection Point" subtitle="Step 1 of 5 · Registration" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={0} />
        <Card className="space-y-4">
          <Field label="Contractor" defaultValue="North Zone Cess (Pvt) Ltd" readOnly />
          <Field label="Collection Point Code" defaultValue="CP-KPK-2026-031" readOnly hint="Auto-generated" />
          <Field label="Address" placeholder="Street / area address" />
          <div className="grid grid-cols-2 gap-3">
            <SelectField label="District" options={['Mardan', 'Swabi', 'Charsadda', 'Nowshera']} />
            <SelectField label="Tehsil" options={['Takht Bhai', 'Katlang', 'Rustam', 'Shergarh']} />
          </div>
          <GpsWidget />
          <Field label="Incharge Name" placeholder="Full name" />
          <Field label="Mobile Number" placeholder="+92 3XX XXXXXXX" type="tel" />
        </Card>
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton onClick={() => navigate('c-entry')}>Save & Continue</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* ---------------------- Depositor Selection & Cess Entry --------------- */
export function CessEntry() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Cess Entry" subtitle="Step 2 of 5 · Depositor" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={1} />
        <Card className="space-y-4">
          <SelectField label="Depositor" options={DEPOSITORS.map((d) => d.name)} />
          <SelectField label="Depositor Type" options={['Trader', 'Company', 'Cooperative', 'Individual']} />
          <SelectField label="Tobacco Type" options={TOBACCO_TYPES} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Quantity" placeholder="0" type="number" />
            <SelectField label="Unit" options={['Kg', 'Maund (40kg)', 'Ton']} />
          </div>
          <div className="rounded-xl bg-accent/50 p-3 text-sm text-accent-foreground">
            Unit conversion: 1 Maund = 40 Kg. Quantities are auto-normalised to Kg for cess calculation.
          </div>
        </Card>
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton onClick={() => navigate('c-calc')}>Calculate Cess</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* --------------------------- Auto Cess Calculation --------------------- */
export function CessCalculation() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Cess Calculation" subtitle="Step 3 of 5 · Auto" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={2} />
        <div className="grid grid-cols-2 gap-3">
          <KpiCard label="PTB Rate" value="Rs. 5.00/kg" tone="info" />
          <KpiCard label="Quantity" value="12,400 kg" tone="primary" />
        </div>
        <Card className="bg-primary text-primary-foreground">
          <p className="text-xs text-primary-foreground/80">Auto Calculated Cess</p>
          <p className="mt-1 text-3xl font-bold">Rs. 62,000</p>
          <p className="mt-1 text-xs text-primary-foreground/80">12,400 kg × Rs. 5.00/kg</p>
        </Card>
        <UploadField label="Deposit Slip Upload" variant="camera" />
        <UploadField label="Supporting Documents" variant="file" />
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton onClick={() => navigate('c-balance')}>Continue</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* --------------------------- Outstanding Balance ----------------------- */
export function OutstandingBalance() {
  const { navigate } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Outstanding Balance" subtitle="Step 4 of 5" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={3} />
        <Card className="divide-y divide-border">
          <InfoRow label="Total Payable" value="Rs. 1,105,000" />
          <InfoRow label="Paid Amount" value="Rs. 820,000" />
          <div className="flex items-center justify-between py-2.5">
            <span className="text-sm text-muted-foreground">Remaining Balance</span>
            <span className="text-right text-sm font-bold text-destructive">Rs. 285,000</span>
          </div>
        </Card>

        <div className="flex items-center gap-3 rounded-2xl bg-warning/15 p-3 text-warning">
          <CircleAlert className="size-5 shrink-0" />
          <p className="text-sm font-medium">3 depositors are overdue and require follow-up.</p>
        </div>

        <Section title="Overdue Depositors">
          <div className="space-y-2.5">
            {DEPOSITORS.filter((d) => d.status !== 'Cleared').map((d) => (
              <Card key={d.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">{d.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Paid {d.paid} of {d.payable}
                  </p>
                </div>
                <StatusBadge tone={statusTone[d.status]}>{d.status}</StatusBadge>
              </Card>
            ))}
          </div>
        </Section>
      </ScreenBody>
      <BottomActionBar>
        <PrimaryButton onClick={() => navigate('c-summary')}>View Daily Summary</PrimaryButton>
      </BottomActionBar>
    </div>
  )
}

/* ----------------------------- Daily Summary --------------------------- */
export function CessSummary() {
  const { showSuccess } = useNav()
  return (
    <div className="flex h-full flex-col bg-background">
      <AppBar title="Daily Summary" subtitle="Step 5 of 5 · Review" />
      <ScreenBody className="space-y-4">
        <StepIndicator steps={STEPS} current={4} />
        <FilterChips items={['Today', 'This Week', 'This Month']} />
        <Card>
          <p className="text-xs text-muted-foreground">Total Collection Today</p>
          <p className="text-2xl font-bold text-foreground">Rs. 342,500</p>
        </Card>
        <Section title="Depositor-wise Breakdown">
          <Card className="divide-y divide-border p-0">
            {DEPOSITORS.map((d) => (
              <div key={d.id} className="flex items-center justify-between p-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{d.paid}</p>
                  <StatusBadge tone={statusTone[d.status]}>{d.status}</StatusBadge>
                </div>
              </div>
            ))}
          </Card>
        </Section>
        <Card className="divide-y divide-border">
          <InfoRow label="Pending Balances" value="Rs. 285,000" />
          <InfoRow label="Monthly Collection" value="Rs. 8,912,400" />
        </Card>
      </ScreenBody>
      <BottomActionBar>
        <div className="space-y-3">
          <PrimaryButton
            onClick={() =>
              showSuccess({
                title: 'Collection Submitted',
                message: "Today's cess collection summary has been submitted to PTB successfully.",
                returnTo: 'c-dashboard',
              })
            }
          >
            Submit Collection
          </PrimaryButton>
          <SecondaryButton>Export PDF</SecondaryButton>
        </div>
      </BottomActionBar>
    </div>
  )
}
