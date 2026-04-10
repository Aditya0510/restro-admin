'use client'

import { cn } from '@/lib/utils'
import { useOrders } from '@/contexts/orders-context'
import type { Order, OrderStatus } from '@/lib/types'
import { formatCurrency, getTimeElapsed } from '@/lib/mock-data'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, CheckCircle2, ChefHat, CircleDot } from 'lucide-react'

interface OrderCardProps {
  order: Order
  compact?: boolean
}

const statusConfig = {
  pending: {
    label: 'Pending',
    color: 'bg-muted text-muted-foreground',
    icon: CircleDot,
    nextStatus: 'preparing' as OrderStatus,
    nextLabel: 'Start Preparing',
  },
  preparing: {
    label: 'Preparing',
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    icon: ChefHat,
    nextStatus: 'ready' as OrderStatus,
    nextLabel: 'Mark Ready',
  },
  ready: {
    label: 'Ready',
    color: 'bg-primary/10 text-primary',
    icon: CheckCircle2,
    nextStatus: 'completed' as OrderStatus,
    nextLabel: 'Complete',
  },
  completed: {
    label: 'Completed',
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    icon: CheckCircle2,
    nextStatus: null,
    nextLabel: null,
  },
}

export function OrderCard({ order, compact = false }: OrderCardProps) {
  const { updateOrderStatus, updatePaymentStatus } = useOrders()
  const config = statusConfig[order.status]
  const StatusIcon = config.icon
  const isAwaitingPayment = order.status === 'pending' && order.paymentStatus !== 'paid'
  const canShowNextAction = !(order.status === 'preparing' && order.paymentStatus !== 'paid')

  const handleStatusUpdate = () => {
    if (config.nextStatus) {
      updateOrderStatus(order.id, config.nextStatus)
    }
  }

  const handleMarkPaid = () => {
    updatePaymentStatus(order.id, 'paid', `counter_${order.orderNumber}_${Date.now()}`)
  }

  return (
    <Card className={cn(
      'transition-all',
      order.status === 'pending' && 'border-primary/50 shadow-md',
      order.status === 'ready' && 'border-primary'
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted font-bold text-lg">
              #{order.tokenNumber}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Order #{order.orderNumber}</p>
              {order.tableNumber && (
                <p className="font-medium">Table {order.tableNumber}</p>
              )}
              {!order.tableNumber && (
                <p className="font-medium">{order.orderType === 'takeaway' ? 'Takeaway' : 'Dine-in'}</p>
              )}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {getTimeElapsed(order.createdAt)}
              </div>
            </div>
          </div>
          <Badge className={cn(config.color, 'gap-1.5')} variant="secondary">
            <StatusIcon className="h-3.5 w-3.5" />
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Items */}
        <div className={cn('space-y-2', compact && 'max-h-32 overflow-y-auto')}>
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <span>
                <span className="font-medium">{item.quantity}x</span> {item.name}
              </span>
              <span className="text-muted-foreground">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">Token #{order.tokenNumber}</Badge>
          <Badge variant="outline">{order.orderType === 'takeaway' ? 'Takeaway' : 'Dine-in'}</Badge>
          <Badge variant="outline">{order.paymentMethod === 'online' ? 'Online' : 'Pay at Counter'}</Badge>
        </div>

        {/* Total & Payment */}
        <div className="flex items-center justify-between pt-3 border-t">
          <div>
            <p className="text-lg font-bold">{formatCurrency(order.total)}</p>
            <Badge
              variant={order.paymentStatus === 'paid' ? 'default' : order.paymentStatus === 'pending' ? 'secondary' : 'destructive'}
              className="mt-1"
            >
              {order.paymentStatus.toUpperCase()}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            {order.paymentMethod === 'counter' && order.paymentStatus === 'pending' && (
              <Button onClick={handleMarkPaid} variant="outline" size="lg" className="h-12">
                Mark Paid
              </Button>
            )}

            {/* Action Button */}
            {config.nextStatus && canShowNextAction && (
              <Button
                onClick={handleStatusUpdate}
                size="lg"
                disabled={isAwaitingPayment}
                className={cn(
                  'min-w-[140px] h-12 text-base font-medium',
                  order.status === 'pending' && 'bg-yellow-500 hover:bg-yellow-600 text-yellow-950',
                  order.status === 'preparing' && 'bg-primary hover:bg-primary/90',
                  order.status === 'ready' && 'bg-blue-600 hover:bg-blue-700',
                  isAwaitingPayment && 'cursor-not-allowed opacity-60'
                )}
              >
                {isAwaitingPayment ? 'Awaiting Payment' : config.nextLabel}
              </Button>
            )}
          </div>
        </div>
        {(isAwaitingPayment || (order.status === 'preparing' && order.paymentStatus !== 'paid')) && (
          <p className="text-xs text-muted-foreground">This order will move through kitchen stages after payment is marked paid.</p>
        )}
      </CardContent>
    </Card>
  )
}
