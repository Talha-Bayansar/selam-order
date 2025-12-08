import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProduct } from '../server/product.server'
import type { CreateProductInput } from '../types'

export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateProductInput) => createProduct({ data: input }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}
