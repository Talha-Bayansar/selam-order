import { useQuery } from '@tanstack/react-query'
import { getCampaign } from '../server/campaign.server'

export function useCampaign(campaignId: string) {
  return useQuery({
    queryKey: ['campaign', campaignId],
    queryFn: () => getCampaign({ data: { campaignId } }),
    enabled: !!campaignId,
  })
}
