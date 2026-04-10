'use client'

import { cn } from '@/lib/utils'
import { useMenu } from '@/contexts/menu-context'
import type { MenuItem } from '@/lib/types'
import { formatCurrency } from '@/lib/mock-data'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Pencil, Trash2 } from 'lucide-react'

interface MenuItemCardProps {
  item: MenuItem
  onEdit: (item: MenuItem) => void
  onDelete: (item: MenuItem) => void
}

export function MenuItemCard({ item, onEdit, onDelete }: MenuItemCardProps) {
  const { toggleAvailability } = useMenu()

  return (
    <Card className={cn(
      'transition-all',
      !item.available && 'opacity-60'
    )}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold truncate">{item.name}</h3>
              <Badge variant="outline" className="shrink-0 text-xs">
                {item.category}
              </Badge>
            </div>
            {item.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                {item.description}
              </p>
            )}
            <p className="font-bold text-lg text-primary">
              {formatCurrency(item.price)}
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            {/* Availability Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {item.available ? 'Available' : 'Unavailable'}
              </span>
              <Switch
                checked={item.available}
                onCheckedChange={() => toggleAvailability(item.id)}
              />
            </div>

            {/* Actions */}
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onEdit(item)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive hover:text-destructive"
                onClick={() => onDelete(item)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
