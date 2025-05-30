<script setup>
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, provide } from 'vue'

const showSidebar = ref(false)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}

provide('toggleSidebar', toggleSidebar)
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 d-flex justify-content-center align-items-center p-4">
        <div class="card shadow-lg p-4 border-0 text-center" style="max-width: 600px; width: 100%;">
          <div class="card-body">
            <h1 class="card-title text-danger mb-3">
              ⛔ Access Denied
            </h1>
            <p class="card-text text-muted">
              You do not have permission to access this page.
            </p>
            <router-link to="/" class="btn btn-outline-secondary mt-3">
              Go to Home
            </router-link>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.card-title {
  font-size: 2rem;
}
</style>
