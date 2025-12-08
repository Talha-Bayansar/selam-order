import { useState, useEffect } from 'react'
import { useForm } from '@tanstack/react-form'
import {
  campaignFormSchema,
  type CampaignProductFormValues,
} from '../utils/campaign-schema'
import { Button } from '@/components/ui/button'
import { FieldGroup } from '@/components/ui/field'
import { FormField } from '@/components/form-field'
import { Card, CardContent } from '@/components/ui/card'
import { ProductSelector } from './product-selector'
import { X, ChevronUp, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import type { Product, CampaignWithProducts } from '../types'

interface CampaignFormProps {
  campaign?: CampaignWithProducts | null
  isEditing: boolean
  onSubmit: (data: {
    name: string
    startDate: Date
    endDate: Date
    pickupDate: Date
    products: Array<{
      productId: string
      price: number
      order: number
    }>
  }) => Promise<void>
  onCancel: () => void
  isPending?: boolean
}

export function CampaignForm({
  campaign,
  isEditing,
  onSubmit,
  onCancel,
  isPending = false,
}: CampaignFormProps) {
  const [selectedProducts, setSelectedProducts] = useState<
    Array<CampaignProductFormValues & { product: Product }>
  >([])
  const [showProductSelector, setShowProductSelector] = useState(false)

  const form = useForm({
    defaultValues: {
      name: '',
      startDate: '',
      endDate: '',
      pickupDate: '',
    },
    validators: {
      onSubmit: ({ value }) => {
        const result = campaignFormSchema.safeParse({
          name: value.name,
          startDate: value.startDate,
          endDate: value.endDate,
          pickupDate: value.pickupDate,
          products: selectedProducts.map((p) => ({
            productId: p.productId,
            price: p.price,
            order: p.order,
          })),
        })
        if (!result.success) {
          return result.error
        }
      },
    },
    onSubmit: async ({ value }) => {
      await onSubmit({
        name: value.name,
        startDate: new Date(value.startDate),
        endDate: new Date(value.endDate),
        pickupDate: new Date(value.pickupDate),
        products: selectedProducts.map((p) => ({
          productId: p.productId,
          price: p.price,
          order: p.order,
        })),
      })
    },
  })

  // Reset form when campaign changes
  useEffect(() => {
    if (campaign) {
      form.setFieldValue('name', campaign.name)
      form.setFieldValue(
        'startDate',
        new Date(campaign.startDate).toISOString().split('T')[0],
      )
      form.setFieldValue(
        'endDate',
        new Date(campaign.endDate).toISOString().split('T')[0],
      )
      form.setFieldValue(
        'pickupDate',
        new Date(campaign.pickupDate).toISOString().split('T')[0],
      )

      // Map existing products
      const mappedProducts = campaign.campaignProducts.map((cp) => ({
        productId: cp.productId,
        price: parseFloat(cp.price),
        order: cp.order,
        product: cp.product,
      }))
      setSelectedProducts(mappedProducts)
    } else {
      form.reset()
      setSelectedProducts([])
    }
    setShowProductSelector(false)
  }, [campaign])

  const handleSelectProduct = (product: Product) => {
    const newProduct = {
      productId: product.id,
      price: parseFloat(product.basePrice),
      order: selectedProducts.length,
      product,
    }
    setSelectedProducts([...selectedProducts, newProduct])
    setShowProductSelector(false)
  }

  const handleRemoveProduct = (index: number) => {
    const updated = selectedProducts
      .filter((_, i) => i !== index)
      .map((p, i) => ({ ...p, order: i }))
    setSelectedProducts(updated)
  }

  const handleMoveProduct = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= selectedProducts.length) return

    const updated = [...selectedProducts]
    ;[updated[index], updated[newIndex]] = [updated[newIndex], updated[index]]
    updated[index].order = index
    updated[newIndex].order = newIndex
    setSelectedProducts(updated)
  }

  const handlePriceChange = (index: number, price: string) => {
    const updated = [...selectedProducts]
    updated[index] = {
      ...updated[index],
      price: price
        ? parseFloat(price)
        : parseFloat(updated[index].product.basePrice),
    }
    setSelectedProducts(updated)
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
      className="flex-1 overflow-hidden flex flex-col"
    >
      <div className="flex-1 overflow-y-auto px-4 space-y-6">
        {/* Details Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Campaign Details
          </h3>
          <FieldGroup>
            <form.Field
              name="name"
              children={(field) => (
                <FormField
                  label="Campaign Name"
                  name={field.name}
                  value={field.state.value}
                  onChange={field.handleChange}
                  onBlur={field.handleBlur}
                  error={
                    field.state.meta.isTouched
                      ? field.state.meta.errors
                      : undefined
                  }
                  placeholder="E.g., Winter Sale 2025"
                />
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <form.Field
                name="startDate"
                children={(field) => (
                  <FormField
                    label="Start Date"
                    name={field.name}
                    type="date"
                    value={field.state.value}
                    onChange={field.handleChange}
                    onBlur={field.handleBlur}
                    error={
                      field.state.meta.isTouched
                        ? field.state.meta.errors
                        : undefined
                    }
                  />
                )}
              />
              <form.Field
                name="endDate"
                children={(field) => (
                  <FormField
                    label="End Date"
                    name={field.name}
                    type="date"
                    value={field.state.value}
                    onChange={field.handleChange}
                    onBlur={field.handleBlur}
                    error={
                      field.state.meta.isTouched
                        ? field.state.meta.errors
                        : undefined
                    }
                  />
                )}
              />
            </div>

            <form.Field
              name="pickupDate"
              children={(field) => (
                <FormField
                  label="Pickup Date"
                  name={field.name}
                  type="date"
                  value={field.state.value}
                  onChange={field.handleChange}
                  onBlur={field.handleBlur}
                  error={
                    field.state.meta.isTouched
                      ? field.state.meta.errors
                      : undefined
                  }
                />
              )}
            />
          </FieldGroup>
        </div>

        {/* Products Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Products
            </h3>
            {!showProductSelector && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowProductSelector(true)}
              >
                Add Product
              </Button>
            )}
          </div>

          {showProductSelector ? (
            <div className="border rounded-md p-4 bg-muted/20">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-semibold">Select Product</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowProductSelector(false)}
                >
                  Cancel
                </Button>
              </div>
              <ProductSelector
                onSelectProduct={handleSelectProduct}
                selectedProductIds={selectedProducts.map((p) => p.productId)}
              />
            </div>
          ) : (
            <div className="space-y-3">
              {selectedProducts.length === 0 ? (
                <div className="text-center py-6 border rounded-md border-dashed text-muted-foreground text-sm">
                  No products added to this campaign yet.
                </div>
              ) : (
                selectedProducts.map((item, index) => (
                  <Card key={`${item.productId}-${index}`}>
                    <CardContent className="p-3">
                      <div className="flex items-start gap-3">
                        <div className="flex flex-col gap-1 flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm">
                              {item.product.name}
                            </h4>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              className="h-6 w-6"
                              onClick={() => handleRemoveProduct(index)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {item.product.type} • Base: €
                            {parseFloat(item.product.basePrice).toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <label className="text-xs font-medium">
                              Price:
                            </label>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              value={item.price?.toString() || ''}
                              onChange={(e) =>
                                handlePriceChange(index, e.target.value)
                              }
                              className="w-20 h-7 text-sm"
                              placeholder={parseFloat(
                                item.product.basePrice,
                              ).toFixed(2)}
                            />
                            <span className="text-xs text-muted-foreground">
                              €
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="h-6 w-6"
                            onClick={() => handleMoveProduct(index, 'up')}
                            disabled={index === 0}
                          >
                            <ChevronUp className="h-3 w-3" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="h-6 w-6"
                            onClick={() => handleMoveProduct(index, 'down')}
                            disabled={index === selectedProducts.length - 1}
                          >
                            <ChevronDown className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex-row gap-2 pt-4 border-t mt-4 px-4 pb-4 flex">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1"
          disabled={isPending || selectedProducts.length === 0}
        >
          {isPending
            ? 'Saving...'
            : isEditing
              ? 'Update Campaign'
              : 'Create Campaign'}
        </Button>
      </div>
    </form>
  )
}
