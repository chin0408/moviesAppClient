<template>
  <div>
    <div class="page-bg bg-addmovie"></div>
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-6">
          <div class="detail-card">
            <h2 class="page-title text-center mb-4">Update Movie</h2>
            <div v-if="loading" class="text-center py-4">
              <div class="spinner-border text-light"></div>
            </div>
            <template v-else>
              <div v-if="error" class="alert alert-danger">{{ error }}</div>
              <div v-if="success" class="alert alert-success">{{ success }}</div>
              <form @submit.prevent="handleUpdate">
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
                <div class="d-flex gap-2">
                  <button type="submit" class="btn btn-primary flex-grow-1" :disabled="submitting">
                    <span v-if="submitting" class="spinner-border spinner-border-sm me-2"></span>
                    {{ submitting ? 'Updating...' : 'Update Movie' }}
                  </button>
                  <router-link to="/admin" class="btn btn-outline-light">Cancel</router-link>
                </div>
              </form>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const API_URL = import.meta.env.VITE_API_URL
const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const form = ref({ title: '', director: '', year: 2024, description: '', genre: '' })
const error = ref('')
const success = ref('')
const loading = ref(true)
const submitting = ref(false)

onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/movies/getMovie/${route.params.id}`)
    const data = await res.json()
    const movie = data.movie || data
    form.value = {
      title: movie.title,
      director: movie.director,
      year: movie.year,
      description: movie.description,
      genre: movie.genre
    }
  } catch (err) {
    error.value = 'Failed to load movie details.'
  } finally {
    loading.value = false
  }
})

async function handleUpdate() {
  submitting.value = true
  error.value = ''
  success.value = ''
  try {
    const res = await fetch(`${API_URL}/movies/updateMovie/${route.params.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userStore.token}`
      },
      body: JSON.stringify({ ...form.value, year: Number(form.value.year) })
    })
    const data = await res.json()
    if (res.ok) {
      success.value = 'Movie updated successfully!'
      setTimeout(() => router.push('/admin'), 1500)
    } else {
      error.value = data.message || data.error || 'Failed to update movie.'
    }
  } catch (err) {
    error.value = 'Network error. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>
