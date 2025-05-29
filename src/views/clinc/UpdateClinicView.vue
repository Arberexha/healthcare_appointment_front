<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ClinicService from '@/services/clinicService.js'

const route = useRoute()
const router = useRouter()
const id = route.params.id

const isLoading = ref(false)
const formData = reactive({
  name: '',
  address: '',
  phoneNumber: ''
})

onMounted(async () => {
  try {
    const clinic = await ClinicService.getClinicById(id)
    if (clinic) {
      formData.name = clinic.name
      formData.address = clinic.address
      formData.phoneNumber = clinic.phoneNumber
    }
  } catch (e) {
    console.error('Failed to load clinic', e)
  }
})

const handleSubmit = async () => {
  try {
    isLoading.value = true
    await ClinicService.updateClinic(id, formData)
    router.push({ name: 'clinic-list-admin' })
  } catch (e) {
    console.error('Failed to update clinic', e)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 600px;">
    <h2 class="text-success mb-4 text-center">✏️ Update Clinic</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4">
      <div class="mb-3">
        <label class="form-label">Clinic Name</label>
        <input class="form-control" v-model="formData.name" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Address</label>
        <input class="form-control" v-model="formData.address" />
      </div>
      <div class="mb-3">
        <label class="form-label">Phone Number</label>
        <input class="form-control" v-model="formData.phoneNumber" />
      </div>
      <div class="text-end mt-4">
        <button class="btn btn-success" :disabled="isLoading">
          {{ isLoading ? 'Saving...' : 'Save Changes' }}
        </button>
        <router-link to="/clinic/list" class="btn btn-outline-secondary ms-2">Cancel</router-link>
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
