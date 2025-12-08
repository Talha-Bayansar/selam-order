import { db } from '@/db'
import { product, campaignProduct } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { parsePostgresArray } from '@/lib/utils'
import type { CreateProductInput, UpdateProductInput } from '../types'

/**
 * Transforms a product from database format to application format
 */
function transformProduct(product: any) {
  if (!product) return product

  return {
    ...product,
    quantityOptions: parsePostgresArray(product.quantityOptions),
  }
}

export async function createProduct(
  data: CreateProductInput & { id: string; createdBy: string },
) {
  const [created] = await db
    .insert(product)
    .values({
      id: data.id,
      name: data.name,
      type: data.type,
      basePrice: data.basePrice.toString(),
      quantityOptions: data.quantityOptions,
      allowCustomQuantity: data.allowCustomQuantity,
      createdBy: data.createdBy,
    })
    .returning()

  return transformProduct(created)
}

export async function getProductById(id: string) {
  const [found] = await db
    .select()
    .from(product)
    .where(eq(product.id, id))
    .limit(1)

  return found ? transformProduct(found) : null
}

export async function listProducts() {
  const products = await db.select().from(product).orderBy(product.createdAt)
  return products.map(transformProduct)
}

export async function updateProduct(id: string, data: UpdateProductInput) {
  const updateData: Partial<typeof product.$inferInsert> = {}

  if (data.name !== undefined) updateData.name = data.name
  if (data.type !== undefined) updateData.type = data.type
  if (data.basePrice !== undefined)
    updateData.basePrice = data.basePrice.toString()
  if (data.quantityOptions !== undefined)
    updateData.quantityOptions = data.quantityOptions
  if (data.allowCustomQuantity !== undefined)
    updateData.allowCustomQuantity = data.allowCustomQuantity

  const [updated] = await db
    .update(product)
    .set(updateData)
    .where(eq(product.id, id))
    .returning()

  return updated ? transformProduct(updated) : null
}

export async function deleteProduct(id: string) {
  await db.delete(product).where(eq(product.id, id))
}

export async function isProductUsedInCampaigns(productId: string) {
  const [found] = await db
    .select()
    .from(campaignProduct)
    .where(eq(campaignProduct.productId, productId))
    .limit(1)

  return !!found
}
