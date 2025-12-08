import { db } from '@/db'
import { campaign, campaignProduct, product } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { parsePostgresArray } from '@/lib/utils'
import type { CreateCampaignInput } from '../types'

export async function createCampaign(
  data: Omit<CreateCampaignInput, 'products'> & {
    id: string
    slug: string
    createdBy: string
  },
) {
  const [created] = await db
    .insert(campaign)
    .values({
      id: data.id,
      name: data.name,
      slug: data.slug,
      startDate: data.startDate,
      endDate: data.endDate,
      pickupDate: data.pickupDate,
      createdBy: data.createdBy,
    })
    .returning()

  return created
}

export async function createCampaignProducts(
  campaignId: string,
  products: Array<{ productId: string; price: number; order: number }>,
) {
  if (products.length === 0) return []

  const inserted = await db
    .insert(campaignProduct)
    .values(
      products.map((p) => ({
        id: crypto.randomUUID(),
        campaignId,
        productId: p.productId,
        price: p.price.toString(),
        order: p.order,
      })),
    )
    .returning()

  return inserted
}

export async function getCampaignById(id: string) {
  const [found] = await db
    .select()
    .from(campaign)
    .where(eq(campaign.id, id))
    .limit(1)

  return found || null
}

export async function getCampaignWithProducts(id: string) {
  const [foundCampaign] = await db
    .select()
    .from(campaign)
    .where(eq(campaign.id, id))
    .limit(1)

  if (!foundCampaign) {
    return null
  }

  const campaignProducts = await db
    .select({
      id: campaignProduct.id,
      campaignId: campaignProduct.campaignId,
      productId: campaignProduct.productId,
      price: campaignProduct.price,
      order: campaignProduct.order,
      createdAt: campaignProduct.createdAt,
      updatedAt: campaignProduct.updatedAt,
      product: {
        id: product.id,
        name: product.name,
        type: product.type,
        basePrice: product.basePrice,
        quantityOptions: product.quantityOptions,
        allowCustomQuantity: product.allowCustomQuantity,
      },
    })
    .from(campaignProduct)
    .innerJoin(product, eq(campaignProduct.productId, product.id))
    .where(eq(campaignProduct.campaignId, id))
    .orderBy(campaignProduct.order)

  return {
    ...foundCampaign,
    campaignProducts: campaignProducts.map((cp) => ({
      ...cp,
      product: {
        ...cp.product,
        quantityOptions: parsePostgresArray(cp.product.quantityOptions),
      },
    })),
  }
}

export async function listCampaigns() {
  return await db.select().from(campaign).orderBy(campaign.createdAt)
}

export async function getCampaignBySlug(slug: string) {
  const [found] = await db
    .select()
    .from(campaign)
    .where(eq(campaign.slug, slug))
    .limit(1)

  return found || null
}

export async function getExistingSlugs() {
  const campaigns = await db.select({ slug: campaign.slug }).from(campaign)
  return campaigns.map((c) => c.slug)
}

export async function updateCampaign(
  id: string,
  data: Partial<Omit<CreateCampaignInput, 'products'>>,
) {
  const [updated] = await db
    .update(campaign)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(campaign.id, id))
    .returning()

  return updated
}

export async function deleteCampaignProducts(campaignId: string) {
  await db
    .delete(campaignProduct)
    .where(eq(campaignProduct.campaignId, campaignId))
}

export async function deleteCampaign(id: string) {
  await db.delete(campaign).where(eq(campaign.id, id))
}
