<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Sidebar -->
    <div class="w-80 bg-white border-r border-gray-200 flex flex-col">
      <!-- Header -->
      <div class="p-4 border-b border-gray-200">
        <h2 class="text-xl font-semibold text-gray-800">Chats</h2>
        <div class="flex items-center mt-2 text-sm text-gray-600">
          <div class="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
          {{ onlineUsers.length }} usuarios en línea
        </div>
      </div>

      <!-- Chat Rooms -->
      <div class="flex-1 overflow-y-auto">
        <div
          v-for="room in chatRooms"
          :key="room.id"
          @click="switchRoom(room.id)"
          class="p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
          :class="{ 'bg-blue-50 border-blue-200': room.isActive }"
        >
          <div class="flex items-center justify-between">
            <div class="flex-1">
              <h3 class="font-medium text-gray-900">{{ room.name }}</h3>
              <p class="text-sm text-gray-600 truncate mt-1">{{ room.lastMessage }}</p>
            </div>
            <div class="flex flex-col items-end">
              <div
                v-if="room.unreadCount > 0"
                class="bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              >
                {{ room.unreadCount }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Online Users -->
      <div class="p-4 border-t border-gray-200">
        <h3 class="text-sm font-medium text-gray-700 mb-2">Usuarios en línea</h3>
        <div class="flex flex-wrap gap-2">
          <div
            v-for="user in onlineUsers"
            :key="user"
            class="flex items-center bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs"
          >
            <div class="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
            {{ user }}
          </div>
        </div>
      </div>
    </div>

    <!-- Chat Area -->
    <div 
      class="flex-1 flex flex-col"
      @dragover.prevent
      @drop.prevent="handleDrop"
    >
      <!-- Chat Header -->
      <div class="bg-white border-b border-gray-200 p-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-lg font-semibold text-gray-900">{{ currentRoom?.name }}</h2>
            <p class="text-sm text-gray-600">
              <span v-if="isTyping" class="text-blue-600">Escribiendo...</span>
              <span v-else>{{ onlineUsers.length }} miembros activos</span>
            </p>
          </div>
          <div class="flex space-x-2">
            <MessageSearch
              :messages="sortedMessages"
              @select="scrollToMessage"
            />
            <button
              @click="clearMessages"
              class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              title="Limpiar chat"
            >
              🗑️
            </button>
            <button
              class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              title="Configuración"
            >
              ⚙️
            </button>
          </div>
        </div>
      </div>

      <!-- Messages -->
      <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-4">
        <div
          v-for="message in sortedMessages"
          :key="message.id"
          class="flex"
          :class="{ 'justify-end': message.sender === 'user' }"
        >
          <div
            class="max-w-xs lg:max-w-md px-4 py-2 rounded-lg"
            :class="{
              'bg-blue-500 text-white': message.sender === 'user',
              'bg-white text-gray-800 border border-gray-200': message.sender === 'bot'
            }"
          >
            <div class="flex items-start space-x-2">
              <span class="text-lg">{{ message.avatar }}</span>
              <div class="flex-1">
                <!-- Text Message -->
                <div v-if="message.type === 'text'">
                  <p class="text-sm">{{ message.text }}</p>
                </div>
                
                <!-- File Message -->
                <div v-else-if="message.type === 'file'" class="space-y-2">
                  <div class="flex items-center space-x-2 p-2 bg-gray-100 rounded">
                    <span class="text-lg">📎</span>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium truncate">{{ message.fileName }}</p>
                      <p class="text-xs text-gray-500">{{ formatFileSize(message.fileSize || 0) }}</p>
                    </div>
                    <a
                      :href="message.fileUrl"
                      :download="message.fileName"
                      class="text-blue-500 hover:text-blue-700 text-sm"
                    >
                      Descargar
                    </a>
                  </div>
                </div>
                
                <!-- Image Message -->
                <div v-else-if="message.type === 'image'" class="space-y-2">
                  <img
                    :src="message.fileUrl"
                    :alt="message.fileName"
                    class="max-w-full h-auto rounded cursor-pointer"
                    @click="openImageModal(message.fileUrl!)"
                  />
                  <p class="text-xs text-gray-500">{{ message.fileName }}</p>
                </div>
                
                <!-- Reactions -->
                <div v-if="message.reactions && Object.keys(message.reactions).length > 0" class="flex flex-wrap gap-1 mt-2">
                  <button
                    v-for="(users, emoji) in message.reactions"
                    :key="emoji"
                    @click="toggleReaction(message.id, emoji)"
                    class="flex items-center space-x-1 px-2 py-1 bg-gray-100 rounded-full text-xs hover:bg-gray-200"
                    :title="`${users.join(', ')} reaccionó con ${emoji}`"
                  >
                    <span>{{ emoji }}</span>
                    <span class="text-gray-600">{{ users.length }}</span>
                  </button>
                </div>
                
                <div class="flex items-center justify-between mt-1">
                  <p
                    class="text-xs opacity-70"
                    :class="{
                      'text-blue-100': message.sender === 'user',
                      'text-gray-500': message.sender === 'bot'
                    }"
                  >
                    {{ formatTime(message.timestamp) }}
                  </p>
                  
                  <div class="flex items-center space-x-1">
                    <button
                      @click="showReactionPicker(message.id)"
                      class="text-xs opacity-50 hover:opacity-100"
                      title="Reaccionar"
                    >
                      😊
                    </button>
                    <button
                      @click="deleteMessage(message.id)"
                      class="text-xs opacity-50 hover:opacity-100"
                      title="Eliminar mensaje"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Typing indicator -->
        <div v-if="isTyping" class="flex">
          <div class="bg-white text-gray-800 border border-gray-200 px-4 py-2 rounded-lg">
            <div class="flex items-center space-x-2">
              <span class="text-lg">🤖</span>
              <div class="flex space-x-1">
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Message Input -->
      <div class="bg-white border-t border-gray-200 p-4">
        <form @submit.prevent="handleSendMessage" class="flex space-x-2">
          <div class="flex-1 flex items-end space-x-2">
            <FileUpload @upload="handleFileUpload" />
            <EmojiPicker @select="addEmojiToMessage" />
            <input
              v-model="newMessage"
              @input="handleTyping"
              @keydown.enter.prevent="handleSendMessage"
              type="text"
              placeholder="Escribe tu mensaje..."
              maxlength="500"
              class="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            :disabled="!newMessage.trim()"
            class="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Enviar
          </button>
        </form>
        <div class="flex items-center justify-between mt-2 text-xs text-gray-500">
          <span>Presiona Enter para enviar • Arrastra archivos para compartir</span>
          <span>{{ newMessage.length }}/500</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useChatStore } from '@/stores/chat'
