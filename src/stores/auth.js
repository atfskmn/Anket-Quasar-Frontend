import { defineStore } from 'pinia'
import { authAPI } from '../boot/api-service'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token')
  }),

  getters: {
    isLoggedIn: (state) => state.isAuthenticated && !!state.user
  },

  actions: {
    async login(credentials) {
      try {
        const response = await authAPI.login(credentials)
        const { user, token } = response.data

        this.user = user
        this.token = token
        this.isAuthenticated = true

        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('token', token)

        return { success: true }
      } catch (error) {
        console.error('Login error:', error)
        return { success: false, error: error.response?.data?.message || 'Giriş başarısız' }
      }
    },

    async register(userData) {
      try {
        const response = await authAPI.register(userData)
        const { user, token } = response.data

        this.user = user
        this.token = token
        this.isAuthenticated = true

        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('token', token)

        return { success: true }
      } catch (error) {
        console.error('Register error:', error)
        return { success: false, error: error.response?.data?.message || 'Kayıt başarısız' }
      }
    },

    async logout() {
      try {
        await authAPI.logout()
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.user = null
        this.token = null
        this.isAuthenticated = false

        localStorage.removeItem('user')
        localStorage.removeItem('token')
      }
    },

    async getCurrentUser() {
      try {
        const response = await authAPI.getCurrentUser()
        this.user = response.data
        localStorage.setItem('user', JSON.stringify(response.data))
        return { success: true }
      } catch (error) {
        console.error('Get current user error:', error)
        return { success: false, error: error.response?.data?.message }
      }
    }
  }
})
