<script setup>
import {useRouter} from 'vue-router'
import {useAuthStore} from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const handleLogout = () => {
  auth.logOut()
  router.push('/auth/login')
}
</script>

<template>
  <div class="home-container">
    <div class="content-box">
      <h1>Welcome to the Healthcare Appointment System 🩺</h1>
      <p class="description">Manage your appointments, check schedules, and stay healthy 💚</p>
      <button @click="handleLogout">Log Out</button>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

.home-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f1fdf3;
  font-family: 'Inter', sans-serif;
}

.content-box {
  text-align: center;
  background: white;
  padding: 50px;
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0, 128, 0, 0.1);
  max-width: 600px;
  width: 100%;
}

h1 {
  font-size: 2rem;
  color: #2e7d32;
  margin-bottom: 20px;
}

.description {
  color: #555;
  margin-bottom: 30px;
  font-size: 1rem;
}

button {
  padding: 12px 24px;
  font-size: 1rem;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

button:hover {
  background-color: #2e7d32;
}
</style>
