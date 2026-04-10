'use client'

import { cn } from '@/lib/utils'
import { useOrders } from '@/contexts/orders-context'
import type { Order, OrderStatus } from '@/lib/types'
import { getTimeElapsed } from '@/lib/mock-data'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, ChefHat, CheckCircle2 } from 'lucide-react'

interface KitchenCardProps {
  order: Order
}

export function KitchenCard({ order }: KitchenCardProps) {
  const { updateOrderStatus } = useOrders()

  const handleStatusUpdate = (status: OrderStatus) => {
    updateOrderStatus(order.id, status)
  }

  const canMarkReady = !(order.status === 'preparing' && order.paymentStatus !== 'paid')

  const cardStyles = {
    pending: 'border-2 border-muted-foreground/30 bg-muted/30',
    preparing: 'border-2 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20',
    ready: 'border-2 border-primary bg-primary/5',
  }

  return (
    <Card className={cn(
      'transition-all h-full',
      cardStyles[order.status as keyof typeof cardStyles] || ''
    )}>
      <CardContent className="p-6 flex flex-col h-full">
        {/* Order Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={cn(
              'flex h-16 w-16 items-center justify-center rounded-2xl font-bold text-2xl',
              order.status === 'pending' && 'bg-muted text-muted-foreground',
              order.status === 'preparing' && 'bg-yellow-200 text-yellow-900 dark:bg-yellow-800 dark:text-yellow-100',
              order.status === 'ready' && 'bg-primary text-primary-foreground'
            )}>
              #{order.tokenNumber}
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Order #{order.orderNumber}</p>
              {order.tableNumber && (
                <p className="text-xl font-semibold">Table {order.tableNumber}</p>
              )}
              {!order.tableNumber && (
                <p className="text-xl font-semibold">{order.orderType === 'takeaway' ? 'Takeaway' : 'Dine-in'}</p>
              )}
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-base">{getTimeElapsed(order.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          <Badge variant="outline">{order.orderType === 'takeaway' ? 'Takeaway' : 'Dine-in'}</Badge>
          <Badge variant="outline">{order.paymentMethod === 'online' ? 'Online' : 'Counter'}</Badge>
          <Badge variant={order.paymentStatus === 'paid' ? 'default' : 'secondary'}>
            {order.paymentStatus.toUpperCase()}
          </Badge>
        </div>

        {/* Items List - Large and Clear */}
        <div className="flex-1 space-y-3 mb-6">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 text-lg">
              <span className={cn(
                'flex h-8 w-8 items-center justify-center rounded-lg font-bold text-sm',
                order.status === 'pending' && 'bg-muted',
                order.status === 'preparing' && 'bg-yellow-200 dark:bg-yellow-800',
                order.status === 'ready' && 'bg-primary/20'
              )}>
                {item.quantity}x
              </span>
              <span className="font-medium">{item.name}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons - Large for easy tapping */}
        <div className="flex gap-3">
          {order.status === 'pending' && (
            <Button
              onClick={() => handleStatusUpdate('preparing')}
              size="lg"
              className="flex-1 h-16 text-lg font-semibold bg-yellow-500 hover:bg-yellow-600 text-yellow-950"
            >
              <ChefHat className="h-6 w-6 mr-2" />
              Start Preparing
            </Button>
          )}
          
          {order.status === 'preparing' && canMarkReady && (
            <Button
              onClick={() => handleStatusUpdate('ready')}
              size="lg"
              className="flex-1 h-16 text-lg font-semibold"
            >
              <CheckCircle2 className="h-6 w-6 mr-2" />
              Mark Ready
            </Button>
          )}
          
          {order.status === 'ready' && (
            <Button
              onClick={() => handleStatusUpdate('completed')}
              size="lg"
              variant="outline"
              className="flex-1 h-16 text-lg font-semibold border-2"
            >
              <CheckCircle2 className="h-6 w-6 mr-2" />
              Complete Order
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
