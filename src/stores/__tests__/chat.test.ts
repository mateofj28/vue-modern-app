import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useChatStore } from '../chat'

describe('Chat Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should initialize with default state', () => {
    const store = useChatStore()
    
    expect(store.messages).toHaveLength(1) // Welcome message
    expect(store.chatRooms).toHaveLength(3)
    expect(store.currentRoomId).toBe('1')
    expect(store.isTyping).toBe(false)
    expect(store.onlineUsers).toHaveLength(4)
  })

  it('should add a message', () => {
    const store = useChatStore()
    const initialCount = store.messages.length
    
    store.addMessage('Test message', 'user')
    
    expect(store.messages).toHaveLength(initialCount + 1)
    expect(store.messages[store.messages.length - 1].text).toBe('Test message')
    expect(store.messages[store.messages.length - 1].sender).toBe('user')
  })

  it('should switch rooms', () => {
    const store = useChatStore()
    
    store.switchRoom('2')
    
    expect(store.currentRoomId).toBe('2')
    expect(store.currentRoom?.id).toBe('2')
    expect(store.currentRoom?.isActive).toBe(true)
  })

  it('should clear messages', () => {
    const store = useChatStore()
    
    store.addMessage('Test message', 'user')
    expect(store.messages.length).toBeGreaterThan(0)
    
    store.clearMessages()
    expect(store.messages).toHaveLength(0)
  })

  it('should delete a message', () => {
    const store = useChatStore()
    
    store.addMessage('Test message', 'user')
    const messageId = store.messages[store.messages.length - 1].id
    const initialCount = store.messages.length
    
    store.deleteMessage(messageId)
    
    expect(store.messages).toHaveLength(initialCount - 1)
    expect(store.messages.find(m => m.id === messageId)).toBeUndefined()
  })

  it('should calculate total unread messages', () => {
    const store = useChatStore()
    
    // Initial unread count should be 3 (2 + 1 from default rooms)
    expect(store.totalUnreadMessages).toBe(3)
  })

  it('should set typing status', () => {
    const store = useChatStore()
    
    expect(store.isTyping).toBe(false)
    
    store.setTyping(true)
    expect(store.isTyping).toBe(true)
    
    store.setTyping(false)
    expect(store.isTyping).toBe(false)
  })
})