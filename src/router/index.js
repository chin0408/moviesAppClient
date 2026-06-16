import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import Movies from '../pages/Movies.vue'
import MovieDetails from '../pages/MovieDetails.vue'
import AddMovie from '../pages/AddMovie.vue'
import AdminDashboard from '../pages/AdminDashboard.vue'
import UpdateMovie from '../pages/UpdateMovie.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { path: '/movies', name: 'Movies', component: Movies },
  { path: '/movies/:id', name: 'MovieDetails', component: MovieDetails, meta: { requiresAuth: true } },
  { path: '/addMovie', name: 'AddMovie', component: AddMovie, meta: { requiresAdmin: true } },
  { path: '/admin', name: 'AdminDashboard', component: AdminDashboard, meta: { requiresAdmin: true } },
  { path: '/updateMovie/:id', name: 'UpdateMovie', component: UpdateMovie, meta: { requiresAdmin: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  if (to.meta.requiresAuth && !userStore.token) {
    next('/login')
  } else if (to.meta.requiresAdmin && !userStore.isAdmin) {
    next('/movies')
  } else {
    next()
  }
})

export default router
