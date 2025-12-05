import { createFileRoute, redirect } from '@tanstack/react-router'
import { getSession } from '@/features/auth/server/auth.server'
import { LoginForm } from '@/features/auth/components/login-form'

export const Route = createFileRoute('/login')({
  component: LoginPage,
  beforeLoad: async () => {
    const session = await getSession()
    if (session?.user) {
      throw redirect({
        to: '/dashboard',
      })
    }
  },
})

function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  )
}
