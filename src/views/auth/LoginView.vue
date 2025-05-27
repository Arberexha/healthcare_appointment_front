<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const user = reactive({
  email: '',
  password: ''
})
const errorMessage = ref('')

const handleLogin = async () => {
  try {
    errorMessage.value = ''
    await auth.logIn(user)
    router.push('/')
  } catch (err) {
    errorMessage.value = err
  }
}
</script>

<template>
  <div class="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
    <div class="card shadow-lg p-4 w-100" style="max-width: 450px;">
      <h3 class="text-center text-success mb-4">Login to Your Account</h3>

      <div class="mb-3">
        <input v-model="user.email" class="form-control" type="email" placeholder="Email" />
      </div>

      <div class="mb-3">
        <input v-model="user.password" class="form-control" type="password" placeholder="Password" />
      </div>

      <button @click="handleLogin" class="btn btn-success w-100 fw-semibold mb-3">
        Login
      </button>

      <p class="text-center text-muted">or</p>

      <button @click="router.push('/auth/signup')" class="btn btn-outline-success w-100 fw-semibold">
        Create an Account
      </button>

      <p v-if="errorMessage" class="text-danger text-center mt-3">{{ errorMessage }}</p>
    </div>
  </div>
</template>
