import { createFileRoute } from '@tanstack/react-router'
import { requireAuth } from '@/features/auth/server/auth.server'
import { CampaignSetupForm } from '@/features/campaigns/components/campaign-setup-form'
import { PageHeader } from '@/components/page-header'

export const Route = createFileRoute('/dashboard/campaigns/new/')({
  component: CampaignNewPage,
  beforeLoad: async () => {
    // Auth is handled by layout but keeping for safety if accessed directly (though layout wrapper would still trigger)
    // Actually, redundancy is fine.
    await requireAuth()
  },
})

function CampaignNewPage() {
  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <PageHeader
        title="New Campaign"
        description="Set up your campaign details and products"
        backTo="/dashboard/campaigns"
      />
      <div className="bg-background rounded-lg border shadow-sm p-6">
        <CampaignSetupForm />
      </div>
    </div>
  )
}
