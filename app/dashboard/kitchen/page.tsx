'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useOrders } from '@/contexts/orders-context'
import { KitchenCard } from '@/components/dashboard/kitchen-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Maximize2, Minimize2, ChefHat } from 'lucide-react'

export default function KitchenPage() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const { orders } = useOrders()
  
  const activeOrders = orders.filter(o => o.status !== 'completed' && o.paymentStatus === 'paid')
    .sort((a, b) => {
      // Priority: pending > preparing > ready
      const priority = { pending: 0, preparing: 1, ready: 2 }
      const priorityDiff = priority[a.status as keyof typeof priority] - priority[b.status as keyof typeof priority]
      if (priorityDiff !== 0) return priorityDiff
      // Then by creation time
      return b.createdAt.getTime() - a.createdAt.getTime()
    })

  const counts = {
    pending: activeOrders.filter(o => o.status === 'pending').length,
    preparing: activeOrders.filter(o => o.status === 'preparing').length,
    ready: activeOrders.filter(o => o.status === 'ready').length,
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Kitchen Header */}
      <header className="sticky top-0 z-50 bg-sidebar text-sidebar-foreground">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sidebar-primary">
              <ChefHat className="h-6 w-6 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Kitchen Display</h1>
              <p className="text-sm text-sidebar-foreground/60">
                {activeOrders.length} active order{activeOrders.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Status Counts */}
            <div className="hidden sm:flex items-center gap-3">
              <Badge variant="secondary" className="bg-muted text-muted-foreground px-3 py-1.5 text-sm">
                {counts.pending} Pending
              </Badge>
              <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300 px-3 py-1.5 text-sm">
                {counts.preparing} Preparing
              </Badge>
              <Badge variant="secondary" className="bg-primary/20 text-primary px-3 py-1.5 text-sm">
                {counts.ready} Ready
              </Badge>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              className="text-sidebar-foreground hover:bg-sidebar-accent"
            >
              {isFullscreen ? (
                <Minimize2 className="h-5 w-5" />
              ) : (
                <Maximize2 className="h-5 w-5" />
              )}
            </Button>

            <Link href="/dashboard/orders">
              <Button variant="outline" size="sm" className="border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent">
                Exit Kitchen
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Orders Grid */}
      <div className="flex-1 p-4 lg:p-6">
        {activeOrders.length === 0 ? (
          <Empty className="min-h-[60vh]">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ChefHat className="size-5" />
              </EmptyMedia>
              <EmptyTitle>No Active Orders</EmptyTitle>
              <EmptyDescription>New orders will appear here automatically</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {activeOrders.map((order) => (
              <KitchenCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
