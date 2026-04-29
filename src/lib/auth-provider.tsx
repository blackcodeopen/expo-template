// Auth Provider — wraps app with session context
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { authClient } from './auth'
import type { Session } from 'better-auth'

interface AuthContextType {
  session: Session | null
  isLoading: boolean
  signIn: (provider: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  isLoading: true,
  signIn: async () => {},
  signOut: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    authClient.getSession().then(({ data }) => {
      setSession(data?.session ?? null)
      setIsLoading(false)
    })
  }, [])

  const handleSignIn = async (provider: string) => {
    await authClient.signIn.social({ provider })
  }

  const handleSignOut = async () => {
    await authClient.signOut()
    setSession(null)
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        isLoading,
        signIn: handleSignIn,
        signOut: handleSignOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
