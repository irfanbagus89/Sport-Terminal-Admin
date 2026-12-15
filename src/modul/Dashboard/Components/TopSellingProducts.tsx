import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { TopProduct } from '@/data/dashboard'

type Props = {
  products: TopProduct[]
  onViewAll?: () => void
}

const TopSellingProducts = ({ products, onViewAll }: Props) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm">Top Selling Products</CardTitle>
        <button
          type="button"
          onClick={onViewAll}
          className="text-xs text-primary hover:underline"
        >
          See all →
        </button>
      </CardHeader>
      <CardContent>
        {products.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">
            Belum ada produk terjual.
          </p>
        ) : (
          <ul className="space-y-3">
            {products.map((p, i) => (
              <li key={p.name} className="flex items-center gap-3">
                <span className="w-4 text-xs text-muted-foreground">{i + 1}</span>
                <img src={p.image} alt={p.name} className="h-9 w-9 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{p.name}</p>
                  <p className="text-[11px] text-muted-foreground">{p.price}</p>
                </div>
                <div className="w-20">
                  <div className="h-1.5 rounded-full bg-muted">
                    <div
                      className="h-1.5 rounded-full bg-primary"
                      style={{ width: `${p.percent}%` }}
                    />
                  </div>
                </div>
                <span className="w-16 text-right text-[11px] text-muted-foreground">
                  {p.sold} sold
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export default TopSellingProducts