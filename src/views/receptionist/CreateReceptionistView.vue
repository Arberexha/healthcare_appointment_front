<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ClinicService from '@/services/clinicService.js'
import UserService from '@/services/userService.js'
import AppButton from "@/components/ui/AppButton.vue";
import AppInput from "@/components/ui/AppInput.vue";
import AppSelect from "@/components/ui/AppSelect.vue";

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
        <AppInput
            id="firstName"
            label="First Name *"
            type="text"
            placeholder="Enter first name"
            v-model.trim="formData.firstName"
        />
      </div>

      <div class="mb-3">
        <AppInput
            id="lastName"
            label="Last Name *"
            type="text"
            placeholder="Enter last name"
            v-model.trim="formData.lastName"
        />
      </div>

      <div class="mb-3">
        <AppInput
            id="email"
            label="Email *"
            type="email"
            placeholder="Enter email"
            v-model.trim="formData.email"
        />
      </div>

      <div class="mb-3">
        <AppInput
            id="password"
            label="Password *"
            type="password"
            placeholder="Enter password"
            v-model="formData.password"
        />
      </div>

      <div class="mb-3">
        <AppInput
            id="phoneNumber"
            label="Phone Number"
            type="tel"
            placeholder="+383 44 123 456"
            v-model.trim="formData.phoneNumber"
        />
      </div>

      <div class="mb-3">
        <AppSelect
            id="clinic"
            label="Clinic *"
            v-model="formData.clinicId"
            :options="clinics.map(c => ({ value: c.id, label: c.name }))"
            :default-option="{ value: '', label: 'Select a clinic' }"
        />
      </div>

      <div class="text-end mt-4">
        <AppButton type="submit" class="btn btn-success" :isLoading="isLoading">
          Create Receptionist
        </AppButton>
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
