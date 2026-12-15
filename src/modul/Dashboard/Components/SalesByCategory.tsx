import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { CategoryItem } from '../data'

const COLORS = ['#6366f1', '#f59e0b', '#f97316', '#14b8a6']

type Props = {
  categories: CategoryItem[]
  totalLabel?: string
}

const SalesByCategory = ({ categories, totalLabel = 'Rp 125.7M' }: Props) => {
  const total = categories.reduce((s, c) => s + c.percent, 0) || 1

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Sales by Category</CardTitle>
      </CardHeader>
      <CardContent>
        {categories.length === 0 ? (
          <p className="py-12 text-center text-xs text-muted-foreground">
            Belum ada data kategori.
          </p>
        ) : (
          <div className="flex items-center gap-6">
            <div className="relative h-36 w-36 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categories}
                    dataKey="percent"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {categories.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: '1px solid #e2e8f0',
                      fontSize: 12,
                    }}
                    formatter={(value) => `${value}%`}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-sm font-bold">{totalLabel}</p>
                <p className="text-[10px] text-muted-foreground">Total Sales</p>
              </div>
            </div>

            <ul className="flex-1 space-y-2">
              {categories.map((c, i) => (
                <li key={c.name} className="flex items-center gap-2 text-xs">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: COLORS[i % COLORS.length] }}
                  />
                  <span className="flex-1">{c.name}</span>
                  <span className="font-medium">
                    {Math.round((c.percent / total) * 100)}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default SalesByCategory