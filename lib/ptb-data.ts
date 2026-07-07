// Realistic dummy data for the PTB enterprise application (UI-only).

export type Role = 'purchaser' | 'cess' | 'glt'

export const ROLES: {
  id: Role
  title: string
  subtitle: string
}[] = [
  {
    id: 'purchaser',
    title: 'Purchaser',
    subtitle: 'Tobacco procurement & grower management',
  },
  {
    id: 'cess',
    title: 'Cess Contractor',
    subtitle: 'Cess collection & deposit management',
  },
  {
    id: 'glt',
    title: 'GLT & Cigarette Manufacturer',
    subtitle: 'Stock, processing & export reporting',
  },
]

export const CURRENT_USER = {
  name: 'Muhammad Asif Khan',
  designation: 'Field Procurement Officer',
  employeeId: 'PTB-FO-20481',
  cnic: '17301-1234567-8',
  mobile: '+92 300 1234567',
  district: 'Mardan',
  email: 'asif.khan@ptb.gov.pk',
}

// ---- Purchaser dummy data ----
export const PURCHASER_KPIS = [
  { label: "Today's Procurement", value: '4,820 kg', trend: '+12%', tone: 'primary' as const },
  { label: 'Total Growers', value: '312', trend: '+8', tone: 'info' as const },
  { label: 'Total Quantity Purchased', value: '186,400 kg', trend: '+3.4%', tone: 'success' as const },
  { label: 'Pending Submission', value: '5', trend: 'Action', tone: 'warning' as const },
]

export const GROWERS = [
  { id: 'GRW-1042', name: 'Gul Rahman', cnic: '17301-9988776-5', mobile: '+92 301 4455667', village: 'Rustam' },
  { id: 'GRW-1043', name: 'Sardar Ali', cnic: '17301-1122334-1', mobile: '+92 333 7788990', village: 'Katlang' },
  { id: 'GRW-1044', name: 'Noor Muhammad', cnic: '17301-5566778-9', mobile: '+92 345 2233445', village: 'Takht Bhai' },
  { id: 'GRW-1045', name: 'Fazal Karim', cnic: '17301-3344556-2', mobile: '+92 302 6677889', village: 'Shergarh' },
]

export const TOBACCO_TYPES = ['Flue Cured Virginia (FCV)', 'Burley', 'Dark Air Cured', 'White Patta']

export const GRADE_ROWS = [
  { grade: 'Grade A', qty: '1,240 kg', price: 'Rs. 485/kg', bales: 21, rejection: '—' },
  { grade: 'Grade B', qty: '980 kg', price: 'Rs. 420/kg', bales: 17, rejection: '—' },
  { grade: 'Grade C', qty: '640 kg', price: 'Rs. 360/kg', bales: 11, rejection: 'Moisture' },
  { grade: 'Reject', qty: '120 kg', price: 'Rs. 0/kg', bales: 2, rejection: 'Damaged leaf' },
]

// ---- Cess dummy data ----
export const CESS_KPIS = [
  { label: "Today's Collection", value: 'Rs. 342,500', trend: '+9%', tone: 'primary' as const },
  { label: 'Pending Depositors', value: '18', trend: 'Review', tone: 'warning' as const },
  { label: 'Outstanding Balance', value: 'Rs. 1.24M', trend: '-4%', tone: 'info' as const },
  { label: 'Collection Progress', value: '74%', trend: 'On track', tone: 'success' as const },
]

export const DEPOSITORS = [
  { id: 'DEP-3301', name: 'Khyber Tobacco Traders', type: 'Trader', payable: 'Rs. 220,000', paid: 'Rs. 160,000', status: 'Partial' },
  { id: 'DEP-3302', name: 'Frontier Leaf Company', type: 'Company', payable: 'Rs. 480,000', paid: 'Rs. 480,000', status: 'Cleared' },
  { id: 'DEP-3303', name: 'Swabi Growers Union', type: 'Cooperative', payable: 'Rs. 95,000', paid: 'Rs. 0', status: 'Overdue' },
  { id: 'DEP-3304', name: 'Charsadda Tobacco Co.', type: 'Company', payable: 'Rs. 310,000', paid: 'Rs. 180,000', status: 'Partial' },
]

// ---- GLT dummy data ----
export const GLT_KPIS = [
  { label: 'Opening Stock', value: '52,000 kg', trend: 'Apr', tone: 'info' as const },
  { label: 'Current Stock', value: '38,400 kg', trend: 'Live', tone: 'primary' as const },
  { label: 'Processing', value: '9,200 kg', trend: 'Active', tone: 'warning' as const },
  { label: 'Exports', value: '14,600 kg', trend: '+6%', tone: 'success' as const },
  { label: 'Closing Stock', value: '28,800 kg', trend: 'Est.', tone: 'info' as const },
  { label: 'Pending Reports', value: '2', trend: 'Due', tone: 'warning' as const },
]

export const NOTIFICATIONS = [
  { id: 1, title: 'Procurement submission due', body: 'Daily summary for Depot MRD-014 must be submitted before 6:00 PM.', time: '10 min ago', unread: true, type: 'warning' as const },
  { id: 2, title: 'Sync completed', body: '12 procurement entries synced successfully to PTB servers.', time: '1 hr ago', unread: true, type: 'success' as const },
  { id: 3, title: 'New PTB cess rate published', body: 'Updated cess rate effective from 1 July 2026 is now available.', time: '3 hrs ago', unread: false, type: 'info' as const },
  { id: 4, title: 'Grower agreement verified', body: 'Agreement AGR-2048 for Gul Rahman has been approved.', time: 'Yesterday', unread: false, type: 'success' as const },
]
