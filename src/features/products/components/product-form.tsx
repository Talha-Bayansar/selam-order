import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { createProductSchema } from '../utils/product-schema'
import { Button } from '@/components/ui/button'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import { FormField } from '@/components/form-field'
import { QuantityOptionsInput } from './quantity-options-input'
import type { Product } from '../types'

interface ProductFormProps {
  product?: Product | null
  isEditing: boolean
  onSubmit: (data: {
    name: string
    type: string
    basePrice: number
    quantityOptions: string[]
    allowCustomQuantity: boolean
  }) => Promise<void>
  onCancel: () => void
  isPending?: boolean
}

export function ProductForm({
  product,
  isEditing,
  onSubmit,
  onCancel,
  isPending = false,
}: ProductFormProps) {
  const [quantityOptions, setQuantityOptions] = useState<string[]>(
    product?.quantityOptions || ['1'],
  )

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
      await onSubmit({
        name: value.name,
        type: value.type,
        basePrice: parseFloat(value.basePrice.toString()),
        quantityOptions,
        allowCustomQuantity: value.allowCustomQuantity,
      })
    },
  })

  return (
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
          disabled={isPending || !form.state.isTouched}
        >
          {isPending
            ? 'Saving...'
            : isEditing
              ? 'Update Product'
              : 'Create Product'}
        </Button>
      </div>
    </form>
  )
}
