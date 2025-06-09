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
import AppButton from "@/components/ui/AppButton.vue";

const showSidebar = ref(true)
const toggleSidebar = () => (showSidebar.value = !showSidebar.value)
provide('toggleSidebar', toggleSidebar)

const auth = useAuthStore()
const router = useRouter()

const rawAppointments = ref([])
const filteredAppointments = ref([])
const isLoading = ref(false)
const error = ref('')

const showModal = ref(false)
const selectedAppointmentId = ref(null)
const appointmentNotes = ref('')

const showToast = ref(false)
const toastMessage = ref('')

const openNotesModal = (id) => {
  selectedAppointmentId.value = id
  appointmentNotes.value = ''
  showModal.value = true
}

const submitNotes = async () => {
  if (!appointmentNotes.value.trim()) {
    toastMessage.value = 'Please add notes before completing the appointment.'
    showToast.value = true
    setTimeout(() => (showToast.value = false), 3000)
    return
  }

  try {
    await AppointmentService.updateAppointment(selectedAppointmentId.value, {
      status: 'done',
      notes: appointmentNotes.value
    })
    rawAppointments.value = rawAppointments.value.filter(a => a.id !== selectedAppointmentId.value)
    filteredAppointments.value = filteredAppointments.value.filter(a => a.id !== selectedAppointmentId.value)
    showModal.value = false
  } catch (err) {
    error.value = 'Failed to update appointment with notes.'
    console.error(err)
  }
}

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

const clinicOptions = computed(() => {
  const set = new Set(rawAppointments.value.map(a => a.clinic.name))
  return Array.from(set)
})

const onFilterChanged = ({ patientText, startDate }) => {
  filteredAppointments.value = rawAppointments.value.filter(a => {
    const fullName = a.patient.fullName || a.patient.user?.fullName || ''
    const email = a.patient.email || ''
    const textMatch = (
        fullName.toLowerCase().includes(patientText.toLowerCase()) ||
        email.toLowerCase().includes(patientText.toLowerCase())
    )

    const apptDate = new Date(a.appointmentDate).toISOString().slice(0, 10)
    const afterStart = !startDate || apptDate >= startDate

    return textMatch && afterStart
  })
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
          <div class="top-bar mb-4">
            <AppButton class="go-back" @click="goBack">
              <i class="bi bi-arrow-left"></i> Back to Dashboard
            </AppButton>
          </div>

          <h2 class="mb-4 text-success fw-bold">Confirmed Appointments</h2>

          <AppointmentFilter
              :clinicOptions="clinicOptions"
              @filter-changed="onFilterChanged"
          />

          <div v-if="error" class="alert alert-danger mb-4">{{ error }}</div>

          <div
              v-if="isLoading"
              class="d-flex justify-content-center align-items-center"
              style="height: 200px;"
          >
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
                  <AppointmentCard :appointment="appt" :show-actions="false" />
                </div>
                <div class="card-footer bg-transparent border-0 text-center py-3">
                  <AppButton class="btn btn-success w-100" @click="openNotesModal(appt.id)">
                    <i class="bi bi-check2-circle me-1"></i>
                    Mark Done
                  </AppButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="modal-backdrop">
      <div class="modal-content">
        <h5 class="mb-3">Add Notes Before Completing</h5>
        <textarea
            class="form-control mb-3"
            v-model="appointmentNotes"
            placeholder="Enter diagnosis, prescriptions, or any notes..."
            rows="5"
        ></textarea>
        <div class="d-flex justify-content-end gap-2">
          <AppButton class="btn btn-secondary" @click="showModal = false">
            Cancel
          </AppButton>
          <AppButton class="btn btn-success" @click="submitNotes">
            Submit & Complete
          </AppButton>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div v-if="showToast" class="toast-container position-fixed bottom-0 end-0 p-3">
      <div class="toast-custom d-flex justify-content-between w-100">
        <i class="bi bi-exclamation-triangle-fill toast-icon"></i>
        <span class="flex-grow-1">{{ toastMessage }}</span>
        <button type="button" class="btn-close" @click="showToast = false" aria-label="Close"></button>
      </div>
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

/* Modal Styles */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1050;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content {
  background-color: white;
  padding: 2rem;
  border-radius: 0.75rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}

/* Toast Styles */
.toast-container {
  z-index: 1080;
  animation: fadeIn 0.4s ease-in-out;
}

.toast-custom {
  background: rgba(255, 193, 7, 0.95);
  color: #212529;
  border: none;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.toast-icon {
  font-size: 1.3rem;
  color: #856404;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
