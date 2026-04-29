// Jest configuration for Expo SDK 54 + TypeScript (pnpm compatible)
const expoPreset = require('jest-expo/jest-preset')

// Additional packages that need Babel transform beyond what jest-expo covers
const extraPackages = [
  'drizzle-orm',
  'better-auth',
  '@better-auth',
  'lucide-react-native',
  'sonner-native',
  'pusher-js',
  'react-native-reanimated',
  'react-native-gesture-handler',
  'react-native-screens',
  'react-native-safe-area-context',
  'react-native-svg',
  'react-native-web',
  '@react-native/js-polyfills',
  '@react-native/assets-registry',
  '@react-native/virtualized-lists',
]

module.exports = {
  ...expoPreset,
  transformIgnorePatterns: [
    // Merge extra packages into the jest-expo preset's pattern
    expoPreset.transformIgnorePatterns[0].replace(
      'native-base))',
      `native-base|${extraPackages.join('|')}))`
    ),
    expoPreset.transformIgnorePatterns[1],
  ],
  setupFiles: [...(expoPreset.setupFiles || []), './jest.setup.ts'],
  moduleNameMapper: {
    ...expoPreset.moduleNameMapper,
    '^@/(.*)$': '<rootDir>/$1',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    'app/**/*.{ts,tsx}',
    'features/**/*.{ts,tsx}',
    '!**/__tests__/**',
    '!**/node_modules/**',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
}
