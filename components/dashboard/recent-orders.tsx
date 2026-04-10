'use client'

import Link from 'next/link'
import { useOrders } from '@/contexts/orders-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatCurrency, getTimeElapsed } from '@/lib/mock-data'
import { ArrowRight } from 'lucide-react'

const statusColors = {
  pending: 'bg-muted text-muted-foreground',
  preparing: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  ready: 'bg-primary/10 text-primary',
  completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
}

export function RecentOrders() {
  const { activeOrders } = useOrders()
  const recentOrders = activeOrders.slice(0, 5)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Recent Orders</CardTitle>
        <Link href="/dashboard/orders">
          <Button variant="ghost" size="sm" className="gap-1">
            View All
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentOrders.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No active orders</p>
          ) : (
            recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background font-semibold text-sm">
                    #{order.tokenNumber}
                  </div>
                  <div>
                    <p className="font-medium text-sm">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      {order.tableNumber && (
                        <span className="text-muted-foreground"> · Table {order.tableNumber}</span>
                      )}
                      {!order.tableNumber && (
                        <span className="text-muted-foreground"> · {order.orderType === 'takeaway' ? 'Takeaway' : 'Dine-in'}</span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      #{order.orderNumber} · {order.paymentMethod === 'online' ? 'Online' : 'Counter'} · {getTimeElapsed(order.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={statusColors[order.status]} variant="secondary">
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </Badge>
                  <span className="font-semibold text-sm">
                    {formatCurrency(order.total)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
