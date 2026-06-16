<template>
  <div>
    <div class="page-bg bg-movies"></div>
    <div class="container py-5">
      <h1 class="page-title text-center mb-4">🍿 Movie Catalog</h1>

      <!-- Filter & Sort Controls -->
      <div class="row g-3 mb-4">
        <div class="col-md-4">
          <input
            type="text"
            class="form-control"
            v-model="searchQuery"
            placeholder="🔍 Search by title or director..."
          />
        </div>
        <div class="col-md-3">
          <select class="form-control" v-model="selectedGenre">
            <option value="">All Genres</option>
            <option v-for="genre in genres" :key="genre" :value="genre">{{ genre }}</option>
          </select>
        </div>
        <div class="col-md-3">
          <select class="form-control" v-model="sortBy">
            <option value="title-asc">Title (A-Z)</option>
            <option value="title-desc">Title (Z-A)</option>
            <option value="year-desc">Year (Newest)</option>
            <option value="year-asc">Year (Oldest)</option>
          </select>
        </div>
        <div class="col-md-2">
          <button class="btn btn-outline-light w-100" @click="resetFilters">Reset</button>
        </div>
      </div>

      <p v-if="!loading" class="mb-3" style="color: rgba(255,255,255,0.5);">
        Showing {{ filteredMovies.length }} of {{ movies.length }} movies
      </p>

      <div v-if="loading" class="loading-spinner">
        <div class="spinner-border text-light" style="width: 3rem; height: 3rem;"></div>
      </div>

      <div v-else-if="filteredMovies.length === 0" class="text-center py-5">
        <p style="color: rgba(255,255,255,0.6); font-size: 1.2rem;">No movies match your filters.</p>
      </div>

      <div v-else class="row g-4">
        <div class="col-md-6 col-lg-4" v-for="movie in filteredMovies" :key="movie._id">
          <div class="movie-card card h-100">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title mb-2">{{ movie.title }}</h5>
              <p class="mb-1" style="color: rgba(255,255,255,0.6);"><small>Directed by {{ movie.director }}</small></p>
              <p class="mb-2"><span class="badge">{{ movie.genre }}</span> <span class="ms-2" style="color: rgba(255,255,255,0.5);">{{ movie.year }}</span></p>
              <p class="card-text flex-grow-1" style="color: rgba(255,255,255,0.7);">{{ movie.description?.substring(0, 100) }}{{ movie.description?.length > 100 ? '...' : '' }}</p>
              <router-link :to="`/movies/${movie._id}`" class="btn btn-primary mt-auto">View Movie</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const API_URL = import.meta.env.VITE_API_URL
const movies = ref([])
const loading = ref(true)
const searchQuery = ref('')
const selectedGenre = ref('')
const sortBy = ref('title-asc')

const genres = computed(() => {
  const allGenres = movies.value.map(m => m.genre).filter(Boolean)
  return [...new Set(allGenres)].sort()
})

const filteredMovies = computed(() => {
  let result = [...movies.value]

  // Search filter
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(m =>
      m.title?.toLowerCase().includes(q) ||
      m.director?.toLowerCase().includes(q)
    )
  }

  // Genre filter
  if (selectedGenre.value) {
    result = result.filter(m => m.genre === selectedGenre.value)
  }

  // Sort
  const [field, direction] = sortBy.value.split('-')
  result.sort((a, b) => {
    let valA = a[field]
    let valB = b[field]
    if (typeof valA === 'string') {
      valA = valA.toLowerCase()
      valB = valB?.toLowerCase() || ''
    }
    if (valA < valB) return direction === 'asc' ? -1 : 1
    if (valA > valB) return direction === 'asc' ? 1 : -1
    return 0
  })

  return result
})

function resetFilters() {
  searchQuery.value = ''
  selectedGenre.value = ''
  sortBy.value = 'title-asc'
}

onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/movies/getMovies`)
    const data = await res.json()
    movies.value = data.movies || data || []
  } catch (err) {
    console.error('Error fetching movies:', err)
  } finally {
    loading.value = false
  }
})
</script>
