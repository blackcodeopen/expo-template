// IMPORTANT: DO NOT DELETE OR EDIT THIS FILE
import React, { useState } from 'react'
import { Modal, SafeAreaView, StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { DraggableFloatingButton } from './DraggableFloatingButton'
import { ChatScreen } from './ChatScreen'

const PROJECT_ID = process.env.EXPO_PUBLIC_PROJECT_ID || ''

export function FloatingChatWrapper({ children }: { children: React.ReactNode }) {
  const [isModalVisible, setIsModalVisible] = useState(false)

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {children}

      {/* Draggable floating chat button — only on native */}
      <DraggableFloatingButton onPress={() => setIsModalVisible(true)} />

      {/* Chat modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          {isModalVisible && PROJECT_ID ? (
            <ChatScreen
              projectId={PROJECT_ID}
              onClose={() => setIsModalVisible(false)}
            />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderTitle}>AI Chat</Text>
              <Text style={styles.placeholderText}>
                Set EXPO_PUBLIC_PROJECT_ID in .env.local to enable AI chat.
              </Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          )}
        </SafeAreaView>
      </Modal>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    gap: 12,
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
  },
  placeholderText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  closeButton: {
    marginTop: 16,
    backgroundColor: '#111',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})
