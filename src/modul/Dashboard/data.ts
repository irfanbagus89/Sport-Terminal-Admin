import { Wallet, ShoppingCart, Boxes, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type StatItem = {
  icon: LucideIcon
  iconBg: string
  title: string
  value: string
  trend: string
  sparkline: string
}

export type SalesPoint = {
  date: string
  thisPeriod: number
  lastPeriod: number
}

export type TopProduct = {
  name: string
  price: string
  percent: number
  sold: string
  image: string
}

export type OrderStatus = 'Paid' | 'Processing' | 'Shipped' | 'Completed' | 'Cancelled'

export type RecentOrder = {
  id: string
  total: string
  status: OrderStatus
  time: string
  image: string
}

export type StockItem = {
  name: string
  stock: number
  image: string
}

export type CategoryItem = {
  name: string
  percent: number
}

export type ActivityItem = {
  text: string
  time: string
}

export const DASHBOARD_STATS: StatItem[] = [
  { icon: Wallet,       iconBg: 'bg-indigo-500',  title: 'Total Revenue',   value: 'Rp 125.750.000', trend: '12.5%', sparkline: 'text-indigo-500' },
  { icon: ShoppingCart, iconBg: 'bg-blue-500',    title: 'Total Orders',    value: '1.248',          trend: '8.3%',  sparkline: 'text-blue-500' },
  { icon: Boxes,        iconBg: 'bg-emerald-500', title: 'Total Products',  value: '536',            trend: '2.1%',  sparkline: 'text-emerald-500' },
  { icon: Users,        iconBg: 'bg-amber-500',   title: 'Total Customers', value: '4.892',          trend: '10.7%', sparkline: 'text-amber-500' },
]

export const SALES_DATA: SalesPoint[] = [
  { date: 'Apr 1',  thisPeriod: 32, lastPeriod: 20 },
  { date: 'Apr 4',  thisPeriod: 28, lastPeriod: 18 },
  { date: 'Apr 8',  thisPeriod: 45, lastPeriod: 32 },
  { date: 'Apr 11', thisPeriod: 42, lastPeriod: 30 },
  { date: 'Apr 15', thisPeriod: 60, lastPeriod: 40 },
  { date: 'Apr 18', thisPeriod: 58, lastPeriod: 38 },
  { date: 'Apr 22', thisPeriod: 55, lastPeriod: 32 },
  { date: 'Apr 26', thisPeriod: 78, lastPeriod: 55 },
  { date: 'Apr 30', thisPeriod: 88, lastPeriod: 65 },
]

export const TOP_PRODUCTS: TopProduct[] = [
  { name: 'Nike Air Max 270',     price: 'Rp 2.499.000', percent: 95, sold: '1,248', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80' },
  { name: 'Adidas Ultraboost 22', price: 'Rp 2.799.000', percent: 72, sold: '952',   image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=80' },
  { name: 'Nike Dunk Low',        price: 'Rp 1.999.000', percent: 62, sold: '820',   image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=80' },
  { name: 'Converse Chuck 70',    price: 'Rp 1.499.000', percent: 50, sold: '650',   image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=80' },
  { name: 'New Balance 550',      price: 'Rp 1.899.000', percent: 40, sold: '542',   image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=80' },
]

export const RECENT_ORDERS: RecentOrder[] = [
  { id: '#ORD-20250430-001', total: 'Rp 2.499.000', status: 'Paid',       time: '2m ago',  image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60' },
  { id: '#ORD-20250430-002', total: 'Rp 1.799.000', status: 'Processing', time: '5m ago',  image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=60' },
  { id: '#ORD-20250430-003', total: 'Rp 3.199.000', status: 'Shipped',    time: '10m ago', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=60' },
  { id: '#ORD-20250430-004', total: 'Rp 1.299.000', status: 'Completed',  time: '15m ago', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=60' },
  { id: '#ORD-20250430-005', total: 'Rp 999.000',   status: 'Cancelled',  time: '20m ago', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=60' },
]

export const STOCK_ITEMS: StockItem[] = [
  { name: 'Nike Air Max 270', stock: 3, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60' },
  { name: 'Adidas Samba OG',  stock: 5, image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=60' },
  { name: 'New Balance 550',  stock: 7, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=60' },
]

export const CATEGORIES: CategoryItem[] = [
  { name: 'Running',    percent: 35 },
  { name: 'Lifestyle',  percent: 28 },
  { name: 'Basketball', percent: 22 },
  { name: 'Training',   percent: 15 },
]

export const ACTIVITIES: ActivityItem[] = [
  { text: 'New order #ORD-20250430-001',            time: '2 minutes ago' },
  { text: 'Product "Nike Air Max 270" updated',       time: '5 minutes ago' },
  { text: 'Stock adjustment for "Adidas Samba OG"',   time: '10 minutes ago' },
  { text: 'New customer registered: John Doe',       time: '15 minutes ago' },
]