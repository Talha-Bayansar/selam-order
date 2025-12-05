import { createServerFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'
import { redirect } from '@tanstack/react-router'
import { auth } from '@/lib/auth/auth'
import { db } from '@/db'
import { user } from '@/db/schema'

export const getSession = createServerFn().handler(async () => {
  const request = getRequest()
  return await auth.api.getSession({ headers: request.headers })
})

export const requireAuth = createServerFn().handler(async () => {
  const session = await getSession()

  if (!session?.user) {
    throw redirect({
      to: '/login',
    })
  }

  return session
})

export const checkUserExists = createServerFn().handler(async () => {
  const users = await db.select().from(user).limit(1)
  return users.length > 0
})

export const createTestUser = createServerFn().handler(async () => {
  // Check if any user already exists
  const users = await db.select().from(user).limit(1)

  if (users.length > 0) {
    throw new Error('A user already exists. Cannot create test user.')
  }

  // Create the test user using better-auth
  const result = await auth.api.signUpEmail({
    body: {
      email: 'test@email.com',
      password: 'tester123',
      name: 'Test User',
    },
  })

  return result
})
