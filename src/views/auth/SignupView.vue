<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const user = reactive({
  name: '',
  surname: '',
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const errorMessage = ref('')

const handleSignup = async () => {
  if (user.password !== user.confirmPassword) {
    errorMessage.value = 'Passwords do not match.'
    return
  }

  try {
    errorMessage.value = ''
    await auth.signUp(user)
    router.push('/auth/login')
  } catch (err) {
    errorMessage.value = err
  }
}
</script>

<template>
  <div class="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
    <div class="card shadow-lg p-4 w-100" style="max-width: 500px;">
      <h3 class="text-center mb-4 text-success">Create an Account</h3>

      <div class="mb-3">
        <input v-model="user.name" class="form-control" placeholder="First Name" />
      </div>
      <div class="mb-3">
        <input v-model="user.surname" class="form-control" placeholder="Last Name" />
      </div>
      <div class="mb-3">
        <input v-model="user.username" class="form-control" placeholder="Username" />
      </div>
      <div class="mb-3">
        <input v-model="user.email" class="form-control" type="email" placeholder="Email" />
      </div>
      <div class="mb-3">
        <input v-model="user.password" class="form-control" type="password" placeholder="Password" />
      </div>
      <div class="mb-3">
        <input v-model="user.confirmPassword" class="form-control" type="password" placeholder="Confirm Password" />
      </div>

      <button class="btn btn-success w-100 fw-semibold" @click="handleSignup">Register</button>

      <p v-if="errorMessage" class="text-danger text-center mt-3">{{ errorMessage }}</p>

      <p class="text-center mt-4 text-muted">
        Already have an account?
        <span @click="router.push('/auth/login')" class="text-success fw-semibold" style="cursor: pointer;">
          Login
        </span>
      </p>
    </div>
  </div>
</template>
