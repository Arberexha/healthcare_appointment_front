<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, provide, onMounted } from 'vue'
import AppointmentService from '@/services/appointmentService.js'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAppToast } from '@/composables/useAppToast.js'

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)

const router = useRouter()
const authStore = useAuthStore()
const { showError } = useAppToast()

const appointments = ref([])
const isLoading = ref(false)
const error = ref('')

const fetchAppointments = async () => {
  if (!authStore.loggedInUser?.id) {
    error.value = 'User not logged in.'
    return
  }
  isLoading.value = true
  error.value = ''
  try {
    appointments.value = await AppointmentService.getAppointmentsByPatient(authStore.loggedInUser.id)
  } catch (err) {
    error.value = 'Failed to load appointments.'
    showError(error.value)
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

const formatDate = (isoString) => {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC'
  }
  return new Date(isoString).toLocaleString(undefined, options)
}

onMounted(() => {
  fetchAppointments()
})
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 p-4">
        <div class="container">
          <h1 class="text-success mb-5 text-center">📅 My Appointments</h1>

          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <div v-if="isLoading" class="text-center my-5">
            <div class="spinner-border text-success" role="status"></div>
            <p class="mt-3">Loading appointments...</p>
          </div>

          <div v-if="!isLoading && appointments.length === 0" class="text-center text-muted my-5">
            No appointments booked yet.
          </div>

          <div class="appointments-grid" v-if="appointments.length">
            <div v-for="appointment in appointments" :key="appointment.id" class="appointment-card animate__animated animate__fadeInUp">
              <h4 class="doctor-name">
                Dr. {{ appointment.doctor.fullName || appointment.doctor.user?.fullName }}
              </h4>
              <p class="clinic-name">
                <i class="bi bi-hospital-fill icon"></i> {{ appointment.clinic.name }}
              </p>
              <p class="appointment-date">
                <i class="bi bi-calendar-event icon"></i> {{ formatDate(appointment.appointmentDate) }}
              </p>
              <p class="status" :class="{
                'text-success': appointment.status === 'confirmed',
                'text-warning': appointment.status === 'pending',
                'text-danger': appointment.status === 'cancelled'
              }">
                Status: {{ appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1) }}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css';
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.container {
  max-width: 900px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.appointments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.8rem;
}

.appointment-card {
  background: white;
  padding: 1.8rem 2rem;
  border-radius: 1.2rem;
  box-shadow: 0 6px 18px rgba(25, 135, 84, 0.15);
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.appointment-card:hover {
  box-shadow: 0 14px 40px rgba(25, 135, 84, 0.3);
  transform: translateY(-8px) scale(1.03);
  cursor: pointer;
}

.doctor-name {
  font-weight: 700;
  font-size: 1.4rem;
  color: #198754;
  margin-bottom: 0.4rem;
}

.clinic-name, .appointment-date, .status {
  font-size: 1rem;
  color: #4a4a4a;
  margin: 0.2rem 0;
  display: flex;
  align-items: center;
}

.status.text-success {
  font-weight: 600;
  color: #28a745;
}
.status.text-warning {
  font-weight: 600;
  color: #ffc107;
}
.status.text-danger {
  font-weight: 600;
  color: #dc3545;
}

.icon {
  margin-right: 0.6rem;
  font-size: 1.2rem;
  color: #198754;
}
</style>
