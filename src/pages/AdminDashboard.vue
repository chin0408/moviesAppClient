<template>
  <div>
    <div class="page-bg bg-admin"></div>
    <div class="container py-5">
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h1 class="page-title mb-0">🛠️ Admin Dashboard</h1>
        <router-link to="/addMovie" class="btn btn-primary">+ Add Movie</router-link>
      </div>

      <div v-if="loading" class="loading-spinner">
        <div class="spinner-border text-light" style="width: 3rem; height: 3rem;"></div>
      </div>

      <div v-else class="table-responsive">
        <table class="table table-dark table-hover align-middle">
          <thead>
            <tr>
              <th>Title</th>
              <th>Director</th>
              <th>Year</th>
              <th>Genre</th>
              <th class="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="movie in movies" :key="movie._id">
              <td style="font-weight: 600;">{{ movie.title }}</td>
              <td>{{ movie.director }}</td>
              <td>{{ movie.year }}</td>
              <td><span class="badge" style="background: var(--primary);">{{ movie.genre }}</span></td>
              <td class="text-center">
                <div class="d-flex justify-content-center gap-2">
                  <router-link :to="`/updateMovie/${movie._id}`" class="btn btn-warning btn-sm">Update</router-link>
                  <button class="btn btn-danger btn-sm" @click="deleteMovie(movie._id)">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '../stores/user'

const API_URL = import.meta.env.VITE_API_URL
const userStore = useUserStore()

const movies = ref([])
const loading = ref(true)

onMounted(() => fetchMovies())

async function fetchMovies() {
  loading.value = true
  try {
    const res = await fetch(`${API_URL}/movies/getMovies`)
    const data = await res.json()
    movies.value = data.movies || data || []
  } catch (err) {
    console.error('Error fetching movies:', err)
  } finally {
    loading.value = false
  }
}

async function deleteMovie(id) {
  if (!confirm('Are you sure you want to delete this movie?')) return
  try {
    const res = await fetch(`${API_URL}/movies/deleteMovie/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${userStore.token}` }
    })
    if (res.ok) {
      movies.value = movies.value.filter(m => m._id !== id)
    }
  } catch (err) {
    console.error('Error deleting movie:', err)
  }
}
</script>
