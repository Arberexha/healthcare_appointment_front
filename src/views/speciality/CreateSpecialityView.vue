<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import SpecialtyService from '@/services/specialityService.js'

const isLoading = ref(false)
const router = useRouter()
const successMessage = ref('')
const errorMessage = ref('')

const formData = reactive({
  name: ''
})

const handleSubmit = async () => {
  successMessage.value = ''
  errorMessage.value = ''

  if (!formData.name.trim()) {
    errorMessage.value = 'Specialty name is required!'
    return
  }

  try {
    isLoading.value = true
    const response = await SpecialtyService.createSpecialty({ name: formData.name.trim() })
    if (response) {
      successMessage.value = 'Specialty created successfully 🧠✨'
      setTimeout(() => {
        router.push({ name: 'admin-dashboard' })
      }, 1200)
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Something went wrong while creating the specialty ❌'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 600px;">
    <h2 class="text-success mb-4 text-center">🧠 Add New Specialty</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4">
      <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
      <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>

      <div class="mb-3">
        <label class="form-label">Specialty Name</label>
        <input
            type="text"
            class="form-control"
            v-model.trim="formData.name"
            placeholder="Ex: Cardiology, Dermatology, Pediatrics"
            required
        />
      </div>

      <div class="text-end mt-4">
        <button type="submit" class="btn btn-success" :disabled="isLoading">
          {{ isLoading ? 'Creating...' : 'Create Specialty' }}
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
