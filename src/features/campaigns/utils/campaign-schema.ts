import { z } from 'zod'

export const campaignDetailsSchema = z
  .object({
    name: z.string().min(1, 'Campaign name is required'),
    startDate: z
      .date({ error: 'Start date is required' })
      .or(z.string().transform((str) => new Date(str))),
    endDate: z
      .date({ error: 'End date is required' })
      .or(z.string().transform((str) => new Date(str))),
    pickupDate: z
      .date({ error: 'Pickup date is required' })
      .or(z.string().transform((str) => new Date(str))),
  })
  .refine((data) => data.endDate > data.startDate, {
    message: 'End date must be after start date',
    path: ['endDate'],
  })
  .refine((data) => data.pickupDate >= data.endDate, {
    message: 'Pickup date must be on or after end date',
    path: ['pickupDate'],
  })

export const campaignProductSchema = z.object({
  productId: z.string().min(1, 'Product is required'),
  price: z
    .number({ error: 'Price is required' })
    .positive('Price must be positive')
    .or(z.string().min(1).transform(Number))
    .pipe(z.number().positive('Price must be positive'))
    .optional(),
  order: z.number().int().min(0),
})

export const campaignFormSchema = z.object({
  name: campaignDetailsSchema.shape.name,
  startDate: campaignDetailsSchema.shape.startDate,
  endDate: campaignDetailsSchema.shape.endDate,
  pickupDate: campaignDetailsSchema.shape.pickupDate,
  products: z
    .array(campaignProductSchema)
    .min(1, 'At least one product is required'),
})

export type CampaignDetailsFormValues = z.infer<typeof campaignDetailsSchema>
export type CampaignProductFormValues = z.infer<typeof campaignProductSchema>
export type CampaignFormValues = z.infer<typeof campaignFormSchema>
