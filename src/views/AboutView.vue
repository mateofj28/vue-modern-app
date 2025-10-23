<template>
  <div class="max-w-4xl mx-auto space-y-8">
    <!-- Header -->
    <section class="text-center">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">Acerca del Proyecto</h1>
      <p class="text-xl text-gray-600">
        Stack tecnológico moderno para desarrollo web con Vue.js
      </p>
    </section>

    <!-- Tech Stack -->
    <section class="bg-white rounded-lg shadow-md p-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Stack Tecnológico</h2>
      <div class="grid md:grid-cols-2 gap-6">
        <div v-for="tech in techStack" :key="tech.name" class="flex items-start space-x-4">
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span class="text-2xl">{{ tech.icon }}</span>
          </div>
          <div>
            <h3 class="font-semibold text-gray-900">{{ tech.name }}</h3>
            <p class="text-gray-600 text-sm">{{ tech.description }}</p>
            <span class="inline-block mt-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              {{ tech.version }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="bg-white rounded-lg shadow-md p-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Características</h2>
      <div class="grid md:grid-cols-2 gap-4">
        <div v-for="feature in features" :key="feature" class="flex items-center space-x-2">
          <span class="text-green-500">✓</span>
          <span class="text-gray-700">{{ feature }}</span>
        </div>
      </div>
    </section>

    <!-- Commands -->
    <section class="bg-white rounded-lg shadow-md p-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Comandos Disponibles</h2>
      <div class="space-y-3">
        <div v-for="command in commands" :key="command.name" class="border-l-4 border-blue-500 pl-4">
          <div class="flex items-center justify-between">
            <code class="bg-gray-100 px-2 py-1 rounded text-sm font-mono">{{ command.command }}</code>
            <span class="text-sm text-gray-500">{{ command.name }}</span>
          </div>
          <p class="text-gray-600 text-sm mt-1">{{ command.description }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const techStack = [
  {
    name: 'Vue 3',
    description: 'Framework progresivo para interfaces de usuario',
    version: 'v3.5.22',
    icon: '🟢'
  },
  {
    name: 'TypeScript',
    description: 'Superset de JavaScript con tipado estático',
    version: 'v5.9.0',
    icon: '🔷'
  },
  {
    name: 'Vite',
    description: 'Build tool rápido y moderno',
    version: 'v7.1.11',
    icon: '⚡'
  },
  {
    name: 'Pinia',
    description: 'Store intuitivo para Vue.js',
    version: 'v3.0.3',
    icon: '🍍'
  },
  {
    name: 'Vue Router',
    description: 'Router oficial para Vue.js',
    version: 'v4.6.3',
    icon: '🛣️'
  },
  {
    name: 'Tailwind CSS',
    description: 'Framework CSS utility-first',
    version: 'Latest',
    icon: '🎨'
  },
  {
    name: 'Vitest',
    description: 'Framework de testing rápido',
    version: 'Latest',
    icon: '🧪'
  },
  {
    name: 'ESLint + Prettier',
    description: 'Linting y formateo de código',
    version: 'Latest',
    icon: '✨'
  }
]

const features = [
  'Hot Module Replacement (HMR)',
  'TypeScript support out of the box',
  'Composition API con <script setup>',
  'Gestión de estado reactiva con Pinia',
  'Routing con Vue Router',
  'Estilos con Tailwind CSS',
  'Testing con Vitest y Vue Test Utils',
  'Linting con ESLint y Oxlint',
  'Formateo automático con Prettier',
  'Configuración moderna de build con Vite',
  'Soporte para componentes SFC',
  'Desarrollo con Vue DevTools'
]

const commands = [
  {
    name: 'Desarrollo',
    command: 'npm run dev',
    description: 'Inicia el servidor de desarrollo con HMR'
  },
  {
    name: 'Build',
    command: 'npm run build',
    description: 'Construye la aplicación para producción'
  },
  {
    name: 'Preview',
    command: 'npm run preview',
    description: 'Previsualiza el build de producción'
  },
  {
    name: 'Test',
    command: 'npm run test',
    description: 'Ejecuta los tests una vez'
  },
  {
    name: 'Test Watch',
    command: 'npm run test:watch',
    description: 'Ejecuta los tests en modo watch'
  },
  {
    name: 'Test UI',
    command: 'npm run test:ui',
    description: 'Abre la interfaz web de Vitest'
  },
  {
    name: 'Lint',
    command: 'npm run lint',
    description: 'Ejecuta ESLint y Oxlint para revisar el código'
  },
  {
    name: 'Format',
    command: 'npm run format',
    description: 'Formatea el código con Prettier'
  }
]
</script>