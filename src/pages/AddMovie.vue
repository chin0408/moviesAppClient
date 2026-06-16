<template>
  <div>
    <div class="page-bg bg-addmovie"></div>
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-6">
          <div class="detail-card">
            <h2 class="page-title text-center mb-4">Add New Movie</h2>
            <div v-if="error" class="alert alert-danger">{{ error }}</div>
            <div v-if="success" class="alert alert-success">{{ success }}</div>
            <form @submit.prevent="handleAdd">
              <div class="mb-3">
                <label class="form-label">Title</label>
                <input type="text" class="form-control" v-model="form.title" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Director</label>
                <input type="text" class="form-control" v-model="form.director" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Year</label>
                <input type="number" class="form-control" v-model="form.year" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Description</label>
                <textarea class="form-control" rows="3" v-model="form.description" required></textarea>
              </div>
              <div class="mb-3">
                <label class="form-label">Genre</label>
                <input type="text" class="form-control" v-model="form.genre" required />
              </div>
              <button type="submit" class="btn btn-primary w-100" :disabled="loading">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                {{ loading ? 'Adding...' : 'Add Movie' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../stores/user'
import { useRouter } from 'vue-router'

const API_URL = import.meta.env.VITE_API_URL
const userStore = useUserStore()
const router = useRouter()

const form = ref({ title: '', director: '', year: 2024, description: '', genre: '' })
const error = ref('')
const success = ref('')
const loading = ref(false)

async function handleAdd() {
  loading.value = true
  error.value = ''
  success.value = ''
  try {
    const res = await fetch(`${API_URL}/movies/addMovie`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userStore.token}`
      },
      body: JSON.stringify({ ...form.value, year: Number(form.value.year) })
    })
    const data = await res.json()
    if (res.ok) {
      success.value = 'Movie added successfully!'
      setTimeout(() => router.push('/admin'), 1500)
    } else {
      error.value = data.message || data.error || 'Failed to add movie.'
    }
  } catch (err) {
    error.value = 'Network error. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
