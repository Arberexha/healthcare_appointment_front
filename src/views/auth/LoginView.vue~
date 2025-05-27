<template>
  <div class="login-container">
    <div class="form-box">
      <h2>Login</h2>
      <input v-model="user.email" placeholder="Email" />
      <input v-model="user.password" type="password" placeholder="Password" />
      <button class="login-btn" @click="handleLogin">Login</button>
      <p class="divider">or</p>
      <button class="signup-btn" @click="router.push('/auth/signup')">Create an Account</button>
      <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
    </div>
  </div>
</template>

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

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

.login-container {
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
  max-width: 400px;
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

.login-btn, .signup-btn {
  width: 100%;
  padding: 12px;
  margin-top: 12px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}

.login-btn {
  background-color: #4caf50;
  color: white;
}

.signup-btn {
  background-color: #a5d6a7;
  color: #1b5e20;
}

.signup-btn:hover {
  background-color: #81c784;
}

.login-btn:hover {
  background-color: #388e3c;
}

.error-msg {
  color: #d32f2f;
  margin-top: 12px;
  font-size: 0.9rem;
}

.divider {
  margin: 10px 0;
  color: #888;
  font-size: 0.9rem;
}
</style>
