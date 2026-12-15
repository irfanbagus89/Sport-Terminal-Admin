import { AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import type { StockItem } from '@/data/dashboard'

type Props = {
  items: StockItem[]
  lowStockCount?: number
  onViewDetails?: () => void
  onViewAll?: () => void
}

const StockAlert = ({
  items,
  lowStockCount = 12,
  onViewDetails,
  onViewAll,
}: Props) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm">Stock Alert</CardTitle>
        <button
          type="button"
          onClick={onViewAll}
          className="text-xs text-primary hover:underline"
        >
          See all →
        </button>
      </CardHeader>
      <CardContent className="space-y-3">
        <Alert>
          <AlertTriangle />
          <AlertTitle>{lowStockCount} Products</AlertTitle>
          <AlertDescription>are running low on stock</AlertDescription>
          <div className="mt-2">
            <Button size="sm" variant="destructive" onClick={onViewDetails}>
              View Details
            </Button>
          </div>
        </Alert>

        {items.length > 0 && (
          <ul className="space-y-2">
            {items.map((it) => (
              <li key={it.name} className="flex items-center gap-2">
                <img src={it.image} alt="" className="h-8 w-8 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="text-xs font-medium">{it.name}</p>
                  <p className="text-[11px] text-destructive">Stok: {it.stock} pcs</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export default StockAlert