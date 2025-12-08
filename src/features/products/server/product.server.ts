import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { requireAuth } from '@/features/auth/server/auth.server'
import * as productRepository from '../repositories/product.repository'
import {
  createProductSchema,
  updateProductSchema,
} from '../utils/product-schema'

export const listProducts = createServerFn().handler(async () => {
  await requireAuth()
  return await productRepository.listProducts()
})

const getProductInputSchema = z.object({
  productId: z.string().min(1),
})

export const getProduct = createServerFn()
  .inputValidator(getProductInputSchema)
  .handler(async ({ data }) => {
    await requireAuth()
    const foundProduct = await productRepository.getProductById(data.productId)

    if (!foundProduct) {
      throw new Error('Product not found')
    }

    return foundProduct
  })

export const createProduct = createServerFn()
  .inputValidator(createProductSchema)
  .handler(async ({ data }) => {
    const session = await requireAuth()

    return await productRepository.createProduct({
      ...data,
      id: crypto.randomUUID(),
      createdBy: session.user.id,
    })
  })

const updateProductInputSchema = z.object({
  productId: z.string().min(1),
  input: updateProductSchema,
})

export const updateProduct = createServerFn()
  .inputValidator(updateProductInputSchema)
  .handler(async ({ data }) => {
    await requireAuth()

    const updated = await productRepository.updateProduct(
      data.productId,
      data.input,
    )

    if (!updated) {
      throw new Error('Product not found')
    }

    return updated
  })

const deleteProductInputSchema = z.object({
  productId: z.string().min(1),
})

export const deleteProduct = createServerFn()
  .inputValidator(deleteProductInputSchema)
  .handler(async ({ data }) => {
    await requireAuth()

    const isUsed = await productRepository.isProductUsedInCampaigns(
      data.productId,
    )

    if (isUsed) {
      throw new Error(
        'Cannot delete product that is used in one or more campaigns',
      )
    }

    await productRepository.deleteProduct(data.productId)

    return { success: true }
  })
