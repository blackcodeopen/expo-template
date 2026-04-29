// Sentry — crash reporting (opt-in, zero-config until activated)
// To enable: set EXPO_PUBLIC_SENTRY_DSN in .env.local and uncomment below:
//
//   import * as Sentry from '@sentry/react-native'
//   Sentry.init({ dsn: process.env.EXPO_PUBLIC_SENTRY_DSN })
//   export { Sentry }
//
// The stub below is a safe noop until you're ready to ship.

export const sentryConfig = {
  ready: false,
  init: () => {},
}
