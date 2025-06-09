<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import SpecialtyService from '@/services/specialityService.js'
import { useAppToast } from '@/composables/useAppToast'
import AppButton from "@/components/ui/AppButton.vue";
import AppInput from "@/components/ui/AppInput.vue";

const isLoading = ref(false)
const router = useRouter()
const formData = reactive({
  name: ''
})

const { showSuccess, showError } = useAppToast()

const handleSubmit = async () => {
  if (!formData.name.trim()) {
    showError('Specialty name is required ❗')
    return
  }

  try {
    isLoading.value = true
    const response = await SpecialtyService.createSpecialty({ name: formData.name.trim() })
    if (response) {
      showSuccess('Specialty created successfully 🧠✨')
      setTimeout(() => {
        router.push({ name: 'admin' })
      }, 1200)
    }
  } catch (error) {
    console.error(error)
    showError('Something went wrong while creating the specialty ❌')
  } finally {
    isLoading.value = false
  }
}
</script>


<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 600px;">
    <h2 class="text-success mb-4 text-center">🧠 Add New Specialty</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4">
      <div class="mb-3">
        <AppInput
            id="specialtyName"
            label="Specialty Name"
            type="text"
            placeholder="Ex: Cardiology, Dermatology, Pediatrics"
            v-model.trim="formData.name"
        />
      </div>

      <div class="text-end mt-4">
        <AppButton type="submit" class="btn btn-success" :isLoading="isLoading">
          Create Specialty
        </AppButton>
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
