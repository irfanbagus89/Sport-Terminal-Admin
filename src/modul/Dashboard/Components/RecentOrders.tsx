import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { OrderStatus, RecentOrder } from '@/data/dashboard'

const STATUS_VARIANT: Record<
  OrderStatus,
  'default' | 'secondary' | 'destructive' | 'outline'
> = {
  Paid: 'secondary',
  Processing: 'outline',
  Shipped: 'default',
  Completed: 'secondary',
  Cancelled: 'destructive',
}

type Props = {
  orders: RecentOrder[]
  onViewAll?: () => void
}

const RecentOrders = ({ orders, onViewAll }: Props) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm">Recent Orders</CardTitle>
        <button
          type="button"
          onClick={onViewAll}
          className="text-xs text-primary hover:underline"
        >
          See all →
        </button>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">
            Belum ada pesanan.
          </p>
        ) : (
          <ul className="space-y-3">
            {orders.map((o) => (
              <li key={o.id} className="flex items-center gap-3">
                <img src={o.image} alt="" className="h-9 w-9 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{o.id}</p>
                  <p className="text-[11px] text-muted-foreground">{o.total}</p>
                </div>
                <Badge variant={STATUS_VARIANT[o.status]}>{o.status}</Badge>
                <span className="w-12 text-right text-[11px] text-muted-foreground">
                  {o.time}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export default RecentOrders