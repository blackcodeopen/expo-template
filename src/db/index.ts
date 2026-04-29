// Database Client — drizzle + expo-sqlite
import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite/next'
import * as schema from './schema'

const expoDb = openDatabaseSync('app.db')
export const db = drizzle(expoDb, { schema })

export * from './schema'
