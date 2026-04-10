export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed'
export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded'
export type PaymentMethod = 'online' | 'counter'
export type OrderType = 'dine-in' | 'takeaway'

export interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
  notes?: string
}

export interface Order {
  id: string
  orderNumber: number
  tokenNumber: number
  items: OrderItem[]
  total: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod
  orderType: OrderType
  createdAt: Date
  updatedAt: Date
  tableNumber?: string
  customerName?: string
  paymentReference?: string
  paymentUpdatedAt?: Date
}

export interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  description?: string
  available: boolean
  image?: string
}

export interface DashboardStats {
  todayRevenue: number
  totalOrdersToday: number
  activeOrders: number
  averageOrderValue: number
}

export interface User {
  id: string
  email: string
  name: string
  restaurantName: string
}
