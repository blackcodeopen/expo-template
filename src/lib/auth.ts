// Better Auth Client — configured for Expo
// Uses expo-secure-store for token storage
import { createAuthClient } from 'better-auth/client'
import { expoClient } from '@better-auth/expo/client'
import * as SecureStore from 'expo-secure-store'

export const authClient = createAuthClient({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3210',
  plugins: [
    expoClient({
      storage: SecureStore,
    }),
  ],
})

export const { signIn, signOut, signUp, useSession, getSession } = authClient
