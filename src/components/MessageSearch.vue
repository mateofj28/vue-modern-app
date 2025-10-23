<template>
  <div class="relative">
    <button
      @click="toggleSearch"
      class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
      title="Buscar mensajes"
    >
      🔍
    </button>
    
    <div
      v-if="showSearch"
      class="absolute top-12 right-0 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50 w-80"
    >
      <div class="flex items-center space-x-2 mb-3">
        <input
          v-model="searchQuery"
          @input="performSearch"
          type="text"
          placeholder="Buscar en mensajes..."
          class="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          @click="clearSearch"
          class="text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>
      
      <div v-if="searchResults.length > 0" class="max-h-60 overflow-y-auto">
        <h4 class="text-xs font-medium text-gray-700 mb-2">
          {{ searchResults.length }} resultado(s) encontrado(s)
        </h4>
        
        <div class="space-y-2">
          <div
            v-for="result in searchResults"
            :key="result.id"
            @click="selectMessage(result)"
            class="p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <div class="flex items-start space-x-2">
              <span class="text-sm">{{ result.avatar }}</span>
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900" v-html="highlightMatch(result.text)"></p>
                <p class="text-xs text-gray-500 mt-1">
                  {{ formatTime(result.timestamp) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else-if="searchQuery && searchResults.length === 0" class="text-center py-4">
        <p class="text-sm text-gray-500">No se encontraron mensajes</p>
      </div>
      
      <div v-else class="text-center py-4">
        <p class="text-sm text-gray-500">Escribe para buscar mensajes</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Message } from '@/stores/chat'

const props = defineProps<{
  messages: Message[]
}>()

const emit = defineEmits<{
  select: [message: Message]
}>()

const showSearch = ref(false)
const searchQuery = ref('')

const searchResults = computed(() => {
  if (!searchQuery.value.trim()) return []
  
  const query = searchQuery.value.toLowerCase()
  return props.messages.filter(message =>
    message.text.toLowerCase().includes(query)
  )
})

function toggleSearch() {
  showSearch.value = !showSearch.value
  if (!showSearch.value) {
    clearSearch()
  }
}

function performSearch() {
  // La búsqueda se realiza automáticamente a través del computed
}

function clearSearch() {
  searchQuery.value = ''
  showSearch.value = false
}

function selectMessage(message: Message) {
  emit('select', message)
  showSearch.value = false
}

function highlightMatch(text: string): string {
  if (!searchQuery.value.trim()) return text
  
  const query = searchQuery.value.trim()
  const regex = new RegExp(`(${query})`, 'gi')
  return text.replace(regex, '<mark class="bg-yellow-200">$1</mark>')
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>