<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark sticky-top">
      <div class="container">
        <router-link class="navbar-brand" to="/">🎬 MovieApp</router-link>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav ms-auto align-items-center gap-2">
            <li class="nav-item">
              <router-link class="nav-link" to="/movies">Movies</router-link>
            </li>
            <template v-if="!userStore.token">
              <li class="nav-item">
                <router-link class="nav-link" to="/login">Login</router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" to="/register">Register</router-link>
              </li>
            </template>
            <template v-else>
              <li v-if="userStore.isAdmin" class="nav-item">
                <router-link class="nav-link" to="/admin">Admin Dashboard</router-link>
              </li>
              <li class="nav-item">
                <button class="btn btn-outline-light btn-sm" @click="logout">Logout</button>
              </li>
            </template>
          </ul>
        </div>
      </div>
    </nav>
    <router-view />
  </div>
</template>

<script setup>
import { useUserStore } from './stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

function logout() {
  userStore.clearSession()
  router.push('/login')
}
</script>
