<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from '@/helpers/client'

const router = useRouter()

const form = reactive({
  email: '',
  newPassword: '',
  confirmPassword: ''
})

const errorMessage = ref('')
const successMessage = ref('')
const animatedClass = ref('opacity-0')

onMounted(() => {
  setTimeout(() => {
    animatedClass.value = 'animate__animated animate__fadeInUp'
  }, 100)
})

const handleReset = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!form.email || !form.newPassword || !form.confirmPassword) {
    errorMessage.value = 'All fields are required.'
    return
  }

  if (form.newPassword !== form.confirmPassword) {
    errorMessage.value = 'Passwords do not match.'
    return
  }

  try {
    const response = await axios.post('/auth/reset-password', {
      email: form.email,
      newPassword: form.newPassword
    })

    successMessage.value = response.data.message || 'Password successfully changed.'
    setTimeout(() => router.push('/auth/login'), 1500)
  } catch (error) {
    errorMessage.value =
        error.response?.data?.message || 'An error occurred while resetting the password.'
  }
}
</script>

<template>
  <div class="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
    <div :class="`card shadow-lg p-5 w-100 ${animatedClass}`" style="max-width: 500px; border-radius: 24px;">
      <!-- Icon -->
      <div class="text-center mb-3">
        <img src="/src/assets/health-icon.svg" alt="Health Icon" style="width: 60px;" />
      </div>

      <!-- Title -->
      <h3 class="text-center text-success mb-4">Reset Your Password</h3>

      <!-- Form Fields -->
      <div class="mb-3">
        <input
            v-model="form.email"
            class="form-control rounded-pill"
            type="email"
            placeholder="Email"
        />
      </div>

      <div class="mb-3">
        <input
            v-model="form.newPassword"
            class="form-control rounded-pill"
            type="password"
            placeholder="New Password"
        />
      </div>

      <div class="mb-3">
        <input
            v-model="form.confirmPassword"
            class="form-control rounded-pill"
            type="password"
            placeholder="Confirm Password"
        />
      </div>

      <!-- Button -->
      <button @click="handleReset" class="btn btn-success w-100 fw-semibold rounded-pill mb-2">
        Change Password
      </button>

      <!-- Messages -->
      <p v-if="errorMessage" class="text-danger text-center mt-2">{{ errorMessage }}</p>
      <p v-if="successMessage" class="text-success text-center mt-2">{{ successMessage }}</p>

      <!-- Back Link -->
      <p class="text-center mt-4 text-muted">
        Remembered your password?
        <span @click="router.push('/auth/login')" class="text-success fw-semibold" style="cursor: pointer;">
          Go to Login
        </span>
      </p>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.opacity-0 {
  opacity: 0;
}

input:focus {
  box-shadow: 0 0 8px rgba(76, 175, 80, 0.5);
  border-color: #4caf50;
  transition: 0.3s ease;
}
</style>
