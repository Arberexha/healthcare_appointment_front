<script setup>
import { ref, inject, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import HealthIcon from '@/assets/health-icon.svg'
import NotificationService from '@/services/notificationService'

const router = useRouter()
const auth = useAuthStore()
const showDropdown = ref(false)
const toggleDropdown = () => (showDropdown.value = !showDropdown.value)

const unseenCount = ref(0)

const toggleSidebar = inject('toggleSidebar')

const fetchNotificationCount = async () => {
  const userId = auth.loggedInUser?.id
  if (!userId) return

  try {
    const notifications = await NotificationService.getUserNotifications(userId)
    unseenCount.value = notifications.filter(n => !n.seen).length
  } catch (err) {
    console.error('Failed to load notification count', err)
  }
}


onMounted(() => {
  fetchNotificationCount()

  window.addEventListener('focus', () => {
    if (localStorage.getItem('notificationsRead') === 'true') {
      fetchNotificationCount()
      localStorage.removeItem('notificationsRead')
    }
  })
})

const handleLogout = () => {
  auth.logOut()
  router.push('/auth/login')
}

const handleForgotPassword = () => {
  router.push('/auth/forgot-password')
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
    <div class="container-fluid">
      <!-- ☰ Sidebar toggle -->
      <button class="btn btn-outline-success me-3" @click="toggleSidebar">☰</button>

      <!-- Logo + title -->
      <router-link to="/" class="d-flex align-items-center gap-2 text-decoration-none">
        <img :src="HealthIcon" alt="Logo" height="40" />
        <span class="navbar-brand fw-bold text-success fs-5 mb-0">CareConnect</span>
      </router-link>

      <!-- Notification bell -->
      <router-link to="/activity" class="position-relative me-4 text-decoration-none text-dark">
        <i class="bi bi-bell fs-5"></i>
        <span
            v-if="unseenCount > 0"
            class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style="font-size: 0.6rem;"
        >
          {{ unseenCount }}
        </span>
      </router-link>

      <!-- Account dropdown -->
      <div class="dropdown ms-auto position-relative">
        <button class="btn btn-outline-success dropdown-toggle fw-semibold" type="button" @click="toggleDropdown">
          👤 {{ auth.loggedInUser?.name || 'User' }}
        </button>
        <ul
            class="dropdown-menu dropdown-menu-end mt-2"
            :class="{ show: showDropdown }"
            style="position: absolute; right: 0; top: 100%; z-index: 1050;"
        >
          <li>
            <button class="dropdown-item fw-semibold" @click="handleForgotPassword">
              🔑 Forgot Password?
            </button>
          </li>
          <li>
            <button class="dropdown-item text-danger fw-semibold" @click="handleLogout">
              🔓 Log Out
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
