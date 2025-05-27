<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()
const showDropdown = ref(false)

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const handleLogout = () => {
  auth.logOut()
  router.push('/auth/login')
}
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <!-- Top Navbar -->
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
      <div class="container-fluid justify-content-end">
        <div class="dropdown">
          <button
              class="btn btn-outline-success dropdown-toggle fw-semibold"
              type="button"
              @click="toggleDropdown"
          >
            👤 {{ auth.user?.email || 'User' }}
          </button>
          <ul class="dropdown-menu dropdown-menu-end mt-2" :class="{ show: showDropdown }">
            <li>
              <button class="dropdown-item text-danger fw-semibold" @click="handleLogout">
                🔓 Log Out
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Welcome Box -->
    <main class="flex-grow-1 d-flex justify-content-center align-items-center">
      <div class="card shadow-lg p-4 border-0" style="max-width: 600px; width: 100%;">
        <div class="card-body text-center">
          <h1 class="card-title text-success mb-3">
            Welcome to the Healthcare Appointment System 🩺
          </h1>
          <p class="card-text text-muted">
            Manage your appointments, view schedules, and take charge of your health 💚
          </p>
        </div>
      </div>
    </main>
  </div>
</template>
