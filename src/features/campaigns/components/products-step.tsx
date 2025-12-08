import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { ProductSelector } from './product-selector'
import type { CampaignProductFormValues } from '../utils/campaign-schema'
import type { Product } from '@/features/products/types'
import { X, ChevronUp, ChevronDown } from 'lucide-react'

interface ProductsStepProps {
  selectedProducts: Array<CampaignProductFormValues & { product: Product }>
  onProductsChange: (
    products: Array<CampaignProductFormValues & { product: Product }>,
  ) => void
  onNext: () => void
  onBack: () => void
  onCreateProduct: () => void
}

export function ProductsStep({
  selectedProducts,
  onProductsChange,
  onNext,
  onBack,
  onCreateProduct,
}: ProductsStepProps) {
  const [showSelector, setShowSelector] = useState(false)

  const handleSelectProduct = (product: Product) => {
    const newProduct: CampaignProductFormValues & { product: Product } = {
      productId: product.id,
      price: parseFloat(product.basePrice),
      order: selectedProducts.length,
      product,
    }
    onProductsChange([...selectedProducts, newProduct])
    setShowSelector(false)
  }

  const handleRemoveProduct = (index: number) => {
    const updated = selectedProducts
      .filter((_, i) => i !== index)
      .map((p, i) => ({ ...p, order: i }))
    onProductsChange(updated)
  }

  const handleMoveProduct = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= selectedProducts.length) return

    const updated = [...selectedProducts]
    ;[updated[index], updated[newIndex]] = [updated[newIndex], updated[index]]
    updated[index].order = index
    updated[newIndex].order = newIndex
    onProductsChange(updated)
  }

  const handlePriceChange = (index: number, price: string) => {
    const updated = [...selectedProducts]
    updated[index] = {
      ...updated[index],
      price: price
        ? parseFloat(price)
        : parseFloat(updated[index].product.basePrice),
    }
    onProductsChange(updated)
  }

  const selectedProductIds = selectedProducts.map((p) => p.productId)

  return (
    <div className="space-y-6">
      {selectedProducts.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-medium">Selected Products</h3>
          {selectedProducts.map((item, index) => (
            <Card key={`${item.productId}-${index}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{item.product.name}</h4>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleRemoveProduct(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.product.type} • Base: €
                      {parseFloat(item.product.basePrice).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <label className="text-sm font-medium">Price:</label>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.price?.toFixed(2) || ''}
                        onChange={(e) =>
                          handlePriceChange(index, e.target.value)
                        }
                        className="w-24"
                        placeholder={parseFloat(item.product.basePrice).toFixed(
                          2,
                        )}
                      />
                      <span className="text-sm text-muted-foreground">€</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleMoveProduct(index, 'up')}
                      disabled={index === 0}
                    >
                      <ChevronUp className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleMoveProduct(index, 'down')}
                      disabled={index === selectedProducts.length - 1}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!showSelector && (
        <Button
          type="button"
          variant="outline"
          onClick={() => setShowSelector(true)}
          className="w-full"
        >
          {selectedProducts.length === 0 ? 'Add Products' : 'Add More Products'}
        </Button>
      )}

      {showSelector && (
        <div className="space-y-4">
          <ProductSelector
            onSelectProduct={handleSelectProduct}
            onCreateNew={onCreateProduct}
            selectedProductIds={selectedProductIds}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowSelector(false)}
            className="w-full"
          >
            Done Selecting
          </Button>
        </div>
      )}

      <div className="flex gap-4 pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1"
        >
          Back
        </Button>
        <Button
          type="button"
          onClick={onNext}
          className="flex-1"
          disabled={selectedProducts.length === 0}
        >
          Create Campaign
        </Button>
      </div>
    </div>
  )
}
