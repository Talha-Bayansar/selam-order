import { useCreateProduct } from '../hooks/use-create-product'
import { useUpdateProduct } from '../hooks/use-update-product'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { ProductForm } from './product-form'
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

  const handleSubmit = async (data: {
    name: string
    type: string
    basePrice: number
    quantityOptions: string[]
    allowCustomQuantity: boolean
  }) => {
    try {
      const payload = {
        name: data.name,
        type: data.type,
        basePrice: data.basePrice,
        quantityOptions: data.quantityOptions,
        allowCustomQuantity: data.allowCustomQuantity,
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
      onClose()
    } catch (error) {
      console.error('Failed to save product:', error)
      throw error
    }
  }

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

          <ProductForm
            product={product}
            isEditing={isEditing}
            onSubmit={handleSubmit}
            onCancel={onClose}
            isPending={isPending}
          />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
