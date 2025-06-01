<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DoctorService from '@/services/doctorService.js'
import ClinicService from '@/services/clinicService.js'
import AppointmentService from '@/services/appointmentService.js'
import { useAppToast } from '@/composables/useAppToast.js'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const { showSuccess, showError } = useAppToast()
const authStore = useAuthStore()

const doctorId = route.params.doctorId
const clinicId = route.params.clinicId

const doctor = ref(null)
const clinic = ref(null)

const appointmentDate = ref('')
const appointmentTime = ref('')

const isLoading = ref(false)
const error = ref('')

// Fetch doctor and clinic info on mount
onMounted(async () => {
  try {
    doctor.value = await DoctorService.getDoctorById(doctorId)
    clinic.value = await ClinicService.getClinicById(clinicId)
  } catch (err) {
    error.value = 'Failed to load doctor or clinic info.'
    console.error(err)
  }
})

const handleSubmit = async () => {
  if (!appointmentDate.value || !appointmentTime.value) {
    showError('Please select both date and time.')
    return
  }

  // Combine date and time into ISO string for backend
  const dateTimeString = `${appointmentDate.value}T${appointmentTime.value}:00Z`
  const appointmentDateTime = new Date(dateTimeString).toISOString()

  // Get patientId from logged in user
  const patientId = authStore.loggedInUser?.id
  if (!patientId) {
    showError('You must be logged in to book an appointment.')
    return
  }

  const payload = {
    patientId,
    doctorId,
    clinicId,
    appointmentDate: appointmentDateTime,
    status: 'pending',
  }

  isLoading.value = true
  try {
    await AppointmentService.createAppointment(payload)
    showSuccess('Appointment booked successfully!')
    router.push('/appointment')
  } catch (err) {
    showError('Failed to book appointment. Please try again.')
    console.error(err)
  } finally {
    isLoading.value = false
  }
}
</script>


<template>
  <div class="container py-5" style="max-width: 600px;">
    <button class="btn btn-outline-success mb-4" @click="$router.back()">← Back</button>

    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-if="!doctor || !clinic" class="text-center my-5">
      <div class="spinner-border text-success" role="status"></div>
      <p>Loading...</p>
    </div>

    <div v-else class="card p-4 shadow border-0 rounded-4 animate__animated animate__fadeInUp">
      <h4 class="mb-4 text-success text-center">
        Book Appointment with Dr. {{ doctor.fullName || doctor.user?.fullName }}
      </h4>
      <p class="text-center mb-4">
        Clinic: <strong>{{ clinic.name }}</strong><br />
        Address: {{ clinic.address || 'N/A' }}
      </p>

      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label for="appointmentDate" class="form-label">Select Date</label>
          <input
              type="date"
              id="appointmentDate"
              class="form-control"
              v-model="appointmentDate"
              :min="new Date().toISOString().split('T')[0]"
              required
          />
        </div>

        <div class="mb-3">
          <label for="appointmentTime" class="form-label">Select Time</label>
          <input
              type="time"
              id="appointmentTime"
              class="form-control"
              v-model="appointmentTime"
              required
          />
        </div>

        <button
            type="submit"
            class="btn btn-success w-100"
            :disabled="isLoading"
        >
          {{ isLoading ? 'Booking...' : 'Book Appointment' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
