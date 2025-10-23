<template>
  <div class="space-y-8">
    <!-- Hero Section -->
    <section class="text-center">
      <h1 class="text-5xl font-bold text-gray-900 mb-4">
        Bienvenido a Vue 3 Moderno
      </h1>
      <p class="text-xl text-gray-600 max-w-2xl mx-auto">
        Un proyecto completo con las mejores herramientas del ecosistema Vue.js
      </p>
    </section>

    <!-- Welcome Cards -->
    <section class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <WelcomeCard
        title="Vue 3 + Composition API"
        description="La última versión de Vue con la potente Composition API para mejor reutilización de lógica."
        :technologies="['Vue 3', 'Composition API', 'Reactivity']"
        button-text="Explorar Vue"
        @click="handleCardClick('vue')"
      />
      
      <WelcomeCard
        title="TypeScript"
        description="Tipado estático para mayor seguridad y mejor experiencia de desarrollo."
        :technologies="['TypeScript', 'Type Safety', 'IntelliSense']"
        button-text="Ver Tipos"
        @click="handleCardClick('typescript')"
      />
      
      <WelcomeCard
        title="Tailwind CSS"
        description="Framework CSS utility-first para diseños rápidos y consistentes."
        :technologies="['Tailwind', 'CSS', 'Responsive']"
        button-text="Ver Estilos"
        @click="handleCardClick('tailwind')"
      />
    </section>

    <!-- Counter Demo -->
    <section class="bg-white rounded-lg shadow-md p-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-4">Demo de Pinia Store</h2>
      <div class="flex items-center justify-between">
        <div>
          <p class="text-gray-600">Contador actual: <span class="font-bold text-blue-600">{{ count }}</span></p>
          <p class="text-gray-600">Doble: <span class="font-bold text-blue-600">{{ doubleCount }}</span></p>
        </div>
        <div class="space-x-2">
          <button @click="decrement" class="btn-secondary">-</button>
          <button @click="increment" class="btn-primary">+</button>
          <button @click="reset" class="btn-secondary">Reset</button>
        </div>
      </div>
    </section>

    <!-- User Management Demo -->
    <section class="bg-white rounded-lg shadow-md p-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-4">Demo de Gestión de Usuarios</h2>
      
      <div v-if="!isAuthenticated" class="text-center">
        <p class="text-gray-600 mb-4">Inicia sesión para ver la gestión de usuarios</p>
        <button @click="handleLogin" :disabled="userLoading" class="btn-primary disabled:opacity-50">
          {{ userLoading ? 'Iniciando sesión...' : 'Iniciar Sesión Demo' }}
        </button>
      </div>
      
      <div v-else class="space-y-4">
        <div class="flex justify-between items-center">
          <p class="text-gray-600">
            Bienvenido, <span class="font-bold">{{ currentUser?.name }}</span>!
          </p>
          <button @click="handleLogout" class="btn-secondary">Cerrar Sesión</button>
        </div>
        
        <div>
          <button @click="loadUsers" :disabled="userLoading" class="btn-primary disabled:opacity-50 mb-4">
            {{ userLoading ? 'Cargando...' : 'Cargar Usuarios' }}
          </button>
          
          <div v-if="userCount > 0" class="grid gap-2">
            <div 
              v-for="user in users" 
              :key="user.id"
              class="flex justify-between items-center p-3 bg-gray-50 rounded"
            >
              <span>{{ user.name }} ({{ user.email }})</span>
              <button @click="removeUser(user.id)" class="text-red-600 hover:text-red-800">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import WelcomeCard from '@/components/WelcomeCard.vue'
import { useCounterStore } from '@/stores/counter'
import { useUserStore } from '@/stores/user'

// Counter store
const counterStore = useCounterStore()
const { count, doubleCount } = storeToRefs(counterStore)
const { increment } = counterStore

function decrement() {
  counterStore.count--
}

function reset() {
  counterStore.count = 0
}

// User store
const userStore = useUserStore()
const { 
  currentUser, 
  users, 
  loading: userLoading, 
  isAuthenticated, 
  userCount 
} = storeToRefs(userStore)

const { 
  login, 
  logout, 
  fetchUsers, 
  removeUser: removeUserAction 
} = userStore

// Methods
function handleCardClick(type: string) {
  console.log(`Clicked on ${type} card`)
}

async function handleLogin() {
  try {
    await login('demo@example.com', 'password')
  } catch (error) {
    console.error('Login failed:', error)
  }
}

function handleLogout() {
  logout()
}

async function loadUsers() {
  try {
    await fetchUsers()
  } catch (error) {
    console.error('Failed to load users:', error)
  }
}

function removeUser(id: number) {
  removeUserAction(id)
}
</script>