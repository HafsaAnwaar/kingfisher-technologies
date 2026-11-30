import type { CSSProperties } from 'react'
import {
  Activity,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  CircleHelp,
  ClipboardCheck,
  CreditCard,
  FileText,
  Globe,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Package,
  PanelsTopLeft,
  Shapes,
  Truck,
  UserCog,
  Users,
  Wallet,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'
import { PLATFORM_MODULE_ICONS, type PlatformModuleIconDef } from './platform-module-icons'

export type NavIconDef = PlatformModuleIconDef

export const SOLUTION_ICONS: Record<string, NavIconDef> = {
  'freight-forwarders': { Icon: Package, color: '#FF751F' },
  'logistics-companies': { Icon: Globe, color: '#06B6D4' },
  'nvocc-operators': { Icon: Building2, color: '#9333EA' },
  'customs-brokers': { Icon: ClipboardCheck, color: '#0F766E' },
  'cfs-warehouse': { Icon: Warehouse, color: '#0D9488' },
  'importers-exporters': { Icon: Briefcase, color: '#CA8A04' },
  transporters: { Icon: Truck, color: '#F97316' },
  'courier-companies': { Icon: Package, color: '#E879F9' },
}

export const FEATURE_ICONS: Record<string, NavIconDef> = {
  operations: { Icon: LayoutDashboard, color: '#FF751F' },
  shipments: { Icon: Package, color: '#2DD4BF' },
  quotations: { Icon: MessageSquare, color: '#818CF8' },
  customers: { Icon: Users, color: '#E879F9' },
  vendors: { Icon: Truck, color: '#D97706' },
  documents: { Icon: FileText, color: '#FACC15' },
  finance: { Icon: Wallet, color: '#059669' },
  'business-intelligence': { Icon: BarChart3, color: '#DC2626' },
  'users-permissions': { Icon: UserCog, color: '#C026D3' },
  'activity-monitoring': { Icon: Activity, color: '#DC2626' },
}

export const COMPANY_ICONS: Record<string, NavIconDef> = {
  about: { Icon: Building2, color: '#06B6D4' },
  customers: { Icon: Users, color: '#E879F9' },
  pricing: { Icon: CreditCard, color: '#10B981' },
  careers: { Icon: Briefcase, color: '#CA8A04' },
  resources: { Icon: BookOpen, color: '#818CF8' },
  faq: { Icon: CircleHelp, color: '#64748B' },
  contact: { Icon: Mail, color: '#FF751F' },
  portals: { Icon: PanelsTopLeft, color: '#A78BFA' },
  features: { Icon: Shapes, color: '#84CC16' },
  solutions: { Icon: Globe, color: '#06B6D4' },
  platform: { Icon: Package, color: '#FF751F' },
}

function accentTint(color: string, alpha: number): string {
  const hex = color.replace('#', '')
  if (hex.length !== 6) return color
  const r = Number.parseInt(hex.slice(0, 2), 16)
  const g = Number.parseInt(hex.slice(2, 4), 16)
  const b = Number.parseInt(hex.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function NavMenuIcon({
  Icon,
  color,
  size = 14,
  className = 'lf-mega-icon',
}: {
  Icon: LucideIcon
  color: string
  size?: number
  className?: string
}) {
  const style = {
    color,
    background: accentTint(color, 0.18),
    borderColor: accentTint(color, 0.35),
  } as CSSProperties

  return (
    <span className={className} style={style} aria-hidden="true">
      <Icon size={size} strokeWidth={2.1} />
    </span>
  )
}

export function lookupNavIcon(
  map: Record<string, NavIconDef>,
  key: string,
): NavIconDef | undefined {
  return map[key] ?? PLATFORM_MODULE_ICONS[key]
}
