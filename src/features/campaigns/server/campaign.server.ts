import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { requireAuth } from '@/features/auth/server/auth.server'
import * as campaignRepository from '../repositories/campaign.repository'
import { generateSlug, generateUniqueSlug } from '../utils/generate-slug'
import { campaignFormSchema } from '../utils/campaign-schema'
import * as productRepository from '@/features/products/repositories/product.repository'

export const createCampaign = createServerFn()
  .inputValidator(campaignFormSchema)
  .handler(async ({ data }) => {
    const session = await requireAuth()

    // Generate unique slug
    const baseSlug = generateSlug(data.name)
    const existingSlugs = await campaignRepository.getExistingSlugs()
    const uniqueSlug = generateUniqueSlug(baseSlug, existingSlugs)

    // Create campaign
    const createdCampaign = await campaignRepository.createCampaign({
      name: data.name,
      startDate: data.startDate,
      endDate: data.endDate,
      pickupDate: data.pickupDate,
      id: crypto.randomUUID(),
      slug: uniqueSlug,
      createdBy: session.user.id,
    })

    // Get products to determine prices
    const products = await Promise.all(
      data.products.map((p) => productRepository.getProductById(p.productId)),
    )

    // Create campaign-product associations
    const campaignProductsData = data.products.map((cp, index) => {
      const productData = products[index]
      if (!productData) {
        throw new Error(`Product ${cp.productId} not found`)
      }

      const price = cp.price ?? parseFloat(productData.basePrice)

      return {
        productId: cp.productId,
        price,
        order: cp.order,
      }
    })

    await campaignRepository.createCampaignProducts(
      createdCampaign.id,
      campaignProductsData,
    )

    // Return campaign with products
    const campaignWithProducts =
      await campaignRepository.getCampaignWithProducts(createdCampaign.id)

    if (!campaignWithProducts) {
      throw new Error('Failed to retrieve created campaign')
    }

    return campaignWithProducts
  })

const getCampaignInputSchema = z.object({
  campaignId: z.string().min(1),
})

export const getCampaign = createServerFn()
  .inputValidator(getCampaignInputSchema)
  .handler(async ({ data }) => {
    await requireAuth()

    const foundCampaign = await campaignRepository.getCampaignWithProducts(
      data.campaignId,
    )

    if (!foundCampaign) {
      throw new Error('Campaign not found')
    }

    return foundCampaign
  })

export const getPublicCampaign = createServerFn()
  .inputValidator(getCampaignInputSchema)
  .handler(async ({ data }) => {
    // No auth check for public campaign
    const foundCampaign = await campaignRepository.getCampaignWithProducts(
      data.campaignId,
    )

    if (!foundCampaign) {
      throw new Error('Campaign not found')
    }

    return foundCampaign
  })

export const listCampaigns = createServerFn().handler(async () => {
  await requireAuth()
  return await campaignRepository.listCampaigns()
})

const updateCampaignInputSchema = z.object({
  campaignId: z.string().min(1),
  data: campaignFormSchema,
})

export const updateCampaign = createServerFn()
  .inputValidator(updateCampaignInputSchema)
  .handler(async ({ data }) => {
    await requireAuth()

    const { campaignId, data: updateData } = data

    // Update campaign details
    await campaignRepository.updateCampaign(campaignId, {
      name: updateData.name,
      startDate: updateData.startDate,
      endDate: updateData.endDate,
      pickupDate: updateData.pickupDate,
    })

    // Update products (delete all and recreate)
    await campaignRepository.deleteCampaignProducts(campaignId)

    const products = await Promise.all(
      updateData.products.map((p) =>
        productRepository.getProductById(p.productId),
      ),
    )

    const campaignProductsData = updateData.products.map((cp, index) => {
      const productData = products[index]
      if (!productData) {
        throw new Error(`Product ${cp.productId} not found`)
      }

      const price = cp.price ?? parseFloat(productData.basePrice)

      return {
        productId: cp.productId,
        price,
        order: cp.order,
      }
    })

    await campaignRepository.createCampaignProducts(
      campaignId,
      campaignProductsData,
    )

    const updated = await campaignRepository.getCampaignWithProducts(campaignId)

    if (!updated) {
      throw new Error('Failed to retrieve updated campaign')
    }

    return updated
  })

const deleteCampaignInputSchema = z.object({
  campaignId: z.string().min(1),
})

export const deleteCampaign = createServerFn()
  .inputValidator(deleteCampaignInputSchema)
  .handler(async ({ data }) => {
    await requireAuth()

    // TODO: Check for existing orders before deleting
    // For now, assuming cascade delete handles campaign_products
    // If orders exist, DB constraint should fail (if setup correctly) or we should check here

    await campaignRepository.deleteCampaign(data.campaignId)

    return { success: true }
  })
