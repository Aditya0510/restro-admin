'use client'

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import type { Order, OrderStatus, PaymentStatus } from '@/lib/types'
import { mockOrders } from '@/lib/mock-data'

interface OrdersContextType {
  orders: Order[]
  activeOrders: Order[]
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  updatePaymentStatus: (orderId: string, status: PaymentStatus, paymentReference?: string) => void
  addOrder: (order: Order) => void
  getOrderById: (orderId: string) => Order | undefined
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined)

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(mockOrders)

  // Simulate real-time new orders every 30-60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const shouldAddOrder = Math.random() > 0.7
      if (shouldAddOrder) {
        const nextOrderNumber = Math.max(...orders.map(o => o.orderNumber)) + 1
        const nextTokenNumber = Math.max(...orders.map(o => o.tokenNumber)) + 1
        const isCounterOrder = Math.random() > 0.5

        const newOrder: Order = {
          id: `${Date.now()}`,
          orderNumber: nextOrderNumber,
          tokenNumber: nextTokenNumber,
          items: [
            { id: '1', name: 'Butter Chicken', quantity: 1, price: 350 },
            { id: '2', name: 'Naan', quantity: 2, price: 60 },
          ],
          total: 470,
          status: 'pending',
          paymentStatus: isCounterOrder ? 'pending' : 'paid',
          paymentMethod: isCounterOrder ? 'counter' : 'online',
          orderType: Math.random() > 0.5 ? 'dine-in' : 'takeaway',
          paymentReference: isCounterOrder ? undefined : `pay_QR_${nextTokenNumber}`,
          createdAt: new Date(),
          updatedAt: new Date(),
          tableNumber: Math.random() > 0.35 ? `T${Math.floor(Math.random() * 10) + 1}` : undefined,
        }
        setOrders(prev => [newOrder, ...prev])
      }
    }, 45000)

    return () => clearInterval(interval)
  }, [orders])

  const activeOrders = orders.filter(
    order => order.status !== 'completed'
  ).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? (order.status === 'pending' && status === 'preparing' && order.paymentStatus !== 'paid') ||
            (order.status === 'preparing' && status === 'ready' && order.paymentStatus !== 'paid')
            ? order
            : { ...order, status, updatedAt: new Date() }
          : order
      )
    )
  }, [])

  const updatePaymentStatus = useCallback(
    (orderId: string, status: PaymentStatus, paymentReference?: string) => {
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId
            ? {
                ...order,
                paymentStatus: status,
                paymentReference: paymentReference ?? order.paymentReference,
                paymentUpdatedAt: new Date(),
                updatedAt: new Date(),
              }
            : order
        )
      )
    },
    []
  )

  // Auto-cancel stale unpaid counter orders after 30 minutes.
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now()
      setOrders(prev =>
        prev.map(order => {
          const isStaleUnpaid =
            order.status === 'pending' &&
            order.paymentMethod === 'counter' &&
            order.paymentStatus === 'pending' &&
            now - order.createdAt.getTime() >= 30 * 60 * 1000

          if (!isStaleUnpaid) return order

          return {
            ...order,
            status: 'completed',
            paymentStatus: 'failed',
            updatedAt: new Date(),
            paymentUpdatedAt: new Date(),
          }
        })
      )
    }, 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  const addOrder = useCallback((order: Order) => {
    setOrders(prev => {
      const duplicateOrder = prev.some(
        existing => existing.orderNumber === order.orderNumber || existing.tokenNumber === order.tokenNumber
      )
      if (duplicateOrder) return prev
      return [order, ...prev]
    })
  }, [])

  const getOrderById = useCallback(
    (orderId: string) => orders.find(order => order.id === orderId),
    [orders]
  )

  return (
    <OrdersContext.Provider
      value={{
        orders,
        activeOrders,
        updateOrderStatus,
        updatePaymentStatus,
        addOrder,
        getOrderById,
      }}
    >
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrdersProvider')
  }
  return context
}
