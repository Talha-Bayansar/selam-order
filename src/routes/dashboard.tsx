import { createFileRoute } from '@tanstack/react-router'
import { requireAuth } from '@/features/auth/server/auth.server'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
  beforeLoad: async () => {
    // requireAuth will throw redirect if not authenticated
    await requireAuth()
  },
})

function DashboardPage() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground mt-2">Welcome to your dashboard.</p>
    </div>
  )
}
