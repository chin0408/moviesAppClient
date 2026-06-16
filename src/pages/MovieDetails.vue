<template>
  <div>
    <div class="page-bg bg-detail"></div>
    <div class="container py-5">
      <div v-if="loading" class="loading-spinner">
        <div class="spinner-border text-light" style="width: 3rem; height: 3rem;"></div>
      </div>

      <div v-else-if="movie" class="row justify-content-center">
        <div class="col-lg-8">
          <div class="detail-card">
            <router-link to="/movies" class="btn btn-outline-light btn-sm mb-4">&larr; Back to Movies</router-link>
            <h1 style="font-weight: 800; color: #fff;">{{ movie.title }}</h1>
            <div class="d-flex gap-3 align-items-center my-3 flex-wrap">
              <span class="badge" style="background: linear-gradient(135deg, var(--primary), var(--secondary)); padding: 8px 16px; border-radius: 20px;">{{ movie.genre }}</span>
              <span style="color: rgba(255,255,255,0.6);">{{ movie.year }}</span>
              <span style="color: rgba(255,255,255,0.6);">Directed by <strong style="color: #fff;">{{ movie.director }}</strong></span>
            </div>
            <p style="color: rgba(255,255,255,0.8); line-height: 1.8; font-size: 1.1rem;">{{ movie.description }}</p>

            <!-- Comments Section -->
            <hr style="border-color: rgba(108, 99, 255, 0.2); margin: 2rem 0;" />
            <h4 style="font-weight: 700; color: #fff;">💬 Comments</h4>

            <div v-if="comments.length === 0" class="mt-3" style="color: rgba(255,255,255,0.5);">
              No comments yet. Be the first to comment!
            </div>
            <div v-else class="mt-3">
              <div class="comment-box" v-for="(c, i) in comments" :key="i">
                <p class="mb-1" style="color: rgba(255,255,255,0.85);">{{ c.comment }}</p>
                <small style="color: rgba(255,255,255,0.4);">{{ c.userId?.email || 'Anonymous' }}</small>
              </div>
            </div>

            <!-- Add Comment -->
            <div v-if="userStore.token && !userStore.isAdmin" class="mt-4">
              <div v-if="commentError" class="alert alert-danger py-2 mb-2">{{ commentError }}</div>
              <div class="d-flex gap-2">
                <input
                  type="text"
                  class="form-control"
                  v-model="newComment"
                  placeholder="Write a comment..."
                  @keyup.enter="addComment"
                />
                <button id="addComment" class="btn btn-primary" @click="addComment" :disabled="!newComment.trim()">Comment</button>
              </div>
            </div>
            <div v-else-if="userStore.token && userStore.isAdmin" class="mt-4">
              <p style="color: rgba(255,255,255,0.5); font-style: italic;">Admin users cannot add comments.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '../stores/user'

const API_URL = import.meta.env.VITE_API_URL
const route = useRoute()
const userStore = useUserStore()

const movie = ref(null)
const comments = ref([])
const newComment = ref('')
const commentError = ref('')
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/movies/getMovie/${route.params.id}`)
    const data = await res.json()
    movie.value = data.movie || data
    await fetchComments()
  } catch (err) {
    console.error('Error fetching movie:', err)
  } finally {
    loading.value = false
  }
})

async function fetchComments() {
  try {
    const res = await fetch(`${API_URL}/movies/getComments/${route.params.id}`, {
      headers: { Authorization: `Bearer ${userStore.token}` }
    })
    const data = await res.json()
    comments.value = data.comments || data || []
  } catch (err) {
    console.error('Error fetching comments:', err)
  }
}

async function addComment() {
  if (!newComment.value.trim()) return
  commentError.value = ''
  try {
    const res = await fetch(`${API_URL}/movies/addComment/${route.params.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userStore.token}`
      },
      body: JSON.stringify({ comment: newComment.value })
    })
    const data = await res.json()
    if (res.ok) {
      newComment.value = ''
      await fetchComments()
    } else {
      commentError.value = data.message || data.error || 'Failed to add comment.'
    }
  } catch (err) {
    commentError.value = 'Network error. Please try again.'
  }
}
</script>
