import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import { createCampaign } from '../server/campaign.server'
import type { CampaignFormValues } from '../utils/campaign-schema'

export function useCreateCampaign() {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: (input: CampaignFormValues) =>
      createCampaign({
        data: input,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] })
      router.navigate({ to: '/dashboard' })
    },
  })
}
