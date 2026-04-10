import type { Order, MenuItem, DashboardStats, OrderStatus } from './types'

export const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 101,
    tokenNumber: 501,
    items: [
      { id: '1', name: 'Butter Chicken', quantity: 2, price: 350 },
      { id: '2', name: 'Garlic Naan', quantity: 4, price: 60 },
      { id: '3', name: 'Mango Lassi', quantity: 2, price: 120 },
    ],
    total: 1000,
    status: 'pending',
    paymentStatus: 'paid',
    paymentMethod: 'online',
    orderType: 'dine-in',
    paymentReference: 'pay_QR_6F1A2',
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 60 * 1000),
    tableNumber: 'T5',
  },
  {
    id: '2',
    orderNumber: 102,
    tokenNumber: 502,
    items: [
      { id: '4', name: 'Paneer Tikka', quantity: 1, price: 280 },
      { id: '5', name: 'Dal Makhani', quantity: 1, price: 220 },
      { id: '6', name: 'Jeera Rice', quantity: 2, price: 180 },
    ],
    total: 680,
    status: 'preparing',
    paymentStatus: 'pending',
    paymentMethod: 'counter',
    orderType: 'dine-in',
    createdAt: new Date(Date.now() - 12 * 60 * 1000),
    updatedAt: new Date(Date.now() - 8 * 60 * 1000),
    tableNumber: 'T3',
  },
  {
    id: '3',
    orderNumber: 103,
    tokenNumber: 503,
    items: [
      { id: '7', name: 'Chicken Biryani', quantity: 3, price: 320 },
      { id: '8', name: 'Raita', quantity: 3, price: 60 },
    ],
    total: 1140,
    status: 'ready',
    paymentStatus: 'paid',
    paymentMethod: 'online',
    orderType: 'takeaway',
    paymentReference: 'pay_QR_8T2K9',
    createdAt: new Date(Date.now() - 25 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 60 * 1000),
  },
  {
    id: '4',
    orderNumber: 100,
    tokenNumber: 500,
    items: [
      { id: '9', name: 'Tandoori Chicken', quantity: 1, price: 450 },
      { id: '10', name: 'Butter Naan', quantity: 2, price: 50 },
    ],
    total: 550,
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'counter',
    orderType: 'dine-in',
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 45 * 60 * 1000),
    tableNumber: 'T2',
  },
]

export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Butter Chicken',
    price: 350,
    category: 'Main Course',
    description: 'Creamy tomato-based curry with tender chicken',
    available: true,
  },
  {
    id: '2',
    name: 'Paneer Tikka',
    price: 280,
    category: 'Starters',
    description: 'Grilled cottage cheese with spices',
    available: true,
  },
  {
    id: '3',
    name: 'Chicken Biryani',
    price: 320,
    category: 'Rice',
    description: 'Fragrant basmati rice with spiced chicken',
    available: true,
  },
  {
    id: '4',
    name: 'Dal Makhani',
    price: 220,
    category: 'Main Course',
    description: 'Creamy black lentils slow-cooked overnight',
    available: true,
  },
  {
    id: '5',
    name: 'Garlic Naan',
    price: 60,
    category: 'Breads',
    description: 'Soft bread topped with garlic and butter',
    available: true,
  },
  {
    id: '6',
    name: 'Mango Lassi',
    price: 120,
    category: 'Beverages',
    description: 'Sweet yogurt drink with mango pulp',
    available: false,
  },
  {
    id: '7',
    name: 'Tandoori Chicken',
    price: 450,
    category: 'Starters',
    description: 'Char-grilled chicken marinated in yogurt and spices',
    available: true,
  },
  {
    id: '8',
    name: 'Jeera Rice',
    price: 180,
    category: 'Rice',
    description: 'Fragrant cumin-flavored rice',
    available: true,
  },
]

export const mockStats: DashboardStats = {
  todayRevenue: 24500,
  totalOrdersToday: 42,
  activeOrders: 8,
  averageOrderValue: 583,
}

export const categories = ['Starters', 'Main Course', 'Rice', 'Breads', 'Beverages', 'Desserts']

export function getStatusColor(status: OrderStatus): string {
  switch (status) {
    case 'pending':
      return 'bg-status-pending text-foreground'
    case 'preparing':
      return 'bg-status-preparing text-foreground'
    case 'ready':
      return 'bg-status-ready text-primary-foreground'
    case 'completed':
      return 'bg-status-completed text-primary-foreground'
    default:
      return 'bg-muted text-muted-foreground'
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getTimeElapsed(date: Date): string {
  const now = new Date()
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (diff < 60) return `${diff}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}
