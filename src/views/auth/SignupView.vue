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
  <div class="signup-container">
    <div class="form-box">
      <h2>Create an Account</h2>

      <input v-model="user.name" placeholder="First Name" />
      <input v-model="user.surname" placeholder="Last Name" />
      <input v-model="user.username" placeholder="Username" />
      <input v-model="user.email" placeholder="Email" />
      <input v-model="user.password" type="password" placeholder="Password" />
      <input v-model="user.confirmPassword" type="password" placeholder="Confirm Password" />

      <button class="signup-btn" @click="handleSignup">Register</button>
      <p class="go-login">
        Already have an account?
        <span @click="router.push('/auth/login')">Login</span>
      </p>

      <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

.signup-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f1fdf3;
  font-family: 'Inter', sans-serif;
}

.form-box {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0, 128, 0, 0.1);
  max-width: 450px;
  width: 100%;
  text-align: center;
}

input {
  display: block;
  width: 100%;
  padding: 12px 15px;
  margin: 10px 0;
  border: 1px solid #c0eac3;
  border-radius: 8px;
  font-size: 1rem;
}

input:focus {
  outline: none;
  border-color: #66bb6a;
  box-shadow: 0 0 0 2px rgba(102, 187, 106, 0.2);
}

.signup-btn {
  width: 100%;
  padding: 12px;
  margin-top: 12px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  background-color: #4caf50;
  color: white;
  cursor: pointer;
}

.signup-btn:hover {
  background-color: #388e3c;
}

.error-msg {
  color: #d32f2f;
  margin-top: 12px;
  font-size: 0.9rem;
}

.go-login {
  margin-top: 16px;
  font-size: 0.9rem;
  color: #555;
}

.go-login span {
  color: #388e3c;
  font-weight: 600;
  cursor: pointer;
  margin-left: 5px;
}

.go-login span:hover {
  text-decoration: underline;
}
</style>
