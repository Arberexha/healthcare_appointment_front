<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, onMounted, provide } from 'vue'
import NotificationService from '@/services/notificationService'
import { useAuthStore } from '@/stores/auth'
import { format } from 'date-fns'

const auth = useAuthStore()
const notifications = ref([])
const loading = ref(true)

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)

onMounted(async () => {
  try {
    const userId = auth.loggedInUser?.id
    if (!userId) return

    const allNotifications = await NotificationService.getUserNotifications(userId)
    notifications.value = allNotifications

    // Mark unseen notifications as read
    for (const n of allNotifications) {
      if (!n.seen) {
        await NotificationService.markAsRead(n.id)
      }
    }
  } catch (err) {
    console.error('Failed to load notifications:', err)
  } finally {
    loading.value = false
  }
})

</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />

      <main class="flex-grow-1 p-4">
        <div class="container" style="max-width: 700px;">
          <h2 class="mb-4">Activity Log</h2>

          <div v-if="loading" class="text-muted">Loading...</div>
          <div v-else-if="notifications.length === 0" class="text-muted">No notifications yet.</div>

          <div
              v-for="notification in notifications"
              :key="notification.id"
              class="card mb-3 shadow-sm p-3"
          >
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <span
                    class="badge me-2"
                    :class="{
                    'bg-danger': notification.type === 'CANCELLED',
                    'bg-success': notification.type === 'CONFIRMED',
                    'bg-secondary': notification.type !== 'CANCELLED' && notification.type !== 'CONFIRMED'
                  }"
                >
                  {{ notification.type }}
                </span>
                {{ notification.message }}
              </div>
              <small class="text-muted">
                {{ format(new Date(notification.timestamp), 'dd MMM yyyy, HH:mm') }}
              </small>
            </div>
          </div>
        </div>
      </main>
    </div>

    <footer class="text-center py-3 mt-auto bg-white border-top text-muted small">
      &copy; 2025 CareConnect. All rights reserved.
    </footer>
  </div>
</template>

<style scoped>
.badge {
  font-size: 0.8rem;
}
</style>
