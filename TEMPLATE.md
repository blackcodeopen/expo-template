# Expo Template — Universal AI Agent Bootstrap

**Location:** `/home/leandro/2_Projects/expo-template`
**Target agents:** Claude Code, OpenCode, Codex, Hermes
**Purpose:** Bootstrap production-ready Expo SDK 54 apps with auth, database, AI chat, real-time, testing, CI/CD, and offline support.

## Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Expo SDK + expo-router | 54 |
| Auth | better-auth + @better-auth/expo | ^1.3.28 |
| Database | drizzle-orm + expo-sqlite (SQLite) | ^0.38 / ^15 |
| AI | Vercel AI SDK (`ai` + `@ai-sdk/react`) | ^4.3 |
| Real-time | Pusher | ^8.4 |
| State | TanStack React Query | ^5.85 |
| UI | React Native 0.81 + lucide-react-native | — |
| Animation | react-native-reanimated 4 | ~4.1 |
| Testing | Jest + React Native Testing Library | ^29 / ^12.5 |
| Crash Reporting | Sentry (ready to activate) | ~6.7 |
| CI/CD | GitHub Actions | — |

## Quick Start (for any AI agent)

### 1. Copy the template

```bash
cp -r /home/leandro/2_Projects/expo-template /home/leandro/2_Projects/<app-name>
cd /home/leandro/2_Projects/<app-name>
```

### 2. Clean template-specific artifacts

```bash
rm -rf .git node_modules pnpm-lock.yaml
```

### 3. Update metadata

Edit these files to match the new app:
- `app.json` → `name`, `slug`, `scheme`, `bundleIdentifier`, `package`
- `package.json` → `name`, `description`

### 4. Install dependencies

```bash
pnpm install
```

### 5. Set up environment

```bash
cp .env.example .env.local
# Fill in required keys (EXPO_PUBLIC_API_URL, EXPO_PUBLIC_BETTER_AUTH_URL, etc.)
```

### 6. Initialize database

```bash
pnpm db:generate   # Generate migration files
pnpm db:push       # Push schema to SQLite
```

### 7. Start developing

```bash
pnpm start         # Expo dev server (LAN)
pnpm go            # One-command launch with tunnel + QR
pnpm start:tunnel  # With ngrok tunnel for external access
pnpm web           # Web only
```

## File Structure

```
expo-template/
├── app/                        # Expo Router (file-based routing)
│   ├── _layout.tsx             # Root layout with ErrorBoundary + OfflineBanner + FloatingChatWrapper
│   ├── index.tsx               # Home screen
│   ├── +not-found.tsx          # 404 screen
│   └── __tests__/
│       └── index.test.tsx      # Home screen tests
├── src/                        # Application source
│   ├── index.ts                # Barrel exports
│   ├── db/
│   │   ├── schema.ts           # Drizzle schema (users, sessions, accounts)
│   │   ├── index.ts            # DB client (drizzle + expo-sqlite)
│   │   └── __tests__/
│   │       └── schema.test.ts  # Schema validation tests
│   ├── lib/
│   │   ├── auth.ts             # better-auth client
│   │   ├── auth-provider.tsx   # React auth context provider
│   │   ├── sentry.ts           # Sentry crash reporting (ready to activate)
│   │   └── __tests__/
│   │       └── auth-provider.test.tsx  # Auth provider tests
│   └── components/
│       ├── ErrorBoundary.tsx    # Crash boundary with retry
│       ├── OfflineBanner.tsx    # Animated offline indicator
│       └── index.ts            # Components barrel
├── features/
│   └── floating-chat/          # AI chat overlay (floating button + modal)
│       ├── index.ts
│       ├── FloatingChatWrapper.tsx
│       ├── ChatScreen.tsx       # AI chat with Vercel AI SDK useChat
│       ├── DraggableFloatingButton.tsx
│       ├── lib/
│       │   ├── api.ts           # API helpers for chat endpoints
│       │   └── polyfills.ts     # Expo polyfills
│       ├── components/
│       │   └── ClaudeCodeMessage.tsx
│       └── __tests__/
├── scripts/
│   ├── expo-go.sh              # One-command Expo Go launcher
│   └── qr-display.js           # QR code display helper
├── .github/
│   └── workflows/
│       └── ci.yml              # CI: lint → typecheck → test → build
├── __mocks__/
│   └── modules.ts              # Global mocks for testing
├── drizzle.config.ts           # Drizzle Kit configuration
├── jest.config.js              # Jest configuration
├── jest.setup.ts               # Jest setup + global mocks
├── eas.json                    # EAS Build config (dev/preview/production)
├── app.json                    # Expo config
├── package.json                # Dependencies + scripts
├── tsconfig.json
├── babel.config.js
├── .env.example                # Environment template
└── .gitignore
```

## Environment Variables

Copy `.env.example` → `.env.local` and fill in:

| Variable | Required | Purpose |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | Yes | Backend API URL |
| `EXPO_PUBLIC_BETTER_AUTH_URL` | Yes | Better auth endpoint |
| `EXPO_PUBLIC_PROJECT_ID` | Optional | Project ID for AI chat context |
| `EXPO_PUBLIC_PUSHER_KEY` | Optional | Pusher real-time key |
| `EXPO_PUBLIC_PUSHER_CLUSTER` | Optional | Pusher cluster (default: us2) |
| `EXPO_PUBLIC_CONVEX_URL` | Optional | Convex backend URL |
| `EXPO_PUBLIC_GOOGLE_CLIENT_ID` | Optional | Google OAuth client ID |
| `EXPO_PUBLIC_SENTRY_DSN` | Optional | Sentry DSN for crash reporting |
| `EXPO_PUBLIC_NGROK_AUTH_TOKEN` | Optional | ngrok auth token for tunnel mode |

