import type { LucideIcon } from 'lucide-react'
import { TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export type StatCardProps = {
  icon: LucideIcon
  /** Tailwind bg class untuk ikon, mis. "bg-indigo-500" */
  iconBg: string
  title: string
  value: string
  /** Persentase trend, mis. "12.5%" */
  trend: string
  /** Tailwind text class untuk sparkline */
  sparkline?: string
}

const StatCard = ({ icon: Icon, iconBg, title, value, trend, sparkline }: StatCardProps) => {
  return (
    <Card className="flex flex-row items-center gap-4 p-4">
      <div className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white', iconBg)}>
        <Icon size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{title}</p>
        <p className="mt-0.5 text-lg font-bold">{value}</p>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-emerald-600">
          <TrendingUp size={12} /> {trend}
        </p>
      </div>
      <svg viewBox="0 0 80 32" className={cn('h-8 w-20 shrink-0', sparkline)}>
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          points="0,24 12,18 24,22 36,12 48,16 60,8 72,12 80,4"
        />
      </svg>
    </Card>
  )
}

export const StatCardSkeleton = () => (
  <Card className="h-[96px] animate-pulse bg-muted/50" />
)

export default StatCard