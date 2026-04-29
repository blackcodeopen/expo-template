// AppProviders — single composition point for all context providers.
// Wrap your root layout with <AppProviders> and get auth, error handling,
// offline detection, and AI chat in one shot. Zero boilerplate.
import React, { type ReactNode } from 'react'
import { AuthProvider } from '@/src/lib/auth-provider'
import { ErrorBoundary } from '@/src/components/ErrorBoundary'
import { OfflineBanner } from '@/src/components/OfflineBanner'
import { FloatingChatWrapper } from '@/features/floating-chat'

interface AppProvidersProps {
  children: ReactNode
  /** Custom fallback for ErrorBoundary. Defaults to built-in crash screen. */
  errorFallback?: ReactNode
  /** Called when ErrorBoundary catches an unhandled error. */
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
}

export function AppProviders({ children, errorFallback, onError }: AppProvidersProps) {
  return (
    <ErrorBoundary fallback={errorFallback} onError={onError}>
      <AuthProvider>
        <FloatingChatWrapper>
          <OfflineBanner />
          {children}
        </FloatingChatWrapper>
      </AuthProvider>
    </ErrorBoundary>
  )
}

// Re-export for convenience
export { ErrorBoundary } from '@/src/components/ErrorBoundary'
export { OfflineBanner } from '@/src/components/OfflineBanner'
export { AuthProvider, useAuth } from '@/src/lib/auth-provider'
export { FloatingChatWrapper } from '@/features/floating-chat'
