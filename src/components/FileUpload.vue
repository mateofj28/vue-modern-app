<template>
  <div class="relative">
    <input
      ref="fileInput"
      type="file"
      multiple
      accept="image/*,.pdf,.doc,.docx,.txt"
      @change="handleFileSelect"
      class="hidden"
    />
    
    <button
      @click="openFileDialog"
      class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
      title="Adjuntar archivo"
    >
      📎
    </button>
    
    <!-- File Preview -->
    <div v-if="selectedFiles.length > 0" class="absolute bottom-12 right-0 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50 w-80">
      <h4 class="text-sm font-medium text-gray-700 mb-3">Archivos seleccionados</h4>
      
      <div class="space-y-2 max-h-40 overflow-y-auto">
        <div
          v-for="(file, index) in selectedFiles"
          :key="index"
          class="flex items-center justify-between p-2 bg-gray-50 rounded"
        >
          <div class="flex items-center space-x-2 flex-1 min-w-0">
            <span class="text-lg">{{ getFileIcon(file.type) }}</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 truncate">{{ file.name }}</p>
              <p class="text-xs text-gray-500">{{ formatFileSize(file.size) }}</p>
            </div>
          </div>
          <button
            @click="removeFile(index)"
            class="text-red-500 hover:text-red-700 ml-2"
          >
            ✕
          </button>
        </div>
      </div>
      
      <div class="flex justify-end space-x-2 mt-4 pt-3 border-t border-gray-200">
        <button
          @click="clearFiles"
          class="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
        >
          Cancelar
        </button>
        <button
          @click="uploadFiles"
          class="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Enviar ({{ selectedFiles.length }})
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  upload: [files: File[]]
}>()

const fileInput = ref<HTMLInputElement>()
const selectedFiles = ref<File[]>([])

function openFileDialog() {
  fileInput.value?.click()
}

function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files) {
    selectedFiles.value = Array.from(target.files)
  }
}

function removeFile(index: number) {
  selectedFiles.value.splice(index, 1)
}

function clearFiles() {
  selectedFiles.value = []
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

function uploadFiles() {
  if (selectedFiles.value.length > 0) {
    emit('upload', selectedFiles.value)
    clearFiles()
  }
}

function getFileIcon(type: string): string {
  if (type.startsWith('image/')) return '🖼️'
  if (type.includes('pdf')) return '📄'
  if (type.includes('word') || type.includes('doc')) return '📝'
  if (type.includes('text')) return '📄'
  if (type.includes('video')) return '🎥'
  if (type.includes('audio')) return '🎵'
  return '📁'
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}
</script>