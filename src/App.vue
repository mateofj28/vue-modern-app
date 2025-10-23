<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'

const count = ref(0)
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <h1 class="text-2xl font-bold text-gray-900">Vue 3 Modern App</h1>
          <nav class="flex space-x-4">
            <RouterLink to="/" class="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md">
              Home
            </RouterLink>
            <RouterLink to="/about" class="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md">
              About
            </RouterLink>
            <RouterLink to="/chat" class="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md flex items-center">
              💬 Chat
            </RouterLink>
          </nav>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="text-center mb-8">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">
          ¡Proyecto Vue 3 Moderno! 🚀
        </h2>
        <p class="text-xl text-gray-600 mb-8">
          Vue 3 + TypeScript + Vite + Pinia + Vue Router + Tailwind CSS + Vitest
        </p>
        
        <!-- Counter Example -->
        <div class="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto mb-8">
          <h3 class="text-lg font-semibold mb-4">Contador Reactivo</h3>
          <div class="text-3xl font-bold text-blue-600 mb-4">{{ count }}</div>
          <div class="space-x-2">
            <button @click="count--" class="btn-secondary">-</button>
            <button @click="count++" class="btn-primary">+</button>
          </div>
        </div>
      </div>

      <!-- Router View -->
      <RouterView />
    </main>
  </div>
</template>
