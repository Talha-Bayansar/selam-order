import { useQuery } from '@tanstack/react-query'
import { listCampaigns } from '../server/campaign.server'

export function useCampaigns() {
  return useQuery({
    queryKey: ['campaigns'],
    queryFn: () => listCampaigns(),
  })
}
