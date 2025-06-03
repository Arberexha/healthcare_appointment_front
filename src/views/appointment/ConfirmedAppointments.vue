<script setup>
import Sidebar from '@/components/ui/Sidebar.vue'
import Navbar from '@/components/ui/Navbar.vue'
import AppointmentFilter from '@/components/ui/AppointmentFilter.vue'
import { onMounted, ref, provide, computed } from 'vue'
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

const rawAppointments = ref([])
const filteredAppointments = ref([])
const isLoading = ref(false)
const error = ref('')

// Fetch only confirmed on mount, then keep a separate “raw” copy
const fetchAppointments = async (doctorId) => {
  isLoading.value = true
  error.value = ''
  try {
    const all = await AppointmentService.getAppointmentsByDoctor(doctorId)
    rawAppointments.value = all.filter(a => a.status === 'confirmed')
    filteredAppointments.value = [...rawAppointments.value]
  } catch (err) {
    error.value = 'Failed to load confirmed appointments.'
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

// Compute unique clinics from rawAppointments
const clinicOptions = computed(() => {
  const set = new Set(rawAppointments.value.map(a => a.clinic.name))
  return Array.from(set)
})

// Handler when filter criteria change
const onFilterChanged = ({ patientText, clinic, startDate, endDate }) => {
  filteredAppointments.value = rawAppointments.value.filter(a => {
    // Patient name or email match (case-insensitive)
    const fullName = a.patient.fullName || a.patient.user?.fullName || ''
    const email = a.patient.email || ''
    const textMatch = (
        fullName.toLowerCase().includes(patientText.toLowerCase()) ||
        email.toLowerCase().includes(patientText.toLowerCase())
    )

    // Clinic match
    const clinicMatch = clinic === '' || a.clinic.name === clinic

    // Date range match
    const apptDate = new Date(a.appointmentDate).toISOString().slice(0, 10)
    const afterStart = !startDate || apptDate >= startDate
    const beforeEnd = !endDate || apptDate <= endDate

    return textMatch && clinicMatch && afterStart && beforeEnd
  })
}

// Remove single appointment when “done”
const updateStatus = async (id, newStatus) => {
  try {
    await AppointmentService.updateAppointment(id, { status: newStatus })
    rawAppointments.value = rawAppointments.value.filter(a => a.id !== id)
    filteredAppointments.value = filteredAppointments.value.filter(a => a.id !== id)
  } catch (err) {
    error.value = 'Failed to update appointment status.'
    console.error(err)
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
    await fetchAppointments(doctor.id)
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

          <h2 class="mb-4 text-success fw-bold">Confirmed Appointments</h2>

          <AppointmentFilter
              :clinicOptions="clinicOptions"
              @filter-changed="onFilterChanged"
          />

          <div v-if="error" class="alert alert-danger mb-4">{{ error }}</div>

          <div v-if="isLoading" class="d-flex justify-content-center align-items-center" style="height: 200px;">
            <div class="text-center">
              <div class="spinner-border text-success mb-3" style="width:3rem; height:3rem;" role="status"></div>
              <p class="fs-5">Loading appointments...</p>
            </div>
          </div>

          <div
              v-else-if="filteredAppointments.length === 0"
              class="d-flex justify-content-center align-items-center"
              style="height: 200px;"
          >
            <p class="text-muted fs-5">No confirmed appointments found.</p>
          </div>

          <div v-else class="row g-4">
            <div
                v-for="appt in filteredAppointments"
                :key="appt.id"
                class="col-sm-6 col-md-4 col-lg-3"
            >
              <div class="card shadow-sm h-100 d-flex flex-column">
                <div class="card-body flex-grow-1 p-3">
                  <AppointmentCard
                      :appointment="appt"
                      :show-actions="false"
                  />
                </div>
                <div class="card-footer bg-transparent border-0 text-center py-3">
                  <button
                      class="btn btn-success w-100"
                      @click="updateStatus(appt.id, 'done')"
                  >
                    <i class="bi bi-check2-circle me-1"></i>
                    Mark Done
                  </button>
                </div>
              </div>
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

main {
  background-color: #f8f9fa;
  border-radius: 0.5rem;
}

h2 {
  font-size: 1.75rem;
}

.card {
  border-radius: 1rem;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.card-body {
  padding-bottom: 0.5rem;
}

.card-footer .btn-success {
  border-radius: 0.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-footer .btn-success i {
  font-size: 1.1rem;
}

@media (max-width: 576px) {
  .col-sm-6 {
    flex: 0 0 100%;
    max-width: 100%;
  }
}
</style>
