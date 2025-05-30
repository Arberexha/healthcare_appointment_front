<script setup>
import Sidebar from '@/components/ui/Sidebar.vue'
import { onMounted, ref, provide } from 'vue'
import DoctorService from '@/services/doctorService'
import { useAuthStore } from '@/stores/auth'
import Navbar from "@/components/ui/Navbar.vue";

const showSidebar = ref(true)
const toggleSidebar = () => showSidebar.value = !showSidebar.value
provide('toggleSidebar', toggleSidebar)

const auth = useAuthStore()
const doctorId = auth.loggedInUser.id

const todaySchedule = ref('')

const fetchStats = async () => {
  try {
    const schedule = await DoctorService.getSchedule(doctorId)
    todaySchedule.value = schedule?.today || 'No schedule today'
  } catch (err) {
    console.error('Error loading doctor dashboard stats:', err)
  }
}

onMounted(fetchStats)

const cards = [
  {
    title: 'Today\'s Schedule',
    get value() {
      return todaySchedule.value
    },
    icon: 'bi bi-clock',
    color: 'warning'
  }
]
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 p-4">
        <div class="container">
          <h2 class="mb-4 text-success">Doctor Dashboard 🩺</h2>
          <div class="row g-4">
            <div class="col-md-6 col-lg-3" v-for="(card, index) in cards" :key="index">
              <div class="card shadow-sm border-0 h-100 text-center p-3">
                <i :class="`${card.icon} text-${card.color} fs-1 mb-2`"></i>
                <h5 class="text-muted">{{ card.title }}</h5>
                <p class="fs-4 fw-bold">{{ card.value }}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.card {
  border-radius: 1rem;
}
</style>
