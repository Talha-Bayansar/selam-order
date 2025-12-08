import { z } from 'zod'

export const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  type: z.string().min(1, 'Product type is required'),
  basePrice: z
    .number({ error: 'Base price is required' })
    .positive('Base price must be positive')
    .or(z.string().min(1).transform(Number))
    .pipe(z.number().positive('Base price must be positive')),
  quantityOptions: z
    .array(z.string().or(z.number()).transform(String))
    .min(1, 'At least one quantity option is required'),
  allowCustomQuantity: z.boolean().default(true),
})

export const createProductSchema = productSchema

export const updateProductSchema = productSchema.partial()

export type ProductFormValues = z.infer<typeof productSchema>
export type CreateProductInput = z.infer<typeof createProductSchema>
export type UpdateProductInput = z.infer<typeof updateProductSchema>
