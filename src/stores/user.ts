import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface User {
  id: number
  name: string
  email: string
  avatar?: string
}

export const useUserStore = defineStore('user', () => {
  // State
  const currentUser = ref<User | null>(null)
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const isAuthenticated = computed(() => currentUser.value !== null)
  const userCount = computed(() => users.value.length)
  const getUserById = computed(() => {
    return (id: number) => users.value.find(user => user.id === id)
  })

  // Actions
  async function login(email: string, _password: string) {
    loading.value = true
    error.value = null
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const user: User = {
        id: 1,
        name: 'Usuario Demo',
        email: email,
        avatar: 'https://via.placeholder.com/150'
      }
      
      currentUser.value = user
      return user
    } catch (err) {
      error.value = 'Error al iniciar sesión'
      throw err
    } finally {
      loading.value = false
    }
  }

  function logout() {
    currentUser.value = null
    error.value = null
  }

  async function fetchUsers() {
    loading.value = true
    error.value = null
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      
      users.value = [
        { id: 1, name: 'Juan Pérez', email: 'juan@example.com' },
        { id: 2, name: 'María García', email: 'maria@example.com' },
        { id: 3, name: 'Carlos López', email: 'carlos@example.com' }
      ]
    } catch (err) {
      error.value = 'Error al cargar usuarios'
      throw err
    } finally {
      loading.value = false
    }
  }

  function addUser(user: Omit<User, 'id'>) {
    const newUser: User = {
      ...user,
      id: Math.max(...users.value.map(u => u.id), 0) + 1
    }
    users.value.push(newUser)
    return newUser
  }

  function removeUser(id: number) {
    const index = users.value.findIndex(user => user.id === id)
    if (index > -1) {
      users.value.splice(index, 1)
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    currentUser,
    users,
    loading,
    error,
    // Getters
    isAuthenticated,
    userCount,
    getUserById,
    // Actions
    login,
    logout,
    fetchUsers,
    addUser,
    removeUser,
    clearError
  }
})