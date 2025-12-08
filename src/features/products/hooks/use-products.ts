import { useQuery } from '@tanstack/react-query'
import { listProducts } from '../server/product.server'

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => listProducts(),
  })
}
