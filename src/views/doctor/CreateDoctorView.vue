<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DoctorService from '@/services/doctorService.js'
import ClinicService from '@/services/clinicService.js'
import SpecialtyService from '@/services/specialityService.js'
import { useAuthStore } from '@/stores/auth'
import { useAppToast } from '@/composables/useAppToast'

const isLoading = ref(false)
const router = useRouter()
const clinics = ref([])
const specialties = ref([])

const auth = useAuthStore()
const isReceptionist = auth.loggedInUser?.role === 'RECEPTIONIST'
const { showSuccess, showError } = useAppToast()

const formData = reactive({
  fullName: '',
  email: '',
  password: '',
  phoneNumber: '',
  clinicId: '',
  specialtyId: ''
})

// Auto-select receptionist's clinic
if (isReceptionist) {
  formData.clinicId = auth.loggedInUser?.clinic?.id
}

const fetchData = async () => {
  try {
    const [clinicRes, specialtyRes] = await Promise.all([
      ClinicService.getAllClinics(),
      SpecialtyService.getAllSpecialties()
    ])
    clinics.value = clinicRes
    specialties.value = specialtyRes
    showSuccess('Clinics & specialties loaded ✅')
  } catch (err) {
    showError('Failed to load clinics or specialties ❌')
    console.error(err)
  }
}

onMounted(fetchData)

const handleSubmit = async () => {
  if (!formData.fullName || !formData.email || !formData.password || !formData.clinicId || !formData.specialtyId) {
    showError('Please fill out all required fields ❗')
    return
  }

  try {
    isLoading.value = true
    const doctorDto = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      password: formData.password,
      phoneNumber: formData.phoneNumber.trim() || null,
      clinicId: formData.clinicId,
      specialtyId: formData.specialtyId
    }

    const response = await DoctorService.createDoctor(doctorDto)
    if (response) {
      showSuccess('Doctor registered successfully 🩺✨')
      setTimeout(() => {
        const target = isReceptionist ? 'receptionist-dashboard' : 'admin-dashboard'
        router.push({ name: target })
      }, 1200)
    }
  } catch (error) {
    console.error(error)
    const msg = error.response?.data?.message || 'Something went wrong while registering the doctor ❌'
    showError(msg)
  } finally {
    isLoading.value = false
  }
}

const cancel = () => {
  const target = isReceptionist ? '/receptionist-dashboard' : '/admin'
  router.push(target)
}
</script>


<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 700px;">
    <h2 class="text-success mb-4 text-center">🩺 Add New Doctor</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4" novalidate>
      <div v-if="errorMessage" class="alert alert-danger" role="alert">{{ errorMessage }}</div>
      <div v-if="successMessage" class="alert alert-success" role="alert">{{ successMessage }}</div>

      <div class="mb-3">
        <label class="form-label">Full Name <span class="text-danger">*</span></label>
        <input type="text" class="form-control" v-model.trim="formData.fullName" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Email <span class="text-danger">*</span></label>
        <input type="email" class="form-control" v-model.trim="formData.email" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Password <span class="text-danger">*</span></label>
        <input type="password" class="form-control" v-model="formData.password" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Phone Number</label>
        <input type="tel" class="form-control" v-model.trim="formData.phoneNumber" placeholder="+383 44 123 456" />
      </div>

      <div class="mb-3">
        <label class="form-label" for="clinic">Clinic <span class="text-danger">*</span></label>
        <select id="clinic" class="form-select" v-model="formData.clinicId" required>
          <option disabled value="">Select a clinic</option>
          <option v-for="clinic in clinics" :key="clinic.id" :value="clinic.id">
            {{ clinic.name }}
          </option>
        </select>
      </div>

      <div class="mb-3">
        <label class="form-label">Specialty <span class="text-danger">*</span></label>
        <select class="form-select" v-model="formData.specialtyId" required>
          <option disabled value="">Select a specialty</option>
          <option v-for="spec in specialties" :key="spec.id" :value="spec.id">
            {{ spec.name }}
          </option>
        </select>
      </div>

      <div class="text-end mt-4">
        <button type="submit" class="btn btn-success" :disabled="isLoading">
          {{ isLoading ? 'Registering...' : 'Register Doctor' }}
        </button>
        <button type="button" class="btn btn-outline-secondary ms-2" @click="cancel">
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>


<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

input.form-control,
select.form-select {
  border-radius: 0.5rem;
}

button.btn {
  min-width: 150px;
}
</style>
