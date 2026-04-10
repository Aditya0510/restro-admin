'use client'

import { useState, useMemo } from 'react'
import { useOrders } from '@/contexts/orders-context'
import { Header } from '@/components/dashboard/header'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Calendar, Search, History } from 'lucide-react'
import { formatCurrency } from '@/lib/mock-data'

type DateFilter = 'all' | 'today' | 'yesterday' | 'week'

export default function HistoryPage() {
  const { orders } = useOrders()
  const [search, setSearch] = useState('')
  const [dateFilter, setDateFilter] = useState<DateFilter>('all')

  const filteredOrders = useMemo(() => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

    return orders
      .filter(order => {
        // Search filter
        if (search) {
          const searchLower = search.toLowerCase()
          const matchesOrderNumber = order.orderNumber.toString().includes(search)
          const matchesTokenNumber = order.tokenNumber.toString().includes(search)
          const matchesTable = order.tableNumber?.toLowerCase().includes(searchLower)
          const matchesOrderType = order.orderType.toLowerCase().includes(searchLower)
          const matchesItems = order.items.some(item => 
            item.name.toLowerCase().includes(searchLower)
          )
          if (!matchesOrderNumber && !matchesTokenNumber && !matchesTable && !matchesOrderType && !matchesItems) return false
        }

        // Date filter
        const orderDate = new Date(order.createdAt)
        switch (dateFilter) {
          case 'today':
            return orderDate >= today
          case 'yesterday':
            return orderDate >= yesterday && orderDate < today
          case 'week':
            return orderDate >= weekAgo
          default:
            return true
        }
      })
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }, [orders, search, dateFilter])

  const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.total, 0)

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  return (
    <>
      <Header 
        title="Order History" 
        subtitle={`${filteredOrders.length} orders found`}
      />
      
      <div className="flex-1 p-4 lg:p-6 space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by token, order #, type, table, or item..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={dateFilter} onValueChange={(v) => setDateFilter(v as DateFilter)}>
              <SelectTrigger className="w-full sm:w-40">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="yesterday">Yesterday</SelectItem>
                <SelectItem value="week">Last 7 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p className="text-xl font-bold text-primary">{formatCurrency(totalRevenue)}</p>
          </div>
        </div>

        {/* Orders Table */}
        {filteredOrders.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <History className="size-5" />
              </EmptyMedia>
              <EmptyTitle>No orders found</EmptyTitle>
              <EmptyDescription>
                {search || dateFilter !== 'all'
                  ? 'Try adjusting your search or date filter'
                  : 'Completed orders will appear here'}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Token</TableHead>
                  <TableHead>Order #</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Table</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">#{order.tokenNumber}</TableCell>
                    <TableCell className="font-medium">#{order.orderNumber}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {order.orderType === 'takeaway' ? 'Takeaway' : 'Dine-in'}
                      </Badge>
                    </TableCell>
                    <TableCell>{order.tableNumber || '-'}</TableCell>
                    <TableCell>
                      <span className="text-muted-foreground">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="secondary"
                        className={
                          order.status === 'completed'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                            : 'bg-muted text-muted-foreground'
                        }
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={order.paymentStatus === 'paid' ? 'default' : order.paymentStatus === 'pending' ? 'secondary' : 'destructive'}
                      >
                        {order.paymentStatus.toUpperCase()} · {order.paymentMethod === 'online' ? 'ONLINE' : 'COUNTER'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(order.total)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </>
  )
}
