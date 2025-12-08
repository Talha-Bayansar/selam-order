import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateProduct } from '../server/product.server'
import type { UpdateProductInput } from '../types'

export function useUpdateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      productId,
      input,
    }: {
      productId: string
      input: UpdateProductInput
    }) => updateProduct({ data: { productId, input } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}
