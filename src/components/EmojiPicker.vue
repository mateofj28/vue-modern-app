<template>
  <div class="relative">
    <button
      @click="togglePicker"
      class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
      title="Agregar emoji"
    >
      😊
    </button>
    
    <div
      v-if="showPicker"
      class="absolute bottom-12 right-0 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50"
      style="width: 280px;"
    >
      <div class="grid grid-cols-8 gap-2">
        <button
          v-for="emoji in emojis"
          :key="emoji"
          @click="selectEmoji(emoji)"
          class="text-xl hover:bg-gray-100 rounded p-1 transition-colors"
        >
          {{ emoji }}
        </button>
      </div>
      
      <div class="mt-3 pt-3 border-t border-gray-200">
        <h4 class="text-xs font-medium text-gray-700 mb-2">Reacciones rápidas</h4>
        <div class="flex space-x-2">
          <button
            v-for="reaction in quickReactions"
            :key="reaction"
            @click="selectEmoji(reaction)"
            class="text-lg hover:bg-gray-100 rounded p-1"
          >
            {{ reaction }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const emit = defineEmits<{
  select: [emoji: string]
}>()

const showPicker = ref(false)

const emojis = [
  '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣',
  '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰',
  '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜',
  '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏',
  '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣',
  '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠',
  '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨',
  '👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙',
  '👈', '👉', '👆', '👇', '☝️', '✋', '🤚', '🖐️',
  '🖖', '👋', '🤝', '👏', '🙌', '👐', '🤲', '🤜',
  '🤛', '✊', '👊', '🤚', '👋', '🤟', '✌️', '🤞'
]

const quickReactions = ['👍', '❤️', '😂', '😮', '😢', '😡']

function togglePicker() {
  showPicker.value = !showPicker.value
}

function selectEmoji(emoji: string) {
  emit('select', emoji)
  showPicker.value = false
}

function handleClickOutside(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (!target.closest('.relative')) {
    showPicker.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>