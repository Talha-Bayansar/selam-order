import { useState } from 'react'
import { useCreateCampaign } from '../hooks/use-create-campaign'
import { StepIndicator } from './step-indicator'
import { CampaignDetailsStep } from './campaign-details-step'
import { ProductsStep } from './products-step'
import { ProductModal } from '@/features/products/components/product-modal'
import type { CampaignDetailsFormValues } from '../utils/campaign-schema'
import type { CampaignProductFormValues } from '../utils/campaign-schema'
import type { Product } from '@/features/products/types'
import { useQueryClient } from '@tanstack/react-query'

type Step = 1 | 2

interface CampaignFormData {
  details?: CampaignDetailsFormValues
  products: Array<CampaignProductFormValues & { product: Product }>
}

export function CampaignSetupForm() {
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [formData, setFormData] = useState<CampaignFormData>({
    products: [],
  })
  const [showProductModal, setShowProductModal] = useState(false)
  const createCampaign = useCreateCampaign()
  const queryClient = useQueryClient()

  const handleDetailsNext = (details: CampaignDetailsFormValues) => {
    setFormData((prev) => ({ ...prev, details }))
    setCurrentStep(2)
  }

  const handleProductsChange = (
    products: Array<CampaignProductFormValues & { product: Product }>,
  ) => {
    setFormData((prev) => ({ ...prev, products }))
  }

  const handleProductCreated = (product: Product) => {
    queryClient.invalidateQueries({ queryKey: ['products'] })
    // Auto-select the newly created product
    const newProduct: CampaignProductFormValues & { product: Product } = {
      productId: product.id,
      price: parseFloat(product.basePrice),
      order: formData.products.length,
      product,
    }
    handleProductsChange([...formData.products, newProduct])
  }

  const handleSubmit = async () => {
    if (!formData.details || formData.products.length === 0) {
      return
    }

    try {
      await createCampaign.mutateAsync({
        name: formData.details.name,
        startDate: formData.details.startDate,
        endDate: formData.details.endDate,
        pickupDate: formData.details.pickupDate,
        products: formData.products.map((p) => ({
          productId: p.productId,
          price: p.price,
          order: p.order,
        })),
      })
    } catch (error) {
      console.error('Failed to create campaign:', error)
    }
  }

  return (
    <div className="space-y-8">
      <StepIndicator
        currentStep={currentStep}
        totalSteps={2}
        stepLabels={['Details', 'Products']}
      />

      {currentStep === 1 && (
        <CampaignDetailsStep
          defaultValues={formData.details}
          onNext={handleDetailsNext}
        />
      )}

      {currentStep === 2 && (
        <ProductsStep
          selectedProducts={formData.products}
          onProductsChange={handleProductsChange}
          onNext={handleSubmit}
          onBack={() => setCurrentStep(1)}
          onCreateProduct={() => setShowProductModal(true)}
        />
      )}

      {createCampaign.isError && (
        <div className="mt-4 p-4 bg-destructive/10 text-destructive rounded-md">
          {createCampaign.error instanceof Error
            ? createCampaign.error.message
            : 'Failed to create campaign. Please try again.'}
        </div>
      )}

      <ProductModal
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
        onSuccess={handleProductCreated}
      />
    </div>
  )
}
