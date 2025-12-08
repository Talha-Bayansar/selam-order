import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteProduct } from '../server/product.server'

export function useDeleteProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ productId }: { productId: string }) =>
      deleteProduct({
        data: {
          productId,
        },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}