import type { Message } from '@/stores/chat'
import EmojiPicker from './EmojiPicker.vue'
import FileUpload from './FileUpload.vue'
import MessageSearch from './MessageSearch.vue'

const chatStore = useChatStore()
const {
  messages,
  chatRooms,
  currentRoom,
  isTyping,
  onlineUsers,
  sortedMessages
} = storeToRefs(chatStore)

const {
  sendMessage,
  switchRoom,
  setTyping,
  clearMessages,
  deleteMessage,
  addReaction,
  removeReaction,
  uploadFiles
} = chatStore

const newMessage = ref('')
const messagesContainer = ref<HTMLElement>()
const selectedMessageForReaction = ref<string | null>(null)
let typingTimeout: ReturnType<typeof setTimeout>

function handleSendMessage() {
  if (newMessage.value.trim()) {
    sendMessage(newMessage.value)
    newMessage.value = ''
    scrollToBottom()
  }
}

function handleTyping() {
  setTyping(true)
  
  clearTimeout(typingTimeout)
  typingTimeout = setTimeout(() => {
    setTyping(false)
  }, 1000)
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

function scrollToMessage(message: Message) {
  // Find the message element and scroll to it
  const messageElement = document.querySelector(`[data-message-id="${message.id}"]`)
  if (messageElement) {
    messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
    // Highlight the message briefly
    messageElement.classList.add('bg-yellow-100')
    setTimeout(() => {
      messageElement.classList.remove('bg-yellow-100')
    }, 2000)
  }
}

function addEmojiToMessage(emoji: string) {
  newMessage.value += emoji
}

function handleFileUpload(files: File[]) {
  uploadFiles(files)
  scrollToBottom()
}

function showReactionPicker(messageId: string) {
  selectedMessageForReaction.value = messageId
  // For now, just add a thumbs up reaction
  toggleReaction(messageId, '👍')
}

function toggleReaction(messageId: string, emoji: string) {
  const message = sortedMessages.value.find(m => m.id === messageId)
  if (message && message.reactions && message.reactions[emoji] && message.reactions[emoji].includes('Usuario')) {
    removeReaction(messageId, emoji, 'Usuario')
  } else {
    addReaction(messageId, emoji, 'Usuario')
  }
}

function openImageModal(imageUrl: string) {
  // Simple image modal - could be enhanced with a proper modal component
  const modal = window.open('', '_blank')
  if (modal) {
    modal.document.write(`
      <html>
        <head><title>Imagen</title></head>
        <body style="margin:0;padding:20px;background:#000;display:flex;justify-content:center;align-items:center;min-height:100vh;">
          <img src="${imageUrl}" style="max-width:100%;max-height:100%;object-fit:contain;" />
        </body>
      </html>
    `)
  }
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function handleDrop(event: DragEvent) {
  const files = event.dataTransfer?.files
  if (files && files.length > 0) {
    handleFileUpload(Array.from(files))
  }
}

onMounted(() => {
  scrollToBottom()
})

// Watch for new messages and scroll to bottom
import { watch } from 'vue'
watch(sortedMessages, () => {
  scrollToBottom()
}, { deep: true })
</script>