import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteCampaign } from '../server/campaign.server'

export function useDeleteCampaign() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (campaignId: string) =>
      deleteCampaign({ data: { campaignId } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] })
    },
  })
}
