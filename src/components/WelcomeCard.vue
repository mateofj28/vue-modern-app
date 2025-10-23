<template>
  <div class="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
    <div class="flex items-center mb-4">
      <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
        <span class="text-white text-xl">👋</span>
      </div>
      <h3 class="ml-4 text-xl font-semibold text-gray-900">{{ title }}</h3>
    </div>
    
    <p class="text-gray-600 mb-4">{{ description }}</p>
    
    <div class="flex flex-wrap gap-2 mb-4">
      <span 
        v-for="tech in technologies" 
        :key="tech"
        class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
      >
        {{ tech }}
      </span>
    </div>
    
    <button 
      @click="$emit('click')"
      class="btn-primary w-full disabled:opacity-50"
      :disabled="disabled"
    >
      {{ buttonText }}
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  description: string
  technologies: string[]
  buttonText?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  buttonText: 'Comenzar',
  disabled: false
})

defineEmits<{
  click: []
}>()
</script>