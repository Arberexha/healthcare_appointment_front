<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'

const router = useRouter()
const auth = useAuthStore()

const user = reactive({
  email: '',
  password: ''
})

const errorMessage = ref('')
const fieldErrors = ref({})

const handleLogin = async () => {
  errorMessage.value = ''
  fieldErrors.value = {}

  try {
    await auth.logIn(user)
    const role = auth.loggedInUser?.role
    if (role === 'ADMIN') router.push({ name: 'admin' })
    else if (role === 'DOCTOR') router.push({ name: 'doctor-dashboard' })
    else if (role === 'RECEPTIONIST') router.push({ name: 'receptionist-dashboard' })
    else router.push({ name: 'home' })
  } catch (err) {
    if (typeof err === 'object') fieldErrors.value = err
    else errorMessage.value = err
  }
}
</script>

<template>
  <div class="container-fluid min-vh-100 d-flex p-0">
    <!-- Left: Login Form -->
    <div class="col-md-6 d-flex justify-content-center align-items-center bg-light animate__animated animate__fadeInUp">
      <div class="login-card shadow p-5 w-100 text-center" style="max-width: 550px;">
        <div class="mb-3">
          <img src="/src/assets/health-icon.svg" alt="Health Icon" style="width: 70px;" />
        </div>

        <h3 class="text-success fw-bold mb-4">Login to Your Account</h3>

        <AppInput
            id="email"
            v-model="user.email"
            type="email"
            placeholder="Email"
            :isValid="!fieldErrors.email"
            :invalidFeedback="fieldErrors.email"
            class="rounded-pill"
        />

        <AppInput
            id="password"
            v-model="user.password"
            type="password"
            placeholder="Password"
            :isValid="!fieldErrors.password"
            :invalidFeedback="fieldErrors.password"
            class="rounded-pill"
        />

        <AppButton @click="handleLogin" class="btn btn-success w-100 fw-semibold rounded-pill mb-3">
          Login
        </AppButton>

        <p class="text-center text-muted">or</p>

        <AppButton @click="router.push('/auth/signup')" class="btn btn-outline-success w-100 fw-semibold rounded-pill">
          Create an Account
        </AppButton>

        <p class="text-center mt-3">
          <a href="#" class="text-success text-decoration-none fw-semibold" @click.prevent="router.push('/auth/forgot-password')">
            Forgot Password?
          </a>
        </p>

        <p v-if="errorMessage" class="text-danger text-center mt-3">{{ errorMessage }}</p>
      </div>
    </div>

    <!-- Right: Visual Side -->
    <div class="col-md-6 d-flex justify-content-center align-items-center gradient-bg position-relative overflow-hidden animate__animated animate__fadeInRight">
      <div class="bubble bubble1"></div>
      <div class="bubble bubble2"></div>
      <div class="bubble bubble3"></div>

      <div class="glass-box text-white p-4 rounded text-center z-2" style="max-width: 400px;">
        <h2 class="fw-bold mb-2">Your Health Is Your Wealth 🩺</h2>
        <p class="mb-0">Book, manage, and track your appointments with ease.<br />Stay healthy, stay in control 💚</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.login-card {
  background: white;
  border-radius: 24px;
  transition: box-shadow 0.3s ease;
}

.login-card:hover {
  box-shadow: 0 10px 20px rgba(0, 128, 0, 0.1);
}

input:focus {
  box-shadow: 0 0 8px rgba(76, 175, 80, 0.5);
  border-color: #4caf50;
  transition: 0.3s ease;
}

.gradient-bg {
  background: linear-gradient(135deg, #4caf50, #66bb6a, #a5d6a7);
  position: relative;
}

.glass-box {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  z-index: 2;
  position: relative;
}

.bubble {
  position: absolute;
  border-radius: 50%;
  opacity: 0.2;
  background: rgba(255, 255, 255, 0.3);
  animation: floatBubble 12s infinite ease-in-out alternate, rotateBubble 20s infinite linear;
}

.bubble1 {
  width: 80px;
  height: 80px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.bubble2 {
  width: 100px;
  height: 100px;
  bottom: 15%;
  right: 10%;
  animation-delay: 1s;
}

.bubble3 {
  width: 60px;
  height: 60px;
  top: 60%;
  left: 50%;
  animation-delay: 2s;
}

@keyframes floatBubble {
  0%, 100% {
    transform: translateY(0px) scale(1);
  }
  50% {
    transform: translateY(-20px) scale(1.05);
  }
}

@keyframes rotateBubble {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
