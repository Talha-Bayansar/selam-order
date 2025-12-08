import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardPage,
})

function DashboardPage() {
  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Selam Order</h1>
        <p className="text-muted-foreground max-w-[600px]">
          Welcome to your dashboard. Use the navigation bar below to manage your
          campaigns and products.
        </p>
      </div>
    </div>
  )
}
