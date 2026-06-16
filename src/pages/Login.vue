<template>
  <div>
    <div class="page-bg bg-auth"></div>
    <div class="auth-container">
      <div class="auth-card">
        <h2>Welcome Back</h2>
        <div v-if="error" class="alert alert-danger">{{ error }}</div>
        <form @submit.prevent="handleLogin">
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" v-model="email" placeholder="Enter your email" required />
          </div>
          <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" v-model="password" placeholder="Enter your password" required />
          </div>
          <button type="submit" class="btn btn-primary w-100 mt-3" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ loading ? 'Logging in...' : 'Login' }}
          </button>
        </form>
        <p class="text-center mt-3 mb-0" style="color: rgba(255,255,255,0.6);">
          Don't have an account? <router-link to="/register" style="color: var(--primary);">Register</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const API_URL = import.meta.env.VITE_API_URL
const router = useRouter()
const userStore = useUserStore()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  error.value = ''
  try {
    const res = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value })
    })
    const data = await res.json()
    if (data.access) {
      // Decode JWT to get user info
      let userData = { email: email.value, isAdmin: false }
      try {
        const payload = JSON.parse(atob(data.access.split('.')[1]))
        userData = { email: email.value, isAdmin: payload.isAdmin || false, id: payload.id }
      } catch (e) {
        console.warn('Could not decode token')
      }
      userStore.setSession(data.access, userData)
      router.push('/movies')
    } else {
      error.value = data.message || data.error || 'Login failed. Please check your credentials.'
    }
  } catch (err) {
    error.value = 'Network error. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
