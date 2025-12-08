import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getPublicCampaign } from '@/features/campaigns/server/campaign.server'
import { Spinner } from '@/components/ui/spinner'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { ShoppingBag, Calendar, Clock, MapPin, AlertCircle } from 'lucide-react'

export const Route = createFileRoute('/c/$campaignId')({
  component: PublicCampaignPage,
})

function PublicCampaignPage() {
  const { campaignId } = Route.useParams()

  const {
    data: campaign,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['public-campaign', campaignId],
    queryFn: () => getPublicCampaign({ data: { campaignId } }),
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    )
  }

  if (error || !campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Empty>
          <EmptyMedia className="text-destructive">
            <AlertCircle className="h-10 w-10" />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>Campaign Not Found</EmptyTitle>
            <EmptyDescription>
              We couldn't find the campaign you're looking for. It may have been
              closed or removed.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    )
  }

  const isActive =
    new Date() >= new Date(campaign.startDate) &&
    new Date() <= new Date(campaign.endDate)

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <div className="bg-primary/5 py-12 px-4 text-center border-b">
        <div className="container mx-auto max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight mb-4">
            {campaign.name}
          </h1>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>
                Order by {format(new Date(campaign.endDate), 'MMM d, yyyy')}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>
                Pickup on {format(new Date(campaign.pickupDate), 'MMM d, yyyy')}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl space-y-8">
        {/* Products List */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Available Products</h2>
          <div className="grid gap-4">
            {campaign.campaignProducts.map((cp) => (
              <Card key={cp.id} className="overflow-hidden">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-16 w-16 bg-muted rounded-md flex items-center justify-center shrink-0">
                    <ShoppingBag className="h-8 w-8 text-muted-foreground/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{cp.product.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {cp.product.type}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">
                      €{parseFloat(cp.price).toFixed(2)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Action Area */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:relative md:border-0 md:bg-transparent md:p-0">
          <div className="max-w-2xl mx-auto">
            {isActive ? (
              <Button size="lg" className="w-full text-lg h-12">
                Place Order
              </Button>
            ) : (
              <Button size="lg" className="w-full text-lg h-12" disabled>
                Campaign Closed
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
