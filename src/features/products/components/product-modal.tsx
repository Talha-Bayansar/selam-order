import { useState, useEffect } from 'react'
import { useForm } from '@tanstack/react-form'
import { createProductSchema } from '../utils/product-schema'
import { useCreateProduct } from '../hooks/use-create-product'
import { useUpdateProduct } from '../hooks/use-update-product'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import { FormField } from '@/components/form-field'
import { QuantityOptionsInput } from './quantity-options-input'
import type { Product } from '../types'

interface ProductModalProps {
  isOpen: boolean
  onClose: () => void
  product?: Product | null
  onSuccess?: (product: Product) => void
}

export function ProductModal({
  isOpen,
  onClose,
  product,
  onSuccess,
}: ProductModalProps) {
  const createProduct = useCreateProduct()
  const updateProduct = useUpdateProduct()
  const isEditing = !!product

  const [quantityOptions, setQuantityOptions] = useState<string[]>(['1'])

  const form = useForm({
    defaultValues: {
      name: product?.name || '',
      type: product?.type || '',
      basePrice: product?.basePrice || '',
      allowCustomQuantity: product?.allowCustomQuantity ?? true,
    },
    validators: {
      onSubmit: ({ value }) => {
        const result = createProductSchema.safeParse({
          name: value.name,
          type: value.type,
          basePrice: parseFloat(value.basePrice.toString()) || 0,
          quantityOptions,
          allowCustomQuantity: value.allowCustomQuantity,
        })
        if (!result.success) {
          return result.error
        }
      },
    },
    onSubmit: async ({ value }) => {
      try {
        const payload = {
          name: value.name,
          type: value.type,
          basePrice: parseFloat(value.basePrice.toString()),
          quantityOptions,
          allowCustomQuantity: value.allowCustomQuantity,
        }

        let result: Product
        if (isEditing && product) {
          await updateProduct.mutateAsync({
            productId: product.id,
            input: payload,
          })
          result = {
            ...product,
            ...payload,
            basePrice: payload.basePrice.toString(),
          }
        } else {
          result = await createProduct.mutateAsync(payload)
        }

        onSuccess?.(result)
        form.reset()
        setQuantityOptions(['1'])
        onClose()
      } catch (error) {
        console.error('Failed to save product:', error)
      }
    },
  })

  // Reset form when product changes or modal opens
  useEffect(() => {
    if (isOpen) {
      if (product) {
        form.setFieldValue('name', product.name)
        form.setFieldValue('type', product.type)
        form.setFieldValue('basePrice', product.basePrice)
        form.setFieldValue('allowCustomQuantity', product.allowCustomQuantity)
        setQuantityOptions(product.quantityOptions)
      } else {
        form.reset()
        setQuantityOptions(['1'])
      }
    }
  }, [isOpen, product])

  const isPending = createProduct.isPending || updateProduct.isPending

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-2xl max-h-[90vh] flex flex-col">
          <DrawerHeader>
            <DrawerTitle>
              {isEditing ? 'Edit Product' : 'Create New Product'}
            </DrawerTitle>
            <DrawerDescription>
              {isEditing
                ? 'Update existing product details'
                : 'Add a reusable product that can be used in multiple campaigns'}
            </DrawerDescription>
          </DrawerHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              form.handleSubmit()
            }}
            className="flex-1 overflow-hidden flex flex-col"
          >
            <div className="flex-1 overflow-y-auto px-4">
              <FieldGroup>
                <form.Field
                  name="name"
                  children={(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid
                    return (
                      <FormField
                        label="Product Name"
                        name={field.name}
                        value={field.state.value}
                        onChange={field.handleChange}
                        onBlur={field.handleBlur}
                        error={isInvalid ? field.state.meta.errors : undefined}
                        placeholder="E.g., Sucuk Type A"
                        autoComplete="off"
                      />
                    )
                  }}
                />

                <form.Field
                  name="type"
                  children={(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid
                    return (
                      <FormField
                        label="Product Type"
                        name={field.name}
                        value={field.state.value}
                        onChange={field.handleChange}
                        onBlur={field.handleBlur}
                        error={isInvalid ? field.state.meta.errors : undefined}
                        placeholder="E.g., Sucuk"
                        autoComplete="off"
                      />
                    )
                  }}
                />

                <form.Field
                  name="basePrice"
                  children={(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid
                    return (
                      <FormField
                        label="Base Price (€)"
                        name={field.name}
                        value={field.state.value}
                        onChange={field.handleChange}
                        onBlur={field.handleBlur}
                        error={isInvalid ? field.state.meta.errors : undefined}
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                      />
                    )
                  }}
                />

                <QuantityOptionsInput
                  quantityOptions={quantityOptions}
                  onChange={setQuantityOptions}
                />

                <form.Field
                  name="allowCustomQuantity"
                  children={(field) => (
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={field.name}
                        checked={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <FieldLabel htmlFor={field.name} className="mb-0!">
                        Allow custom quantity input
                      </FieldLabel>
                    </div>
                  )}
                />
              </FieldGroup>
            </div>

            <DrawerFooter className="flex-row gap-2 pt-4 border-t mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={isPending}>
                {isPending
                  ? 'Saving...'
                  : isEditing
                    ? 'Update Product'
                    : 'Create Product'}
              </Button>
            </DrawerFooter>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
