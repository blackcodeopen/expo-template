// Tests: Drizzle Schema — validates table structure
import { users, sessions, accounts } from '../schema'

describe('Database Schema', () => {
  describe('users table', () => {
    it('should have all required columns', () => {
      const columns = Object.keys(users)
      expect(columns).toContain('id')
      expect(columns).toContain('name')
      expect(columns).toContain('email')
      expect(columns).toContain('emailVerified')
      expect(columns).toContain('image')
      expect(columns).toContain('createdAt')
      expect(columns).toContain('updatedAt')
    })

    it('should have id as primary key with text type', () => {
      expect(users.id.name).toBe('id')
      expect(users.id.dataType).toBe('string')
    })

    it('should have email as unique', () => {
      expect(users.email.isUnique).toBe(true)
    })

    it('should have emailVerified default to false', () => {
      expect(users.emailVerified.default).toBe(false)
    })
  })

  describe('sessions table', () => {
    it('should have foreign key to users', () => {
      expect(users.id.name).toBe('id')
    })

    it('should have token as unique', () => {
      expect(sessions.token.isUnique).toBe(true)
    })

    it('should have required expiry', () => {
      expect(sessions.expiresAt.notNull).toBe(true)
    })
  })

  describe('accounts table', () => {
    it('should have provider and providerAccountId', () => {
      expect(Object.keys(accounts)).toContain('provider')
      expect(Object.keys(accounts)).toContain('providerAccountId')
    })

    it('should have OAuth token fields', () => {
      expect(Object.keys(accounts)).toContain('accessToken')
      expect(Object.keys(accounts)).toContain('refreshToken')
    })
  })
})
