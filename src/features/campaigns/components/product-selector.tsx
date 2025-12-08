import { useState } from 'react'
import { useProducts } from '@/features/products/hooks/use-products'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SearchInput } from '@/components/search-input'
import type { Product } from '@/features/products/types'

interface ProductSelectorProps {
  onSelectProduct: (product: Product) => void
  onCreateNew?: () => void
  selectedProductIds?: string[]
}

export function ProductSelector({
  onSelectProduct,
  onCreateNew,
  selectedProductIds = [],
}: ProductSelectorProps) {
  const { data: products, isLoading } = useProducts()
  const [searchQuery, setSearchQuery] = useState('')

  const availableProducts =
    products?.filter(
      (p) =>
        !selectedProductIds.includes(p.id) &&
        (p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.type.toLowerCase().includes(searchQuery.toLowerCase())),
    ) || []

  if (isLoading) {
    return <div className="text-muted-foreground">Loading products...</div>
  }

  return (
    <div className="space-y-4">
      <SearchInput
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search products by name or type..."
      />

      {onCreateNew && (
        <Button
          type="button"
          variant="outline"
          onClick={onCreateNew}
          className="w-full mb-4"
        >
          Create New Product
        </Button>
      )}

      {availableProducts.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          {searchQuery
            ? 'No products found matching your search.'
            : 'No products available.'}
        </div>
      ) : (
        <div className="grid gap-3 max-h-96 overflow-y-auto">
          {availableProducts.map((product) => (
            <Card key={product.id} className="p-4">
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium">{product.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {product.type} • €
                      {parseFloat(product.basePrice).toFixed(2)}
                    </p>
                    {product.quantityOptions.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Options: {product.quantityOptions.join(', ')}
                        {product.allowCustomQuantity && ' + custom'}
                      </p>
                    )}
                  </div>
                  <Button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    size="sm"
                  >
                    Select
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