## Key Commands

```bash
# Development
pnpm start                # Expo dev server (LAN)
pnpm go                   # ⭐ One-command launch (tunnel + QR)
pnpm web                  # Web only

# Testing
pnpm test                 # Run all tests
pnpm test:watch           # Watch mode
pnpm test:coverage        # With coverage report
pnpm typecheck            # TypeScript check

# Database
pnpm db:generate          # Generate drizzle migrations
pnpm db:push              # Push schema to SQLite
pnpm db:studio            # Open Drizzle Studio (browser)
pnpm db:migrate           # Run migrations

# Build & Deploy
pnpm build                # Expo export (all platforms)
pnpm lint                 # Expo lint
pnpm eas:dev              # EAS Build — development client
pnpm eas:preview          # EAS Build — preview
pnpm eas:prod             # EAS Build — production
```

## Features Included

### 🔴 Expo Go Ready
- `pnpm go` — one command launches tunnel + displays connection info
- `pnpm qr` — generates QR code for Expo Go scanning
- `eas.json` — preconfigured for dev client, preview, and production builds
- Deep link support via `expo-linking`

### 🧪 Testing (Jest + RNTL)
- **Schema tests** — validates drizzle table structure
- **Auth tests** — session loading, sign in/out, provider integration
- **Component tests** — home screen rendering
- **70% coverage threshold** enforced in CI
- Pre-configured mocks for all major dependencies

### 🛡️ Error Boundary
- Catches unhandled React errors
- Shows fallback UI with "Try Again" button
- Optional `onError` callback for logging
- Wraps entire app in `_layout.tsx`

### 📡 Offline Detection
- Animated banner when internet is unavailable
- Uses `@react-native-community/netinfo`
- Auto-slides in/out with smooth animation
- Zero config — works out of the box

### 🔥 Crash Reporting (Sentry)
- `@sentry/react-native` pre-installed
- Configuration ready in `src/lib/sentry.ts`
- Set `EXPO_PUBLIC_SENTRY_DSN` to activate
- Includes performance tracing + native crash detection

### ⚡ CI/CD (GitHub Actions)
- **Lint** → ESLint + Expo lint
- **Type Check** → `tsc --noEmit`
- **Tests** → Jest with coverage upload
- **Build Check** → `expo export --platform web`
- Runs on push to `main`/`develop` and all PRs

## AI Agent Instructions

### For Claude Code
```bash
cd /home/leandro/2_Projects/<app-name>
# Claude Code will auto-detect package.json, tsconfig, jest.config.js
# Prompt: "Build a [feature] following the template conventions. Use drizzle-orm for DB, better-auth for auth, and add tests."
```

### For OpenCode
```bash
opencode "Bootstrap from /home/leandro/2_Projects/expo-template. Rename to my-app, install deps, run tests, and build [feature] using drizzle + better-auth"
```

### For Codex
```bash
codex "Copy /home/leandro/2_Projects/expo-template to /home/leandro/2_Projects/my-app. Clean artifacts, pnpm install, verify tests pass with pnpm test, then implement [feature]"
```

### For Hermes
Loads `expo-template-bootstrap` skill automatically. Hermes reads this TEMPLATE.md and follows the bootstrap workflow.

## Architecture Decisions

### Why SQLite (not PostgreSQL)?
Expo apps run on-device. SQLite via `expo-sqlite` is the local-first approach. drizzle-orm handles schema + migrations. For server sync, use Convex or a REST API.

### Why better-auth + expo?
better-auth provides OAuth flows, session management, and secure token storage via `expo-secure-store`. The `@better-auth/expo` plugin handles the Expo-specific integration.

### Why FloatingChatWrapper?
The floating chat button + modal gives users (and AI agents) an in-app AI assistant. It uses the Vercel AI SDK's `useChat` hook. Works with any backend that implements the AI SDK protocol.

### Why ErrorBoundary + OfflineBanner built-in?
Production apps need resilience. These are opt-out (remove from `_layout.tsx` if not needed). Both are lightweight and tested.

## Updating the Template

When adding new features:
1. Test in a fresh bootstrap first (`cp -r` → `pnpm install` → `pnpm test`)
2. Update this TEMPLATE.md
3. Update the Hermes skill (`expo-template-bootstrap`)
4. Run `pnpm test:coverage` to verify coverage thresholds
5. Run `pnpm install` to regenerate pnpm-lock.yaml

## Pitfalls

- **pnpm-lock.yaml**: Remove it when copying — regenerate with `pnpm install` in the new project
- **expo-sqlite**: Requires Expo SDK 52+. Uses `expo-sqlite/next` import path
- **better-auth baseURL**: Must point to a running auth server. For local dev, run the RNVC web app (`pnpm dev:3210` in react-native-vibe-code)
- **FloatingChatWrapper**: Uses `EXPO_PUBLIC_PROJECT_ID` env var. Set it to enable AI chat features
- **Jest transforms**: `transformIgnorePatterns` in jest.config.js must include all native modules. Add new native deps there if tests fail
- **Sentry**: Pre-installed but inactive. Set `EXPO_PUBLIC_SENTRY_DSN` + uncomment `src/lib/sentry.ts` to enable
- **EAS Build**: Replace `{{APPLE_ID}}`, `{{ASC_APP_ID}}`, `{{APPLE_TEAM_ID}}` in `eas.json` before submitting
