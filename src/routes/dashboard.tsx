import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireAuth } from '@/features/auth/server/auth.server'
import { DashboardNav } from '@/components/dashboard-nav'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
  beforeLoad: async () => {
    await requireAuth()
  },
})

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pb-20">
        <Outlet />
      </main>
      <DashboardNav />
    </div>
  )
}
