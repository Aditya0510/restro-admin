'use client'

import { useState } from 'react'
import { useOrders } from '@/contexts/orders-context'
import { Header } from '@/components/dashboard/header'
import { OrderCard } from '@/components/dashboard/order-card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { ClipboardList } from 'lucide-react'
import type { OrderStatus } from '@/lib/types'

type FilterStatus = 'all' | OrderStatus | 'unpaid'

export default function OrdersPage() {
  const { orders } = useOrders()
  const [filter, setFilter] = useState<FilterStatus>('all')
  
  const activeOrders = orders.filter(o => o.status !== 'completed')
  
  const filteredOrders = filter === 'all'
    ? activeOrders
    : filter === 'unpaid'
      ? activeOrders.filter(order => order.paymentMethod === 'counter' && order.paymentStatus !== 'paid')
      : activeOrders.filter(order => order.status === filter)

  const counts = {
    all: activeOrders.length,
    pending: activeOrders.filter(o => o.status === 'pending').length,
    preparing: activeOrders.filter(o => o.status === 'preparing').length,
    ready: activeOrders.filter(o => o.status === 'ready').length,
    unpaid: activeOrders.filter(o => o.paymentMethod === 'counter' && o.paymentStatus !== 'paid').length,
  }

  return (
    <>
      <Header 
        title="Live Orders" 
        subtitle={`${counts.all} active order${counts.all !== 1 ? 's' : ''}`}
      />
      
      <div className="flex-1 p-4 lg:p-6 space-y-4">
        {/* Filters */}
        <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterStatus)}>
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all" className="gap-1.5">
              All
              <span className="hidden sm:inline text-xs opacity-60">({counts.all})</span>
            </TabsTrigger>
            <TabsTrigger value="pending" className="gap-1.5">
              Pending
              <span className="hidden sm:inline text-xs opacity-60">({counts.pending})</span>
            </TabsTrigger>
            <TabsTrigger value="preparing" className="gap-1.5">
              Preparing
              <span className="hidden sm:inline text-xs opacity-60">({counts.preparing})</span>
            </TabsTrigger>
            <TabsTrigger value="ready" className="gap-1.5">
              Ready
              <span className="hidden sm:inline text-xs opacity-60">({counts.ready})</span>
            </TabsTrigger>
            <TabsTrigger value="unpaid" className="gap-1.5">
              Unpaid
              <span className="hidden sm:inline text-xs opacity-60">({counts.unpaid})</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Orders Grid */}
        {filteredOrders.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ClipboardList className="size-5" />
              </EmptyMedia>
              <EmptyTitle>No orders</EmptyTitle>
              <EmptyDescription>
                {filter === 'all'
                  ? 'New orders will appear here in real-time'
                  : `No ${filter} orders at the moment`}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredOrders
              .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
              .map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
          </div>
        )}
      </div>
    </>
  )
}
