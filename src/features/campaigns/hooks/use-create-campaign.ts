import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCampaign } from '../server/campaign.server'
import type { CampaignFormValues } from '../utils/campaign-schema'

export function useCreateCampaign() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CampaignFormValues) =>
      createCampaign({
        data: input,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] })
    },
  })
}
