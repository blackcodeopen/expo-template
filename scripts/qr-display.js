#!/usr/bin/env node
// qr-display.js — Generate QR code for Expo Go in terminal
// Usage: node scripts/qr-display.js [expo-url]
const url = process.argv[2] || 'exp://localhost:8081'

console.log('')
console.log('  📱 Scan with Expo Go:')
console.log('  ======================')
console.log('')
console.log(`  URL: ${url}`)
console.log('')
console.log('  To generate QR in terminal:')
console.log('    pnpm add -D qrcode-terminal')
console.log('    Then: node -e "require(\'qrcode-terminal\').generate(\'' + url + '\', {small: true})"')
console.log('')
console.log('  iOS: Camera app → scan QR')
console.log('  Android: Expo Go app → Scan QR code')
console.log('')
