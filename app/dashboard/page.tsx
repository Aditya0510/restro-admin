'use client'

import { useOrders } from '@/contexts/orders-context'
import { Header } from '@/components/dashboard/header'
import { StatsCard } from '@/components/dashboard/stats-card'
import { RecentOrders } from '@/components/dashboard/recent-orders'
import { formatCurrency } from '@/lib/mock-data'
import { IndianRupee, ShoppingBag, Clock, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const { orders, activeOrders } = useOrders()
  
  // Calculate stats
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const todayOrders = orders.filter(
    order => new Date(order.createdAt) >= today
  )
  
  const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0)
  const averageOrderValue = todayOrders.length > 0 
    ? Math.round(todayRevenue / todayOrders.length) 
    : 0
  const unpaidCounterOrders = activeOrders.filter(
    order => order.paymentMethod === 'counter' && order.paymentStatus !== 'paid'
  ).length

  return (
    <>
      <Header 
        title="Dashboard" 
        subtitle={`Welcome back! Here&apos;s what&apos;s happening today.`}
      />
      
      <div className="flex-1 p-4 lg:p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Today&apos;s Revenue"
            value={formatCurrency(todayRevenue)}
            icon={IndianRupee}
            trend={{ value: 12, label: 'vs yesterday' }}
          />
          <StatsCard
            title="Total Orders"
            value={todayOrders.length}
            icon={ShoppingBag}
            trend={{ value: 8, label: 'vs yesterday' }}
          />
          <StatsCard
            title="Counter Pending"
            value={unpaidCounterOrders}
            icon={Clock}
          />
          <StatsCard
            title="Avg. Order Value"
            value={formatCurrency(averageOrderValue)}
            icon={TrendingUp}
            trend={{ value: 5, label: 'vs yesterday' }}
          />
        </div>

        {/* Recent Orders */}
        <RecentOrders />
      </div>
    </>
  )
}
