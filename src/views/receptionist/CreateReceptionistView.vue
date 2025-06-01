<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ClinicService from '@/services/clinicService.js'
import UserService from '@/services/userService.js'

const isLoading = ref(false)
const router = useRouter()
const successMessage = ref('')
const errorMessage = ref('')
const clinics = ref([])

const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  phoneNumber: '',
  clinicId: ''
})

const fetchClinics = async () => {
  try {
    clinics.value = await ClinicService.getAllClinics()
  } catch (err) {
    errorMessage.value = 'Failed to load clinics ❌'
    console.error(err)
  }
}

onMounted(() => {
  fetchClinics()
})

const handleSubmit = async () => {
  successMessage.value = ''
  errorMessage.value = ''

  if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.clinicId) {
    errorMessage.value = 'Please fill out all required fields!'
    return
  }

  try {
    isLoading.value = true

    const receptionistDto = {
      fullName: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
      email: formData.email.trim(),
      password: formData.password,
      phoneNumber: formData.phoneNumber.trim() || null,
      clinicId: formData.clinicId,
      role: 'RECEPTIONIST'
    }

    const response = await UserService.createReceptionist(receptionistDto)
    if (response) {
      successMessage.value = 'Receptionist created successfully 👩‍💼✨'
      setTimeout(() => {
        router.push({ name: 'admin-dashboard' })
      }, 1200)
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = error.response?.data?.message || 'Something went wrong while creating the receptionist ❌'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 700px;">
    <h2 class="text-success mb-4 text-center">👩‍💼 Add New Receptionist</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4" novalidate>
      <div v-if="errorMessage" class="alert alert-danger" role="alert">{{ errorMessage }}</div>
      <div v-if="successMessage" class="alert alert-success" role="alert">{{ successMessage }}</div>

      <div class="mb-3">
        <label class="form-label">First Name <span class="text-danger">*</span></label>
        <input type="text" class="form-control" v-model.trim="formData.firstName" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Last Name <span class="text-danger">*</span></label>
        <input type="text" class="form-control" v-model.trim="formData.lastName" required />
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
        <label class="form-label">Clinic <span class="text-danger">*</span></label>
        <select class="form-select" v-model="formData.clinicId" required>
          <option disabled value="">Select a clinic</option>
          <option v-for="clinic in clinics" :key="clinic.id" :value="clinic.id">
            {{ clinic.name }}
          </option>
        </select>
      </div>

      <div class="text-end mt-4">
        <button type="submit" class="btn btn-success" :disabled="isLoading">
          {{ isLoading ? 'Registering...' : 'Create Receptionist' }}
        </button>
        <router-link to="/admin" class="btn btn-outline-secondary ms-2">Cancel</router-link>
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
