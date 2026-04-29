// Barrel exports — single import for the entire template surface
export { db } from './db'
export * from './db/schema'
export { authClient, signIn, signOut, signUp, useSession, getSession } from './lib/auth'
export { AuthProvider, useAuth } from './lib/auth-provider'
export { AppProviders } from './providers'
export { ErrorBoundary } from './components/ErrorBoundary'
export { OfflineBanner } from './components/OfflineBanner'
export { sentryConfig } from './lib/sentry'
