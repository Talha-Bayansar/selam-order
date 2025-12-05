import { createFileRoute, redirect, useRouter } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import {
  checkUserExists,
  createTestUser,
} from '@/features/auth/server/auth.server'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const Route = createFileRoute('/setup')({
  component: SetupPage,
  beforeLoad: async () => {
    const userExists = await checkUserExists()
    if (userExists) {
      throw redirect({
        to: '/login',
      })
    }
  },
})

function SetupPage() {
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: createTestUser,
    onSuccess: async () => {
      await router.invalidate()
      router.navigate({ to: '/login' })
    },
  })

  const handleCreateTestUser = () => {
    mutation.mutate(undefined)
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Initial Setup</CardTitle>
            <CardDescription>
              Create the initial test user to get started with the application.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-md bg-muted p-4">
                <p className="text-sm font-medium mb-2">
                  Test User Credentials:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Email: test@email.com</li>
                  <li>Password: tester123</li>
                </ul>
              </div>
              {mutation.isError && (
                <div className="text-sm text-destructive rounded-md bg-destructive/10 p-3">
                  {mutation.error instanceof Error
                    ? mutation.error.message
                    : 'An unexpected error occurred'}
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleCreateTestUser}
              className="w-full"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? 'Creating user...' : 'Create Test User'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
