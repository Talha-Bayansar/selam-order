import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateCampaign } from '../server/campaign.server'
import type { CampaignFormValues } from '../utils/campaign-schema'

interface UpdateCampaignArgs {
  campaignId: string
  data: CampaignFormValues
}

export function useUpdateCampaign() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ campaignId, data }: UpdateCampaignArgs) =>
      updateCampaign({ data: { campaignId, data } }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] })
      queryClient.invalidateQueries({ queryKey: ['campaign', data.id] })
    },
  })
}
