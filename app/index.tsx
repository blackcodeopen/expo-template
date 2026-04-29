// Welcome Screen — Expo Template
import { StyleSheet, Text, View } from 'react-native'

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to your Expo App</Text>
      <Text style={styles.subtitle}>
        Built with Expo SDK 54 • better-auth • drizzle-orm • AI SDK
      </Text>
      <Text style={styles.hint}>
        Edit app/index.tsx to get started
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  hint: {
    fontSize: 12,
    color: '#999',
  },
})
