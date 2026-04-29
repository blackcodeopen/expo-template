// Jest setup — runs before each test suite
// ── Mock expo-font ───────────────────────────────────
jest.mock('expo-font', () => ({
  useFonts: () => [true],
  isLoaded: () => true,
  loadAsync: jest.fn(),
}))

// ── Mock expo-router ─────────────────────────────────
jest.mock('expo-router', () => ({
  Stack: {
    Screen: ({ children }: any) => children,
    Navigator: ({ children }: any) => children,
  },
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  useLocalSearchParams: () => ({}),
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }),
  Link: ({ children }: any) => children,
}))

// ── Mock expo-sqlite ─────────────────────────────────
jest.mock('expo-sqlite', () => ({
  openDatabaseSync: jest.fn(() => ({
    execSync: jest.fn(),
    runSync: jest.fn(),
    getFirstSync: jest.fn(),
    getAllSync: jest.fn(() => []),
  })),
}))

// ── Mock expo-secure-store ───────────────────────────
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}))

// ── Mock react-native-gesture-handler ────────────────
jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: ({ children }: any) => children,
  Gesture: {
    Pan: () => ({
      minDistance: () => ({ onBegin: () => ({ onChange: () => ({ onEnd: () => {} }) }) }),
    }),
    Tap: () => ({ onEnd: () => {} }),
    Exclusive: (...args: any[]) => args[0],
  },
}))

// ── Mock react-native-reanimated ─────────────────────
jest.mock('react-native-reanimated', () => ({
  useSharedValue: (val: any) => ({ value: val, get: () => val, set: () => {} }),
  useAnimatedStyle: () => ({}),
  withSpring: (val: any) => val,
  runOnJS: (fn: any) => fn,
  default: {
    View: ({ children }: any) => children,
  },
}))

// ── Mock AsyncStorage ────────────────────────────────
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
}))

// ── Mock NetInfo ─────────────────────────────────────
jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(() => jest.fn()),
  fetch: jest.fn(() =>
    Promise.resolve({ isConnected: true, isInternetReachable: true, type: 'wifi' })
  ),
}))

// ── Mock expo-web-browser ────────────────────────────
jest.mock('expo-web-browser', () => ({
  openAuthSessionAsync: jest.fn(() => Promise.resolve({ type: 'success', url: 'test://callback' })),
  dismissAuthSession: jest.fn(),
}))

// ── Mock expo-linking ────────────────────────────────
jest.mock('expo-linking', () => ({
  createURL: jest.fn((path: string) => `exp://localhost:8081${path}`),
  useURL: jest.fn(() => null),
}))

// ── Mock expo-constants ──────────────────────────────
jest.mock('expo-constants', () => ({
  expoConfig: { name: 'TestApp', slug: 'test-app' },
  manifest: {},
}))

// ── Mock lucide-react-native (icons) ─────────────────
jest.mock('lucide-react-native', () => ({
  X: 'X',
  RefreshCw: 'RefreshCw',
  MessageCircle: 'MessageCircle',
  Wifi: 'Wifi',
  WifiOff: 'WifiOff',
  AlertTriangle: 'AlertTriangle',
}))

// ── Global fetch mock ────────────────────────────────
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({}),
    text: () => Promise.resolve(''),
    status: 200,
  })
) as any
