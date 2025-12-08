import { Button } from '@/components/ui/button'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
  ItemActions,
} from '@/components/ui/item'
import { Calendar, Pencil, Trash2, ExternalLink } from 'lucide-react'
import type { CampaignWithProducts, Campaign } from '../types'
import { format } from 'date-fns'
import { Link } from '@tanstack/react-router'

interface CampaignItemProps {
  campaign: Campaign | CampaignWithProducts
  onEdit: (campaign: CampaignWithProducts) => void
  onDelete: (campaign: Campaign) => void
}

export function CampaignItem({
  campaign,
  onEdit,
  onDelete,
}: CampaignItemProps) {
  const isActive =
    new Date() >= new Date(campaign.startDate) &&
    new Date() <= new Date(campaign.endDate)

  const isPast = new Date() > new Date(campaign.endDate)

  return (
    <Item className="bg-card text-card-foreground border shadow-sm p-4 block">
      <ItemHeader className="items-start">
        <div
          className={`rounded-full p-2 ${isActive ? 'bg-green-100 text-green-700' : isPast ? 'bg-gray-100 text-gray-500' : 'bg-blue-100 text-blue-700'}`}
        >
          <Calendar className="h-4 w-4" />
        </div>
        <ItemActions>
          {/* View Public Page Link */}
          <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
            <Link
              to="/c/$campaignId"
              params={{ campaignId: campaign.id }}
              target="_blank"
              aria-label={`View public page for ${campaign.name}`}
            >
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onEdit(campaign as CampaignWithProducts)}
            aria-label={`Edit ${campaign.name}`}
          >
            <Pencil className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onDelete(campaign)}
            aria-label={`Delete ${campaign.name}`}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </ItemActions>
      </ItemHeader>
      <ItemContent className="mt-3">
        <ItemTitle className="text-base flex items-center gap-2">
          {campaign.name}
          {isActive && (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
              Active
            </span>
          )}
          {isPast && (
            <span className="text-xs bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full">
              Closed
            </span>
          )}
        </ItemTitle>
        <ItemDescription className="flex flex-col gap-1 mt-2">
          <span className="text-xs">
            Run: {format(new Date(campaign.startDate), 'MMM d')} -{' '}
            {format(new Date(campaign.endDate), 'MMM d, yyyy')}
          </span>
          <span className="text-xs font-medium text-foreground/80">
            Pickup: {format(new Date(campaign.pickupDate), 'MMMM d, yyyy')}
          </span>
        </ItemDescription>
      </ItemContent>
    </Item>
  )
}
