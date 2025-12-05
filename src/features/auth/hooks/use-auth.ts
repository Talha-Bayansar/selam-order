import { authClient } from '@/lib/auth/auth-client'

export function useAuth() {
  const session = authClient.useSession()

  return {
    session: session.data,
    user: session.data?.user,
    isLoading: session.isPending,
    signIn: authClient.signIn.email,
    signOut: authClient.signOut,
  }
}
