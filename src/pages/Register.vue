<template>
  <div>
    <div class="page-bg bg-auth"></div>
    <div class="auth-container">
      <div class="auth-card">
        <h2>Create Account</h2>
        <div v-if="error" class="alert alert-danger">{{ error }}</div>
        <div v-if="success" class="alert alert-success">{{ success }}</div>
        <form @submit.prevent="handleRegister">
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" v-model="email" placeholder="Enter your email" required />
          </div>
          <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" v-model="password" placeholder="Create a password" required />
          </div>
          <button type="submit" class="btn btn-primary w-100 mt-3" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ loading ? 'Registering...' : 'Register' }}
          </button>
        </form>
        <p class="text-center mt-3 mb-0" style="color: rgba(255,255,255,0.6);">
          Already have an account? <router-link to="/login" style="color: var(--primary);">Login</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const API_URL = import.meta.env.VITE_API_URL
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const success = ref('')
const loading = ref(false)

async function handleRegister() {
  loading.value = true
  error.value = ''
  success.value = ''
  try {
    // Check if user already exists by attempting login
    const loginCheck = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value })
    })
    const loginData = await loginCheck.json()
    if (loginData.access) {
      error.value = 'This email is already registered. Please login instead.'
      loading.value = false
      return
    }

    const res = await fetch(`${API_URL}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value })
    })
    const data = await res.json()
    if (res.ok || res.status === 201) {
      success.value = 'Registration successful! Redirecting to login...'
      setTimeout(() => router.push('/login'), 1500)
    } else {
      error.value = data.message || data.error || 'Registration failed.'
    }
  } catch (err) {
    error.value = 'Network error. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
