export interface Product {
  id: string
  name: string
  type: string
  basePrice: string
  quantityOptions: string[]
  allowCustomQuantity: boolean
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateProductInput {
  name: string
  type: string
  basePrice: number
  quantityOptions: string[]
  allowCustomQuantity: boolean
}

export interface UpdateProductInput {
  name?: string
  type?: string
  basePrice?: number
  quantityOptions?: string[]
  allowCustomQuantity?: boolean
}
