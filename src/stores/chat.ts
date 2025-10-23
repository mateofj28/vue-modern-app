import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  avatar?: string
  type?: 'text' | 'file' | 'image'
  fileUrl?: string
  fileName?: string
  fileSize?: number
  reactions?: { [emoji: string]: string[] } // emoji -> array of user names
}

export interface ChatRoom {
  id: string
  name: string
  lastMessage?: string
  unreadCount: number
  isActive: boolean
}

export const useChatStore = defineStore('chat', () => {
  // State
  const messages = ref<Message[]>([])
  const chatRooms = ref<ChatRoom[]>([
    { id: '1', name: 'Chat General', lastMessage: 'Hola! ¿Cómo estás?', unreadCount: 0, isActive: true },
    { id: '2', name: 'Soporte Técnico', lastMessage: 'Tu ticket ha sido resuelto', unreadCount: 2, isActive: false },
    { id: '3', name: 'Equipo de Desarrollo', lastMessage: 'Nueva versión disponible', unreadCount: 1, isActive: false }
  ])
  const currentRoomId = ref('1')
  const isTyping = ref(false)
  const onlineUsers = ref(['Juan', 'María', 'Carlos', 'Ana'])

  // Getters
  const currentRoom = computed(() => 
    chatRooms.value.find(room => room.id === currentRoomId.value)
  )
  
  const totalUnreadMessages = computed(() => 
    chatRooms.value.reduce((total, room) => total + room.unreadCount, 0)
  )

  const sortedMessages = computed(() => 
    [...messages.value].sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
  )

  // Actions
  function addMessage(
    text: string, 
    sender: 'user' | 'bot' = 'user',
    type: 'text' | 'file' | 'image' = 'text',
    fileData?: { url: string; name: string; size: number }
  ) {
    const message: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      avatar: sender === 'user' ? '👤' : '🤖',
      type,
      fileUrl: fileData?.url,
      fileName: fileData?.name,
      fileSize: fileData?.size,
      reactions: {}
    }
    
    messages.value.push(message)
    
    // Update last message in current room
    const room = chatRooms.value.find(r => r.id === currentRoomId.value)
    if (room) {
      const lastMessageText = type === 'file' ? `📎 ${fileData?.name || 'Archivo'}` : 
                             type === 'image' ? '🖼️ Imagen' : text
      room.lastMessage = lastMessageText.length > 30 ? lastMessageText.substring(0, 30) + '...' : lastMessageText
    }
  }

  function sendMessage(text: string) {
    if (!text.trim()) return
    
    addMessage(text, 'user')
    
    // Simulate bot response
    setTimeout(() => {
      simulateBotResponse(text)
    }, 1000 + Math.random() * 2000)
  }

  function simulateBotResponse(userMessage: string) {
    const responses = [
      '¡Hola! ¿En qué puedo ayudarte?',
      'Interesante punto de vista 🤔',
      'Entiendo lo que dices. ¿Podrías contarme más?',
      'Esa es una excelente pregunta.',
      '¡Gracias por compartir eso conmigo!',
      'Hmm, déjame pensar en eso...',
      '¿Has considerado esta perspectiva?',
      'Me parece muy bien. ¿Algo más en lo que pueda ayudarte?'
    ]
    
    let response = responses[Math.floor(Math.random() * responses.length)]
    
    // Simple keyword responses
    const lowerMessage = userMessage.toLowerCase()
    if (lowerMessage.includes('hola') || lowerMessage.includes('hi')) {
      response = '¡Hola! Es un placer conocerte. ¿Cómo ha sido tu día?'
    } else if (lowerMessage.includes('ayuda') || lowerMessage.includes('help')) {
      response = 'Por supuesto, estoy aquí para ayudarte. ¿Qué necesitas?'
    } else if (lowerMessage.includes('gracias') || lowerMessage.includes('thanks')) {
      response = '¡De nada! Siempre es un placer ayudar. 😊'
    } else if (lowerMessage.includes('adiós') || lowerMessage.includes('bye')) {
      response = '¡Hasta luego! Que tengas un excelente día. 👋'
    }
    
    if (response) {
      addMessage(response, 'bot')
    }
  }

  function switchRoom(roomId: string) {
    // Mark current room as inactive
    chatRooms.value.forEach(room => {
      room.isActive = room.id === roomId
    })
    
    currentRoomId.value = roomId
    
    // Clear unread count for the room
    const room = chatRooms.value.find(r => r.id === roomId)
    if (room) {
      room.unreadCount = 0
    }
    
    // Load messages for this room (simulate)
    loadMessagesForRoom(roomId)
  }

  function loadMessagesForRoom(roomId: string) {
    // Simulate loading different messages for different rooms
    messages.value = []
    
    if (roomId === '1') {
      addMessage('¡Bienvenido al chat general! 👋', 'bot')
    } else if (roomId === '2') {
      addMessage('Hola, soy el asistente de soporte técnico. ¿En qué puedo ayudarte?', 'bot')
    } else if (roomId === '3') {
      addMessage('¡Hola equipo! Aquí discutimos temas de desarrollo.', 'bot')
    }
  }

  function setTyping(typing: boolean) {
    isTyping.value = typing
  }

  function clearMessages() {
    messages.value = []
  }

  function deleteMessage(messageId: string) {
    const index = messages.value.findIndex(m => m.id === messageId)
    if (index > -1) {
      messages.value.splice(index, 1)
    }
  }

  function addReaction(messageId: string, emoji: string, userName: string = 'Usuario') {
    const message = messages.value.find(m => m.id === messageId)
    if (message) {
      if (!message.reactions) {
        message.reactions = {}
      }
      if (!message.reactions[emoji]) {
        message.reactions[emoji] = []
      }
      if (!message.reactions[emoji].includes(userName)) {
        message.reactions[emoji].push(userName)
      }
    }
  }

  function removeReaction(messageId: string, emoji: string, userName: string = 'Usuario') {
    const message = messages.value.find(m => m.id === messageId)
    if (message && message.reactions && message.reactions[emoji]) {
      const index = message.reactions[emoji].indexOf(userName)
      if (index > -1) {
        message.reactions[emoji].splice(index, 1)
        if (message.reactions[emoji].length === 0) {
          delete message.reactions[emoji]
        }
      }
    }
  }

  function uploadFiles(files: File[]) {
    files.forEach(file => {
      const fileUrl = URL.createObjectURL(file)
      const type = file.type.startsWith('image/') ? 'image' : 'file'
      
      addMessage(
        type === 'image' ? 'Imagen compartida' : `Archivo: ${file.name}`,
        'user',
        type,
        {
          url: fileUrl,
          name: file.name,
          size: file.size
        }
      )
    })
  }

  // Initialize with welcome message
  addMessage('¡Hola! Bienvenido al chat. ¿En qué puedo ayudarte hoy?', 'bot')

  return {
    // State
    messages,
    chatRooms,
    currentRoomId,
    isTyping,
    onlineUsers,
    // Getters
    currentRoom,
    totalUnreadMessages,
    sortedMessages,
    // Actions
    addMessage,
    sendMessage,
    switchRoom,
    setTyping,
    clearMessages,
    deleteMessage,
    addReaction,
    removeReaction,
    uploadFiles
  }
})