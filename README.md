# Expo Template — Universal AI Agent Bootstrap

Production-ready Expo SDK 54 template designed for AI coding agents.

## Stack

**Expo 54** · **better-auth** · **drizzle-orm** · **Vercel AI SDK** · **Pusher** · **Jest + RNTL** · **Sentry** · **GitHub Actions**

## Features

| Category | What's Included |
|---|---|
| 🔴 Expo Go | One-command launch (`pnpm go`), tunnel + QR, EAS config |
| 🔐 Auth | better-auth + OAuth + secure storage |
| 🗄️ Database | drizzle-orm + expo-sqlite with migrations |
| 🤖 AI Chat | Floating chat overlay with Vercel AI SDK |
| 🧪 Testing | Jest + React Native Testing Library, 70% coverage |
| 🛡️ Safety | Error Boundary + Offline Banner built-in |
| 🔥 Monitoring | Sentry pre-installed (1 env var to activate) |
| ⚡ CI/CD | GitHub Actions: lint → typecheck → test → build |

## Quick Start

```bash
cp -r /home/leandro/2_Projects/expo-template my-app
cd my-app
rm -rf .git node_modules pnpm-lock.yaml
cp .env.example .env.local
pnpm install
pnpm db:generate && pnpm db:push
pnpm test  # verify everything works
pnpm go    # launch with Expo Go
```

## AI Agent Usage

| Agent | Approach |
|---|---|
| **Claude Code** | Auto-detects configs. Prompt with feature + stack constraints |
| **OpenCode** | `opencode "Bootstrap from expo-template and build [feature]"` |
| **Codex** | `codex "Copy expo-template, install deps, test, implement [feature]"` |
| **Hermes** | Loads `expo-template-bootstrap` skill automatically |

## Documentation

Full guide: [`TEMPLATE.md`](./TEMPLATE.md) (186+ lines of detailed instructions)

## Scripts

```bash
pnpm go          # Expo Go one-command launcher
pnpm test        # Run all tests
pnpm test:watch  # Watch mode
pnpm db:push     # Push DB schema
pnpm db:studio   # Drizzle Studio GUI
pnpm eas:dev     # EAS Build (development)
```

## License

MIT — use freely for any project.
