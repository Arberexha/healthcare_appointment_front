<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SpecialtyService from '@/services/specialityService.js'
import { useAppToast } from '@/composables/useAppToast'

const router = useRouter()
const route = useRoute()
const isLoading = ref(false)
const { showSuccess, showError } = useAppToast()

const id = route.params.id
const formData = reactive({
  name: ''
})

onMounted(async () => {
  try {
    const specialty = await SpecialtyService.getSpecialtyById(id)
    console.log('Fetched specialty:', specialty)

    // ✅ Nëse API kthen { data: { id, name } }
    // atëherë duhet specialty.data.name
    formData.name = specialty.data.name // ose specialty.data.name nëse nuk e ke .then(res => res.data)

  } catch (error) {
    console.error('Error loading specialty:', error)
    showError('Failed to load specialty ❌')
  }
})

const handleSubmit = async () => {
  if (!formData.name.trim()) {
    showError('Specialty name is required ❗')
    return
  }

  try {
    isLoading.value = true
    const response = await SpecialtyService.updateSpecialty(id, { name: formData.name.trim() })
    if (response) {
      showSuccess('Specialty updated successfully 🧠✨')
      setTimeout(() => {
        router.push({ name: 'specialty-list-admin' })
      }, 1200)
    }
  } catch (error) {
    console.error('Error updating specialty:', error)
    showError('Something went wrong while updating the specialty ❌')
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 700px;">
    <h2 class="text-success mb-4 text-center">🧠 Update Specialty</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4" novalidate>
      <div class="mb-3">
        <label class="form-label" for="name">Specialty Name <span class="text-danger">*</span></label>
        <input
            id="name"
            type="text"
            class="form-control"
            v-model.trim="formData.name"
            placeholder="Ex: Cardiology, Neurology, Pediatrics"
            required
        />
      </div>

      <div class="text-end mt-4">
        <button type="submit" class="btn btn-success" :disabled="isLoading">
          {{ isLoading ? 'Updating...' : 'Update Specialty' }}
        </button>
        <router-link to="/specialty/list" class="btn btn-outline-secondary ms-2">Cancel</router-link>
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
  min-width: 150px;
}
</style>
