<script setup>
import Sidebar from '@/components/ui/Sidebar.vue'
import Navbar from '@/components/ui/Navbar.vue'
import { onMounted, ref, provide } from 'vue'
import DoctorService from '@/services/doctorService'
import AppointmentService from '@/services/appointmentService.js'
import { useAuthStore } from '@/stores/auth'
import AppointmentCard from '@/components/ui/AppointmentCard.vue'
import { useRouter } from 'vue-router'

const showSidebar = ref(true)
const toggleSidebar = () => (showSidebar.value = !showSidebar.value)
provide('toggleSidebar', toggleSidebar)

const auth = useAuthStore()
const router = useRouter()

const cancelledAppointments = ref([])
const isLoading = ref(false)
const error = ref('')

const fetchCancelledAppointments = async (doctorId) => {
  isLoading.value = true
  error.value = ''
  try {
    const all = await AppointmentService.getAppointmentsByDoctor(doctorId)
    cancelledAppointments.value = all.filter(a => a.status === 'cancelled')
  } catch (err) {
    error.value = 'Failed to load cancelled appointments.'
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

const goBack = () => {
  router.push({ name: 'doctor-dashboard' })
}

onMounted(async () => {
  try {
    const doctor = await DoctorService.getDoctorByUserId(auth.loggedInUser.id)
    if (!doctor?.id) {
      error.value = 'Doctor profile not found.'
      return
    }
    await fetchCancelledAppointments(doctor.id)
  } catch (err) {
    error.value = 'Failed to load doctor data.'
  }
})
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light animate__animated animate__fadeIn">

    <div class="d-flex flex-grow-1">

      <main class="flex-grow-1 p-5">
        <div class="container">
          <!-- Back Button -->
          <div class="top-bar mb-4">
            <button class="go-back" @click="goBack">
              <i class="bi bi-arrow-left"></i> Back to Dashboard
            </button>
          </div>

          <h2 class="mb-5 text-success fw-bold">Cancelled Appointments</h2>

          <div v-if="error" class="alert alert-danger fs-5">{{ error }}</div>

          <div v-if="isLoading" class="text-center my-5">
            <div class="spinner-border text-success" style="width:3rem; height:3rem;" role="status"></div>
            <p class="mt-3 fs-5">Loading cancelled appointments...</p>
          </div>

          <div v-if="!isLoading && cancelledAppointments.length === 0" class="text-muted fs-5 text-center my-5">
            No cancelled appointments.
          </div>

          <div v-if="cancelledAppointments.length" class="appointments-grid">
            <AppointmentCard
                v-for="appt in cancelledAppointments"
                :key="appt.id"
                :appointment="appt"
                :show-actions="false"
            />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css';
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.top-bar {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 2rem;
}

.go-back {
  background: transparent;
  border: none;
  color: #198754;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
}
.go-back:hover {
  color: #145c32;
}

.appointments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}
</style>
