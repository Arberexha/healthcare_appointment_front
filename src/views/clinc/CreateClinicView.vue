<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import ClinicService from '@/services/clinicService.js'

const isLoading = ref(false)
const router = useRouter()
const successMessage = ref('')
const errorMessage = ref('')

const formData = reactive({
  name: '',
  address: '',
  phoneNumber: '',
})

const handleSubmit = async () => {
  successMessage.value = ''
  errorMessage.value = ''

  if (!formData.name || !formData.address || !formData.phoneNumber) {
    errorMessage.value = 'Please fill out all fields!'
    return
  }

  try {
    isLoading.value = true
    const response = await ClinicService.createClinic(formData)
    if (response) {
      successMessage.value = 'Clinic created successfully 🏥✨'
      setTimeout(() => {
        router.push({ name: 'clinics' })
      }, 1200)
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Something went wrong while creating the clinic ❌'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 600px;">
    <h2 class="text-success mb-4 text-center">🏥 Add New Clinic</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4">
      <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
      <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>

      <div class="mb-3">
        <label class="form-label">Clinic Name</label>
        <input type="text" class="form-control" v-model.trim="formData.name" placeholder="Ex: GreenCare Clinic" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Address</label>
        <input type="text" class="form-control" v-model.trim="formData.address" placeholder="Ex: 123 Main St, Prishtina" />
      </div>

      <div class="mb-3">
        <label class="form-label">Phone</label>
        <input type="tel" class="form-control" v-model.trim="formData.phoneNumber" placeholder="Ex: +383 44 123 456" />
      </div>

      <div class="text-end mt-4">
        <button type="submit" class="btn btn-success" :disabled="isLoading">
          {{ isLoading ? 'Creating...' : 'Create Clinic' }}
        </button>
        <router-link to="/admin" class="btn btn-outline-secondary ms-2">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

input.form-control {
  border-radius: 0.5rem;
}

button.btn {
  min-width: 120px;
}
</style>
