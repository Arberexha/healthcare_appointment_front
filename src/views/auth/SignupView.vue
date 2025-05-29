<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const user = reactive({
  name: '',
  surname: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: null,
  gender: '',
  phoneNumber: ''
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
    router.push('/')
  } catch (err) {
    errorMessage.value = err
  }
}
</script>



<template>
  <div class="container-fluid min-vh-100 d-flex p-0">
    <!-- Left: Signup Form -->
    <div class="col-md-6 d-flex justify-content-center align-items-center bg-light animate__animated animate__fadeInLeft">
      <div class="signup-card shadow p-5 w-100 text-center" style="max-width: 550px;">
        <div class="mb-3">
          <img src="/src/assets/health-icon.svg" alt="Health Icon" style="width: 70px;" />
        </div>

        <h3 class="text-success fw-bold mb-4">Create an Account</h3>

        <!-- Form Inputs -->
        <div class="row g-2 mb-3">
          <div class="col-md-6">
            <input v-model="user.name" class="form-control rounded-pill" placeholder="First Name" />
          </div>
          <div class="col-md-6">
            <input v-model="user.surname" class="form-control rounded-pill" placeholder="Last Name" />
          </div>
        </div>

        <!-- Age & Gender -->
        <div class="row g-2 mb-3">
          <div class="col-md-6">
            <input v-model="user.age" class="form-control rounded-pill" type="number" placeholder="Age" />
          </div>
          <div class="col-md-6">
            <select v-model="user.gender" class="form-control rounded-pill">
              <option disabled value="">Select Gender</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Other</option>
            </select>
          </div>
        </div>

        <!-- Phone Number -->
        <div class="mb-3">
          <input v-model="user.phoneNumber" class="form-control rounded-pill" type="text" placeholder="Phone Number" />
        </div>

        <!-- Email -->
        <div class="mb-3">
          <input v-model="user.email" class="form-control rounded-pill" type="email" placeholder="Email" />
        </div>

        <!-- Passwords -->
        <div class="mb-3">
          <input v-model="user.password" class="form-control rounded-pill" type="password" placeholder="Password" />
        </div>

        <div class="mb-3">
          <input v-model="user.confirmPassword" class="form-control rounded-pill" type="password" placeholder="Confirm Password" />
        </div>


        <button class="btn btn-success w-100 fw-semibold rounded-pill" @click="handleSignup">Register</button>

        <p v-if="errorMessage" class="text-danger text-center mt-3">{{ errorMessage }}</p>

        <p class="text-center mt-4 text-muted">
          Already have an account?
          <span @click="router.push('/auth/login')" class="text-success fw-semibold" style="cursor: pointer;">
            Login
          </span>
        </p>
      </div>
    </div>

    <!-- Right: Visual Side -->
    <div class="col-md-6 d-flex justify-content-center align-items-center gradient-bg position-relative overflow-hidden animate__animated animate__fadeInRight">
      <div class="bubble bubble1"></div>
      <div class="bubble bubble2"></div>
      <div class="bubble bubble3"></div>

      <div class="glass-box text-white p-4 rounded text-center z-2" style="max-width: 400px;">
        <h2 class="fw-bold mb-2">We Care About You 💚</h2>
        <p class="mb-0">
          Join the platform that helps you stay in control of your appointments and your health 🩺
        </p>
      </div>
    </div>
  </div>
</template>


<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.signup-card {
  background: white;
  border-radius: 24px;
  transition: box-shadow 0.3s ease;
}

.signup-card:hover {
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
  animation: floatBubble 12s infinite ease-in-out alternate,
  rotateBubble 20s infinite linear;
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
