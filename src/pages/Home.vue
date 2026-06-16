<template>
  <div>
    <div class="page-bg bg-home"></div>
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="hero-title">🎬 MovieApp</h1>
        <p class="hero-subtitle">Discover, explore, and manage your favorite movies all in one place.</p>
        <div class="mt-4 d-flex justify-content-center gap-3 flex-wrap">
          <router-link to="/movies" class="btn btn-primary btn-lg px-4">Browse Movies</router-link>
          <router-link v-if="!userStore.token" to="/register" class="btn btn-outline-light btn-lg px-4">Get Started</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '../stores/user'
const userStore = useUserStore()
</script>
