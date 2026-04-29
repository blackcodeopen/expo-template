// Offline Banner — shows when internet is unavailable
import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, Animated } from 'react-native'
import NetInfo from '@react-native-community/netinfo'

export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false)
  const [slideAnim] = useState(new Animated.Value(-60))

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const offline = !(state.isConnected && state.isInternetReachable)
      setIsOffline(offline)

      Animated.timing(slideAnim, {
        toValue: offline ? 0 : -60,
        duration: 300,
        useNativeDriver: true,
      }).start()
    })

    return () => unsubscribe()
  }, [slideAnim])

  if (!isOffline) return null

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateY: slideAnim }] }]}
    >
      <Text style={styles.icon}>📡</Text>
      <Text style={styles.text}>No internet connection</Text>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingTop: 50,
    paddingHorizontal: 16,
    gap: 8,
  },
  icon: { fontSize: 16 },
  text: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
})
