import { createFileRoute } from '@tanstack/react-router'
import { requireAuth } from '@/features/auth/server/auth.server'
import { useCampaigns } from '@/features/campaigns/hooks/use-campaigns'
import { useDeleteCampaign } from '@/features/campaigns/hooks/use-delete-campaign'
import { CampaignModal } from '@/features/campaigns/components/campaign-modal'
import { CampaignItem } from '@/features/campaigns/components/campaign-item'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { PageHeader } from '@/components/page-header'
import { SearchInput } from '@/components/search-input'
import { DeleteConfirmationDialog } from '@/components/delete-confirmation-dialog'
import { Plus, CalendarX } from 'lucide-react'
import { useState } from 'react'
import type { Campaign, CampaignWithProducts } from '@/features/campaigns/types'

export const Route = createFileRoute('/dashboard/campaigns/')({
  component: RouteComponent,
  beforeLoad: async () => {
    await requireAuth()
  },
})

function RouteComponent() {
  const { data: campaigns, isLoading } = useCampaigns()
  const deleteCampaign = useDeleteCampaign()
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCampaignId, setEditingCampaignId] = useState<string | null>(
    null,
  )
  const [deletingCampaign, setDeletingCampaign] = useState<Campaign | null>(
    null,
  )

  const filteredCampaigns = campaigns?.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleEdit = (campaign: CampaignWithProducts) => {
    setEditingCampaignId(campaign.id)
    setIsModalOpen(true)
  }

  const handleDeleteClick = (campaign: Campaign) => {
    setDeletingCampaign(campaign)
  }

  const confirmDelete = async () => {
    if (deletingCampaign) {
      await deleteCampaign.mutateAsync(deletingCampaign.id)
      setDeletingCampaign(null)
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setEditingCampaignId(null)
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl min-h-[calc(100vh-4rem)] pb-20">
      <PageHeader title="Campaigns" description="Manage your sales campaigns">
        <Button
          onClick={() => setIsModalOpen(true)}
          size="sm"
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add Campaign</span>
        </Button>
      </PageHeader>

      <div className="mb-6 sticky top-0 bg-background z-10 py-2 -mx-4 px-4 shadow-sm md:shadow-none md:static md:p-0 md:bg-transparent">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search campaigns..."
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-12 text-muted-foreground">
          <Spinner className="h-8 w-8 mr-2" />
          <span>Loading campaigns...</span>
        </div>
      ) : filteredCampaigns?.length === 0 ? (
        <Empty>
          <EmptyMedia className="text-muted-foreground">
            <CalendarX className="h-10 w-10" />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>No campaigns found</EmptyTitle>
            <EmptyDescription>
              {searchQuery
                ? `No campaigns matching "${searchQuery}" were found.`
                : "You haven't created any campaigns yet."}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={() => setIsModalOpen(true)}>
              Create your first campaign
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
          {filteredCampaigns?.map((campaign) => (
            <CampaignItem
              key={campaign.id}
              campaign={campaign as CampaignWithProducts}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      )}

      <CampaignModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        campaignId={editingCampaignId}
        onSuccess={() => {
          // Query invalidation handles the refresh
        }}
      />

      {deletingCampaign && (
        <DeleteConfirmationDialog
          isOpen={true}
          title="Delete Campaign?"
          description={`This will permanently delete "${deletingCampaign.name}". This action cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeletingCampaign(null)}
          isPending={deleteCampaign.isPending}
        />
      )}
    </div>
  )
}
