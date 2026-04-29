#!/usr/bin/env bash
# =============================================================================
# scaffold.sh — Expo Template Bootstrap (Arch Linux + Hyprland optimized)
# =============================================================================
# Usage: bash scaffold.sh my-app-name
# Result: ~/2_Projects/my-app-name/ ready to run with `pnpm go`
# =============================================================================
set -euo pipefail

# ── Colors ──────────────────────────────────────────────────────────────────
RED='\033[0;31m'; GREEN='\033[0;32m'; CYAN='\033[0;36m'; BOLD='\033[1m'; NC='\033[0m'
info()  { echo -e "${CYAN}→${NC} $*"; }
ok()    { echo -e "${GREEN}✓${NC} $*"; }
err()   { echo -e "${RED}✗${NC} $*"; exit 1; }

# ── Args ────────────────────────────────────────────────────────────────────
APP_NAME="${1:-}"
TEMPLATE_DIR="${EXPO_TEMPLATE_DIR:-$HOME/2_Projects/expo-template}"
TARGET_DIR="${EXPO_TARGET_DIR:-$HOME/2_Projects/$APP_NAME}"

if [ -z "$APP_NAME" ]; then
  echo "Usage: scaffold.sh <app-name>"
  echo "  Example: scaffold.sh my-awesome-app"
  exit 1
fi

# ── Pre-flight checks ───────────────────────────────────────────────────────
echo ""
echo -e "${BOLD}══ Expo Template Scaffolder ══${NC}"
echo ""

[ -d "$TEMPLATE_DIR" ] || err "Template not found at $TEMPLATE_DIR"
[ -d "$TARGET_DIR" ] && err "Target already exists: $TARGET_DIR. Remove it first."

command -v pnpm  &>/dev/null || err "pnpm not installed. Install with: npm i -g pnpm"
command -v node  &>/dev/null || err "node not installed. Install with: sudo pacman -S nodejs"

# ── 1. Copy template ────────────────────────────────────────────────────────
info "Copying template → $TARGET_DIR"
cp -r "$TEMPLATE_DIR" "$TARGET_DIR"
cd "$TARGET_DIR"

# ── 2. Clean artifacts ──────────────────────────────────────────────────────
info "Cleaning template artifacts"
rm -rf .git node_modules pnpm-lock.yaml drizzle/

# ── 3. Update metadata ──────────────────────────────────────────────────────
info "Updating project metadata"
APP_SLUG=$(echo "$APP_NAME" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]/-/g')

# app.json
sed -i "s/\"ExpoTemplate\"/\"$APP_NAME\"/" app.json
sed -i "s/\"expo-template\"/\"$APP_SLUG\"/" app.json
sed -i "s/\"expotemplate\"/\"$APP_SLUG\"/g" app.json
sed -i "s/com\.template\.expotemplate/com.$APP_SLUG.app/" app.json

# package.json
sed -i "s/\"expo-template\"/\"$APP_SLUG\"/" package.json
sed -i "s/Universal Expo SDK 54 template.*/\"$APP_NAME — bootstrapped from expo-template\"/" package.json

# ── 4. Environment setup ────────────────────────────────────────────────────
info "Setting up environment"
cp .env.example .env.local

# ── 5. Install dependencies ─────────────────────────────────────────────────
info "Installing dependencies (pnpm install)"
pnpm install --loglevel=error

# ── 6. Database initialization ──────────────────────────────────────────────
info "Initializing database"
mkdir -p drizzle
pnpm db:generate 2>/dev/null || info "db:generate skipped (check drizzle.config.ts)"
pnpm db:push 2>/dev/null || info "db:push skipped (no device connected)"

# ── 7. First typecheck ──────────────────────────────────────────────────────
info "Running typecheck"
pnpm typecheck 2>&1 | tail -5 || info "Typecheck has warnings — fix in your IDE"

# ── 8. Run tests ────────────────────────────────────────────────────────────
info "Running test suite"
pnpm test -- --passWithNoTests 2>&1 | tail -10 || info "Tests have issues — see output above"

# ── 9. Summary ──────────────────────────────────────────────────────────────
echo ""
echo -e "${BOLD}${GREEN}══ Project ready! ══${NC}"
echo ""
echo -e "  ${BOLD}Path:${NC}     $TARGET_DIR"
echo -e "  ${BOLD}Name:${NC}     $APP_NAME"
echo -e "  ${BOLD}Slug:${NC}     $APP_SLUG"
echo ""
echo -e "  ${BOLD}Next steps:${NC}"
echo "    cd $TARGET_DIR"
echo "    pnpm go          # Launch with Expo Go"
echo "    pnpm test        # Run tests"
echo "    pnpm web         # Start web version"
echo ""
echo -e "  ${BOLD}Edit .env.local to configure:${NC}"
echo "    EXPO_PUBLIC_API_URL         — Backend API"
echo "    EXPO_PUBLIC_BETTER_AUTH_URL — Auth endpoint"
echo "    EXPO_PUBLIC_PROJECT_ID      — AI Chat (opt-in)"
echo "    EXPO_PUBLIC_SENTRY_DSN      — Crash reporting (opt-in)"
echo ""
echo -e "  ${BOLD}Agent rules:${NC} .agent-rules.md"
echo ""
