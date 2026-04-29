// Tests: Auth Provider — session management
import React from 'react'
import { render, act, fireEvent } from '@testing-library/react-native'
import { Text, TouchableOpacity } from 'react-native'
import { AuthProvider, useAuth } from '../auth-provider'

// Mock better-auth client
const mockGetSession = jest.fn()
const mockSignIn = jest.fn()
const mockSignOut = jest.fn()

jest.mock('../auth', () => ({
  authClient: {
    getSession: () => mockGetSession(),
    signIn: { social: (opts: any) => mockSignIn(opts) },
    signOut: () => mockSignOut(),
  },
}))

// Test consumer component
function TestConsumer() {
  const { session, isLoading, signIn, signOut } = useAuth()
  return (
    <>
      <Text testID="loading">{String(isLoading)}</Text>
      <Text testID="session">{session ? 'authenticated' : 'unauthenticated'}</Text>
      <TouchableOpacity testID="signin-btn" onPress={() => signIn('google')}>
        <Text>Sign In</Text>
      </TouchableOpacity>
      <TouchableOpacity testID="signout-btn" onPress={() => signOut()}>
        <Text>Sign Out</Text>
      </TouchableOpacity>
    </>
  )
}

describe('AuthProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should show loading state initially', () => {
    mockGetSession.mockResolvedValue({ data: null })
    const { getByTestId } = render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    )
    expect(getByTestId('loading').props.children).toBe('true')
  })

  it('should resolve session on mount', async () => {
    mockGetSession.mockResolvedValue({
      data: { session: { user: { id: '1', email: 'test@test.com' } } },
    })

    const { getByTestId } = render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    )

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10))
    })

    expect(getByTestId('session').props.children).toBe('authenticated')
    expect(getByTestId('loading').props.children).toBe('false')
  })

  it('should show unauthenticated when no session', async () => {
    mockGetSession.mockResolvedValue({ data: null })

    const { getByTestId } = render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    )

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10))
    })

    expect(getByTestId('session').props.children).toBe('unauthenticated')
  })

  it('should call signIn with provider', async () => {
    mockGetSession.mockResolvedValue({ data: null })
    const { getByTestId } = render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    )

    await act(async () => {
      fireEvent.press(getByTestId('signin-btn'))
    })

    expect(mockSignIn).toHaveBeenCalledWith({ provider: 'google' })
  })

  it('should sign out and clear session', async () => {
    mockGetSession.mockResolvedValue({
      data: { session: { user: { id: '1' } } },
    })

    const { getByTestId } = render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    )

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10))
    })

    await act(async () => {
      fireEvent.press(getByTestId('signout-btn'))
    })

    expect(mockSignOut).toHaveBeenCalled()
    expect(getByTestId('session').props.children).toBe('unauthenticated')
  })
})
