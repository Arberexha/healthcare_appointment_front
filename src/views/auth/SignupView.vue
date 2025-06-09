<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppButton from '@/components/ui/AppButton.vue'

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
const fieldErrors = ref({})

const handleSignup = async () => {
  errorMessage.value = ''
  fieldErrors.value = {}

  // Client-side validation
  if (!user.password || user.password.length < 8 ) {
    fieldErrors.value.password = 'Password must be at least 6 characters'
  }

  if (user.password !== user.confirmPassword) {
    fieldErrors.value.confirmPassword = 'Passwords do not match'
  }

  if (!user.email || !user.email.includes('@')) {
    fieldErrors.value.email = 'A valid email is required'
  }

  if (!user.name) {
    fieldErrors.value.name = 'First name is required'
  }

  // Stop if any errors
  if (Object.keys(fieldErrors.value).length > 0) {
    return
  }

  try {
    await auth.signUp(user)
    router.push('/')
  } catch (err) {
    if (typeof err === 'object') fieldErrors.value = err
    else errorMessage.value = err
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
            <AppInput
                id="first-name"
                v-model="user.name"
                placeholder="First Name"
                :isValid="!fieldErrors.name"
                :invalidFeedback="fieldErrors.name"
                class="rounded-pill"
            />
          </div>
          <div class="col-md-6">
            <AppInput
                id="last-name"
                v-model="user.surname"
                placeholder="Last Name"
                class="rounded-pill"
            />
          </div>
        </div>

        <!-- Age & Gender -->
        <div class="row g-2 mb-3">
          <div class="col-md-6">
            <AppInput
                id="age"
                v-model="user.age"
                type="number"
                placeholder="Age"
                class="rounded-pill"
            />
          </div>
          <div class="col-md-6">
            <AppSelect
                id="gender"
                v-model="user.gender"
                :options="[
                { value: 'M', label: 'Male' },
                { value: 'F', label: 'Female' },
                { value: 'O', label: 'Other' }
              ]"
                :defaultOption="{ value: '', label: 'Select Gender' }"
                class="rounded-pill"
            />
          </div>
        </div>

        <!-- Phone Number -->
        <div class="mb-3">
          <AppInput
              id="phone"
              v-model="user.phoneNumber"
              type="text"
              placeholder="Phone Number"
              :isValid="!fieldErrors.phoneNumber"
              :invalidFeedback="fieldErrors.phoneNumber"
              class="rounded-pill"
          />
        </div>

        <!-- Email -->
        <div class="mb-3">
          <AppInput
              id="email"
              v-model="user.email"
              type="email"
              placeholder="Email"
              :isValid="!fieldErrors.email"
              :invalidFeedback="fieldErrors.email"
              class="rounded-pill"
          />
        </div>

        <!-- Passwords -->
        <div class="mb-3">
          <AppInput
              id="password"
              v-model="user.password"
              type="password"
              placeholder="Password"
              :isValid="!fieldErrors.password"
              :invalidFeedback="fieldErrors.password"
              class="rounded-pill"
          />
        </div>

        <div class="mb-3">
          <AppInput
              id="confirm-password"
              v-model="user.confirmPassword"
              type="password"
              placeholder="Confirm Password"
              :isValid="!fieldErrors.confirmPassword"
              :invalidFeedback="fieldErrors.confirmPassword"
              class="rounded-pill"
          />
        </div>

        <AppButton class="btn btn-success w-100 fw-semibold rounded-pill" @click="handleSignup">Register</AppButton>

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
        <p class="mb-0">Join the platform that helps you stay in control of your appointments and your health 🩺</p>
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
