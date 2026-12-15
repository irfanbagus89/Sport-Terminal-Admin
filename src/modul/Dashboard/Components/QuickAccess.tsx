import {
  PlusCircle,
  ClipboardList,
  Users,
  Megaphone,
  BarChart3,
  Boxes,
  Edit,
  Settings,
  HelpCircle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export type QuickAccessItem = {
  label: string
  icon: LucideIcon
  onClick?: () => void
}

const DEFAULT_ACTIONS: QuickAccessItem[] = [
  { label: 'Add Product', icon: PlusCircle },
  { label: 'Manage Orders', icon: ClipboardList },
  { label: 'Manage Customers', icon: Users },
  { label: 'Create Promotion', icon: Megaphone },
  { label: 'View Reports', icon: BarChart3 },
  { label: 'Manage Inventory', icon: Boxes },
  { label: 'Edit Content', icon: Edit },
  { label: 'Manage Users', icon: Users },
  { label: 'System Settings', icon: Settings },
  { label: 'Customer Support', icon: HelpCircle },
]

type Props = {
  items?: QuickAccessItem[]
}

const QuickAccess = ({ items = DEFAULT_ACTIONS }: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Quick Access</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">
            Belum ada aksi cepat.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {items.map(({ label, icon: Icon, onClick }) => (
              <Button
                key={label}
                variant="outline"
                onClick={onClick}
                className="justify-start gap-2 text-xs"
              >
                <Icon size={14} className="text-primary" />
                <span className="truncate">{label}</span>
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default QuickAccess