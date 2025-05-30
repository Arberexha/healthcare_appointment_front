<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import DoctorService from '@/services/doctorService.js'
import ClinicService from '@/services/clinicService.js'
import SpecialtyService from '@/services/specialityService.js'

const router = useRouter()
const route = useRoute()

const isLoading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const clinics = ref([])
const specialties = ref([])

const formData = reactive({
  fullName: '',
  email: '',
  phoneNumber: '',
  clinicId: '',
  specialtyId: '',
  // password is usually omitted on update, but add if needed
})

const fetchData = async () => {
  try {
    const [clinicRes, specialtyRes] = await Promise.all([
      ClinicService.getAllClinics(),
      SpecialtyService.getAllSpecialties()
    ])
    clinics.value = clinicRes
    specialties.value = specialtyRes
  } catch (err) {
    errorMessage.value = 'Failed to load clinics or specialties ❌'
    console.error(err)
  }
}

const fetchDoctor = async (id) => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const doctor = await DoctorService.getDoctorById(id)
    formData.fullName = doctor.fullName || ''
    formData.email = doctor.email || ''
    formData.phoneNumber = doctor.phoneNumber || ''
    formData.clinicId = doctor.clinic?.id || ''
    formData.specialtyId = doctor.specialty?.id || ''
  } catch (err) {
    errorMessage.value = 'Failed to load doctor data ❌'
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchData()
  const id = route.params.id
  if (id) {
    fetchDoctor(id)
  }
})

const handleSubmit = async () => {
  successMessage.value = ''
  errorMessage.value = ''

  if (!formData.fullName || !formData.email || !formData.clinicId || !formData.specialtyId) {
    errorMessage.value = 'Please fill out all required fields!'
    return
  }

  try {
    isLoading.value = true
    const doctorDto = {
      fullName: formData.fullName.trim(),
      phoneNumber: formData.phoneNumber.trim() || null,
      clinicId: formData.clinicId,
      specialtyId: formData.specialtyId
      // exclude email/password or include if your backend supports updating them
    }
    await DoctorService.updateDoctor(route.params.id, doctorDto)
    successMessage.value = 'Doctor updated successfully 🩺✨'
    setTimeout(() => {
      router.push({ name: 'admin-dashboard' })
    }, 1200)
  } catch (error) {
    console.error(error)
    errorMessage.value = error.response?.data?.message || 'Something went wrong while updating the doctor ❌'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 700px;">
    <h2 class="text-success mb-4 text-center">🩺 Update Doctor</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4" novalidate>
      <div v-if="errorMessage" class="alert alert-danger" role="alert">{{ errorMessage }}</div>
      <div v-if="successMessage" class="alert alert-success" role="alert">{{ successMessage }}</div>

      <div class="mb-3">
        <label class="form-label" for="fullName">Full Name <span class="text-danger">*</span></label>
        <input id="fullName" type="text" class="form-control" v-model.trim="formData.fullName" required autocomplete="name" />
      </div>

      <div class="mb-3">
        <label class="form-label" for="email">Email (readonly)</label>
        <input id="email" type="email" class="form-control" v-model.trim="formData.email" readonly />
      </div>

      <div class="mb-3">
        <label class="form-label" for="phoneNumber">Phone Number</label>
        <input id="phoneNumber" type="tel" class="form-control" v-model.trim="formData.phoneNumber" placeholder="+383 44 123 456" autocomplete="tel" />
      </div>

      <div class="mb-3">
        <label class="form-label" for="clinic">Clinic <span class="text-danger">*</span></label>
        <select id="clinic" class="form-select" v-model="formData.clinicId" required>
          <option disabled value="">Select a clinic</option>
          <option v-for="clinic in clinics" :key="clinic.id" :value="clinic.id">{{ clinic.name }}</option>
        </select>
      </div>

      <div class="mb-3">
        <label class="form-label" for="specialty">Specialty <span class="text-danger">*</span></label>
        <select id="specialty" class="form-select" v-model="formData.specialtyId" required>
          <option disabled value="">Select a specialty</option>
          <option v-for="spec in specialties" :key="spec.id" :value="spec.id">{{ spec.name }}</option>
        </select>
      </div>

      <div class="text-end mt-4">
        <button type="submit" class="btn btn-success" :disabled="isLoading">
          {{ isLoading ? 'Updating...' : 'Update Doctor' }}
        </button>
        <router-link to="/doctor/list" class="btn btn-outline-secondary ms-2">Cancel</router-link>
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
