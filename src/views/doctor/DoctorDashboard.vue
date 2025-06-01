<script setup>
import Sidebar from '@/components/ui/Sidebar.vue'
import Navbar from '@/components/ui/Navbar.vue'
import { onMounted, ref, provide } from 'vue'
import DoctorService from '@/services/doctorService'
import AppointmentService from '@/services/appointmentService.js'
import { useAuthStore } from '@/stores/auth'

const showSidebar = ref(true)
const toggleSidebar = () => showSidebar.value = !showSidebar.value
provide('toggleSidebar', toggleSidebar)

const auth = useAuthStore()

const appointments = ref([])
const isLoadingAppointments = ref(false)
const errorAppointments = ref('')

const fetchAppointments = async (doctorId) => {
  isLoadingAppointments.value = true
  errorAppointments.value = ''
  try {
    appointments.value = await AppointmentService.getAppointmentsByDoctor(doctorId)
  } catch (err) {
    errorAppointments.value = 'Failed to load appointments.'
    console.error(err)
  } finally {
    isLoadingAppointments.value = false
  }
}

const updateStatus = async (appointmentId, newStatus) => {
  try {
    const updatedAppointment = await AppointmentService.updateAppointment(appointmentId, { status: newStatus })
    const idx = appointments.value.findIndex(a => a.id === appointmentId)
    if (idx !== -1) {
      appointments.value[idx].status = updatedAppointment.status
    }
  } catch (err) {
    console.error('Failed to update appointment status:', err)
    errorAppointments.value = 'Failed to update appointment status.'
  }
}

onMounted(async () => {
  try {
    const doctor = await DoctorService.getDoctorByUserId(auth.loggedInUser.id)
    if (!doctor?.id) {
      errorAppointments.value = 'Doctor profile not found.'
      return
    }
    const doctorId = doctor.id
    await fetchAppointments(doctorId)
  } catch (err) {
    console.error('Failed to initialize doctor dashboard:', err)
    errorAppointments.value = 'Failed to load doctor data.'
  }
})
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 p-5">
        <div class="container">
          <h2 class="mb-5 text-success fw-bold">Doctor Dashboard 🩺</h2>

          <h4 class="mb-4 text-success">Upcoming Appointments</h4>

          <div v-if="errorAppointments" class="alert alert-danger fs-5">{{ errorAppointments }}</div>

          <div v-if="isLoadingAppointments" class="text-center my-5">
            <div class="spinner-border text-success" role="status" style="width: 3rem; height: 3rem;"></div>
            <p class="mt-3 fs-5">Loading appointments...</p>
          </div>

          <div v-if="!isLoadingAppointments && appointments.length === 0" class="text-muted fs-5 text-center my-5">
            No upcoming appointments.
          </div>

          <div v-if="appointments.length" class="appointments-grid">
            <div
                v-for="appt in appointments"
                :key="appt.id"
                class="appointment-card p-4 rounded-4 d-flex flex-column shadow-sm"
            >
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="patient-name mb-0">
                  Patient: <span class="fw-normal">{{ appt.patient.fullName || appt.patient.user?.fullName }}</span>
                </h5>
                <span
                    :class="{
                    'badge bg-success': appt.status === 'confirmed',
                    'badge bg-warning text-dark': appt.status === 'pending',
                    'badge bg-danger': appt.status === 'cancelled'
                  }"
                    class="status-badge"
                >
                  {{ appt.status.charAt(0).toUpperCase() + appt.status.slice(1) }}
                </span>
              </div>

              <p class="mb-1 fs-6"><strong>Date:</strong> {{ new Date(appt.appointmentDate).toLocaleString() }}</p>
              <p class="mb-1 fs-6"><strong>Clinic:</strong> {{ appt.clinic.name }}</p>
              <p class="mb-3 fs-6"><strong>Patient Email:</strong> {{ appt.patient.email }}</p>

              <div class="mt-auto d-flex gap-3">
                <button
                    class="btn btn-success flex-grow-1 fw-semibold"
                    :disabled="appt.status === 'confirmed'"
                    @click="updateStatus(appt.id, 'confirmed')"
                >
                  Confirm
                </button>
                <button
                    class="btn btn-outline-danger flex-grow-1 fw-semibold"
                    :disabled="appt.status === 'cancelled'"
                    @click="updateStatus(appt.id, 'cancelled')"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.appointments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}

.appointment-card {
  background: white;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  display: flex;
  flex-direction: column;
  min-height: 230px;
}

.appointment-card:hover {
  box-shadow: 0 15px 30px rgba(25, 135, 84, 0.25);
  transform: translateY(-6px);
  cursor: pointer;
}

.patient-name {
  color: #198754;
  font-size: 1.2rem;
}

.status-badge {
  font-size: 1rem;
  padding: 0.5em 0.9em;
  user-select: none;
}

button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  pointer-events: all;
}

button {
  padding: 0.55em 0;
  font-size: 1rem;
  border-radius: 0.5rem;
  text-transform: uppercase;
  transition: background-color 0.25s ease;
}
</style>
