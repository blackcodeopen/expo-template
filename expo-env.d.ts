/// <reference types="expo" />
/// <reference types="expo/types" />

declare module '*.png' {
  const value: import('react-native').ImageSourcePropType
  export default value
}

declare module '*.jpg' {
  const value: import('react-native').ImageSourcePropType
  export default value
}

declare module '*.ttf' {
  const value: string
  export default value
}

// ── Missing type declarations ──────────────────────────
declare module '@ungap/structured-clone'
declare module 'react-native/Libraries/Utilities/PolyfillFunctions'
declare module 'expo-sqlite/next' {
  export * from 'expo-sqlite'
}

declare namespace NodeJS {
  interface ProcessEnv {
    EXPO_PUBLIC_API_URL: string
    EXPO_PUBLIC_BETTER_AUTH_URL: string
    EXPO_PUBLIC_PROJECT_ID: string
    EXPO_PUBLIC_PUSHER_KEY: string
    EXPO_PUBLIC_PUSHER_CLUSTER: string
    EXPO_PUBLIC_CONVEX_URL: string
    EXPO_PUBLIC_GOOGLE_CLIENT_ID: string
    EXPO_PUBLIC_SENTRY_DSN: string
    EXPO_PUBLIC_NGROK_AUTH_TOKEN: string
    EXPO_PUBLIC_AI_API_URL: string
  }
}
