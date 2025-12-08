import { useCreateCampaign } from '../hooks/use-create-campaign'
import { useUpdateCampaign } from '../hooks/use-update-campaign'
import { useCampaign } from '../hooks/use-campaign'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Spinner } from '@/components/ui/spinner'
import { CampaignForm } from './campaign-form'

interface CampaignModalProps {
  isOpen: boolean
  onClose: () => void
  campaignId?: string | null
  onSuccess?: (campaign: any) => void
}

export function CampaignModal({
  isOpen,
  onClose,
  campaignId,
  onSuccess,
}: CampaignModalProps) {
  const createCampaign = useCreateCampaign()
  const updateCampaign = useUpdateCampaign()
  const isEditing = !!campaignId

  const { data: campaign, isLoading: isLoadingCampaign } = useCampaign(
    campaignId || '',
  )

  const handleSubmit = async (data: {
    name: string
    startDate: Date
    endDate: Date
    pickupDate: Date
    products: Array<{
      productId: string
      price: number
      order: number
    }>
  }) => {
    try {
      let result
      if (isEditing && campaign) {
        result = await updateCampaign.mutateAsync({
          campaignId: campaign.id,
          data,
        })
      } else {
        result = await createCampaign.mutateAsync(data)
      }

      onSuccess?.(result)
      onClose()
    } catch (error) {
      console.error('Failed to save campaign:', error)
      throw error
    }
  }

  const handleClose = () => {
    onClose()
  }

  const isPending = createCampaign.isPending || updateCampaign.isPending
  const isLoadingData = isEditing && isLoadingCampaign

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-2xl max-h-[90vh] flex flex-col">
          <DrawerHeader>
            <DrawerTitle>
              {isEditing ? 'Edit Campaign' : 'Create New Campaign'}
            </DrawerTitle>
            <DrawerDescription>
              {isEditing
                ? 'Update campaign details and products'
                : 'Set up a new sales campaign'}
            </DrawerDescription>
          </DrawerHeader>

          {isLoadingData ? (
            <div className="flex-1 flex items-center justify-center min-h-[200px]">
              <Spinner className="h-8 w-8" />
            </div>
          ) : (
            <CampaignForm
              campaign={campaign || undefined}
              isEditing={isEditing}
              onSubmit={handleSubmit}
              onCancel={handleClose}
              isPending={isPending}
            />
          )}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
