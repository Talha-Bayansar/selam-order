import { Button } from '@/components/ui/button'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
  ItemActions,
} from '@/components/ui/item'
import { Package, Pencil, Trash2 } from 'lucide-react'
import type { Product } from '../types'

interface ProductItemProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

export function ProductItem({ product, onEdit, onDelete }: ProductItemProps) {
  return (
    <Item className="bg-card text-card-foreground border shadow-sm p-4 block">
      <ItemHeader className="items-start">
        <div className="rounded-full bg-primary/10 p-2 text-primary">
          <Package className="h-4 w-4" />
        </div>
        <ItemActions>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onEdit(product)}
            aria-label={`Edit ${product.name}`}
          >
            <Pencil className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onDelete(product)}
            aria-label={`Delete ${product.name}`}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </ItemActions>
      </ItemHeader>
      <ItemContent className="mt-3">
        <ItemTitle className="text-base">{product.name}</ItemTitle>
        <ItemDescription>{product.type}</ItemDescription>
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-lg font-bold">
            €{parseFloat(product.basePrice).toFixed(2)}
          </span>
          {product.quantityOptions.length > 0 && (
            <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
              {product.quantityOptions.length} Options
            </span>
          )}
        </div>
      </ItemContent>
    </Item>
  )
}
