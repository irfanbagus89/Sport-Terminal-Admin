import { useEffect, useState } from 'react'
import { Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import StatCard, { StatCardSkeleton } from './Components/StatCard'
import SalesChart from './Components/SalesChart'
import TopSellingProducts from './Components/TopSellingProducts'
import RecentOrders from './Components/RecentOrders'
import StockAlert from './Components/StockAlert'
import SalesByCategory from './Components/SalesByCategory'
import SpecialSaleBanner from './Components/SpecialSaleBanner'
import QuickAccess from './Components/QuickAccess'
import ActivityLog from './Components/ActivityLog'

import {
  DASHBOARD_STATS,
  SALES_DATA,
  TOP_PRODUCTS,
  RECENT_ORDERS,
  STOCK_ITEMS,
  CATEGORIES,
  ACTIVITIES,
} from './data'

const DashboardPage = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back, Admin! Here's what's happening with your store today.
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Calendar size={14} /> Last 30 Days
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
          : DASHBOARD_STATS.map((s) => <StatCard key={s.title} {...s} />)}
      </div>

      {/* Chart + Top Products + Recent Orders */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SalesChart data={SALES_DATA} />
        </div>
        <div className="lg:col-span-4">
          <TopSellingProducts products={TOP_PRODUCTS} />
        </div>
        <div className="lg:col-span-3">
          <RecentOrders orders={RECENT_ORDERS} />
        </div>
      </div>

      {/* Stock + Category + Banner */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <StockAlert items={STOCK_ITEMS} />
        </div>
        <div className="lg:col-span-4">
          <SalesByCategory categories={CATEGORIES} />
        </div>
        <div className="lg:col-span-5">
          <SpecialSaleBanner />
        </div>
      </div>

      {/* Quick Access + Activity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <QuickAccess />
        </div>
        <div className="lg:col-span-4">
          <ActivityLog activities={ACTIVITIES} />
        </div>
      </div>
    </div>
  )
}

export default DashboardPage