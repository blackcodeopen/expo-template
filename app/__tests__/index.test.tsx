// Tests: App Home Screen — renders correctly
import React from 'react'
import { render } from '@testing-library/react-native'
import HomeScreen from '../index'

describe('HomeScreen', () => {
  it('should render welcome message', () => {
    const { getByText } = render(<HomeScreen />)
    expect(getByText('Welcome to your Expo App')).toBeTruthy()
  })

  it('should render tech stack subtitle', () => {
    const { getByText } = render(<HomeScreen />)
    expect(getByText(/Expo SDK 54/)).toBeTruthy()
    expect(getByText(/better-auth/)).toBeTruthy()
    expect(getByText(/drizzle-orm/)).toBeTruthy()
    expect(getByText(/AI SDK/)).toBeTruthy()
  })

  it('should show edit hint', () => {
    const { getByText } = render(<HomeScreen />)
    expect(getByText(/Edit app\/index.tsx/)).toBeTruthy()
  })
})
