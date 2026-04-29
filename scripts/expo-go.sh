#!/usr/bin/env bash
# =============================================================================
# expo-go.sh — One-command launch: db sync → Metro bundler → QR
# =============================================================================
set -euo pipefail

echo ""
echo "  ⚡ Expo Go · SDK 54"
echo "  ====================="
echo ""

# ── 1. Sync database schema ─────────────────────────────────────────────────
if [ -f "drizzle.config.ts" ]; then
  echo "  🗄️  Syncing database schema..."
  pnpm db:push 2>/dev/null && echo "  ✓ Schema up to date" || echo "  ⚠️  db:push skipped (run manually if needed)"
  echo ""
fi

# ── 2. Launch Expo ──────────────────────────────────────────────────────────
if [ -n "${EXPO_PUBLIC_NGROK_AUTH_TOKEN:-}" ]; then
  echo "  🔗 Tunnel mode (ngrok)"
  echo ""
  exec npx expo start --tunnel
else
  echo "  📡 LAN mode (set EXPO_PUBLIC_NGROK_AUTH_TOKEN for tunnel)"
  echo ""
  exec npx expo start
fi
