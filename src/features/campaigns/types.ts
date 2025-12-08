export interface Campaign {
  id: string
  name: string
  slug: string
  startDate: Date
  endDate: Date
  pickupDate: Date
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

export interface CampaignProduct {
  id: string
  campaignId: string
  productId: string
  price: string
  order: number
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  name: string
  type: string
  basePrice: string
  quantityOptions: string[]
  allowCustomQuantity: boolean
}

export interface CampaignWithProducts extends Campaign {
  campaignProducts: Array<CampaignProduct & { product: Product }>
}

export interface CreateCampaignInput {
  name: string
  startDate: Date
  endDate: Date
  pickupDate: Date
  products: Array<{
    productId: string
    price?: number
    order: number
  }>
}
