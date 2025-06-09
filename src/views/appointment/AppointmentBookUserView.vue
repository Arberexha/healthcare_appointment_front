<script setup>
import { ref, watch, onMounted } from 'vue'
import ClinicService from '@/services/clinicService'
import DoctorService from '@/services/doctorService'
import AppointmentService from '@/services/appointmentService'
import { useAppToast } from '@/composables/useAppToast'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import AppButton from "@/components/ui/AppButton.vue";
import AppSelect from "@/components/ui/AppSelect.vue";
import AppInput from "@/components/ui/AppInput.vue";

const clinics = ref([])
const selectedClinicId = ref('')
const doctors = ref([])
const selectedDoctorId = ref('')
const appointmentDate = ref('')
const appointmentTime = ref('')
const isLoading = ref(false)

const { showSuccess, showError } = useAppToast()
const authStore = useAuthStore()
const router = useRouter()

// Fetch clinics on mount
onMounted(async () => {
  try {
    clinics.value = await ClinicService.getAllClinics()
  } catch (err) {
    showError('Failed to load clinics')
  }
})

// Watch for clinic selection to load doctors
watch(selectedClinicId, async (newClinicId) => {
  if (!newClinicId) return
  try {
    doctors.value = await DoctorService.getDoctorsByClinicId(newClinicId)
  } catch (err) {
    showError('Failed to load doctors')
  }
})

// Submit appointment
const bookAppointment = async () => {
  const patientId = authStore.loggedInUser?.id
  if (!patientId) {
    showError('You must be logged in to book an appointment.')
    return
  }

  if (!selectedClinicId.value || !selectedDoctorId.value || !appointmentDate.value || !appointmentTime.value) {
    showError('Please fill out all fields')
    return
  }

  const dateTimeString = `${appointmentDate.value}T${appointmentTime.value}:00Z`
  const appointmentDateTime = new Date(dateTimeString).toISOString()

  const payload = {
    patientId,
    doctorId: selectedDoctorId.value,
    clinicId: selectedClinicId.value,
    appointmentDate: appointmentDateTime,
    status: 'pending',
  }

  isLoading.value = true
  try {
    await AppointmentService.createAppointment(payload)
    showSuccess('Appointment booked successfully!')
    router.push('/appointment')
  } catch (err) {
    if (err.response && err.response.data?.message?.includes('already have an appointment')) {
      showError('You already have an appointment at this clinic at that time.')
    } else {
      showError('Failed to book appointment.')
    }
  } finally {
    isLoading.value = false
  }
}

</script>

<template>
  <div class="container py-5" style="max-width: 600px;">
    <AppButton class="btn btn-outline-success mb-4" @click="$router.back()">
      ← Back
    </AppButton>

    <div class="card p-4 shadow border-0 rounded-4 animate__animated animate__fadeInUp">
      <h4 class="mb-4 text-success text-center">Book an Appointment</h4>

      <form @submit.prevent="bookAppointment">
        <div class="mb-3">
          <AppSelect
              id="clinic"
              label="Clinic"
              v-model="selectedClinicId"
              :options="clinics.map(c => ({ value: c.id, label: c.name }))"
              :default-option="{ value: '', label: '-- Select Clinic --' }"
              class="form-select"
          />
        </div>

        <div class="mb-3">
          <AppSelect
              id="doctor"
              label="Doctor"
              v-model="selectedDoctorId"
              :options="doctors.map(d => ({ value: d.id, label: 'Dr. ' + (d.fullName || d.user?.fullName) }))"
              :default-option="{ value: '', label: '-- Select Doctor --' }"
              :disabled="doctors.length === 0"
              class="form-select"
          />
        </div>

        <div class="mb-3">
          <AppInput
              id="appointmentDate"
              type="date"
              label="Date"
              v-model="appointmentDate"
              :min="new Date().toISOString().split('T')[0]"
              class="form-control"
          />
        </div>

        <div class="mb-3">
          <AppInput
              id="appointmentTime"
              type="time"
              label="Time"
              v-model="appointmentTime"
              class="form-control"
          />
        </div>

        <AppButton
            type="submit"
            class="btn btn-success w-100"
            :isLoading="isLoading"
        >
          Book Appointment
        </AppButton>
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
