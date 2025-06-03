<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const auth = useAuthStore()

const isAdmin = auth.loggedInUser?.role === 'ADMIN'
const isDoctor = auth.loggedInUser?.role === 'DOCTOR'
</script>

<template>
  <div class="bg-white border-end shadow-sm vh-100 p-3" style="width: 280px;">
    <ul class="nav flex-column mt-2">

      <!-- Admin dashboard -->
      <li class="nav-item mb-2" v-if="isAdmin">
        <RouterLink to="/admin" class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
                    :class="{ 'active-link': route.path === '/admin' }">
          <i class="bi bi-shield-lock-fill text-success me-2"></i> Admin Dashboard
        </RouterLink>
      </li>

      <!-- Doctor dashboard -->
      <li class="nav-item mb-2" v-if="isDoctor || isAdmin">
        <RouterLink to="/doctor-dashboard" class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
                    :class="{ 'active-link': route.path === '/doctor-dashboard' }">
          <i class="bi bi-heart-pulse-fill text-success me-2"></i> Doctor Dashboard
        </RouterLink>
      </li>

      <li class="nav-item mb-2" v-if="auth.loggedInUser?.role === 'RECEPTIONIST'">
        <RouterLink to="/receptionist-dashboard" class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
                    :class="{ 'active-link': route.path === '/receptionist-dashboard' }">
          <i class="bi bi-person-badge-fill text-success me-2"></i> Receptionist Dashboard
        </RouterLink>
      </li>

      <!-- Home -->
      <li class="nav-item mb-2">
        <RouterLink to="/" class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
                    :class="{ 'active-link': route.path === '/' }">
          <i class="bi bi-house-door-fill text-success me-2"></i> Home
        </RouterLink>
      </li>

      <!-- Appointments -->
      <li class="nav-item mb-2">
        <RouterLink to="/appointment" class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
                    :class="{ 'active-link': route.path === '/appointment' }">
          <i class="bi bi-calendar-check-fill text-success me-2"></i> Appointments
        </RouterLink>
      </li>

      <!-- Clinics -->
      <li class="nav-item mb-2">
        <RouterLink to="/clinic" class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
                    :class="{ 'active-link': route.path === '/clinic' }">
          <i class="bi bi-building text-success me-2"></i> Clinics
        </RouterLink>
      </li>
      <li class="nav-item mb-2" v-if="isAdmin">
        <RouterLink to="/specialty/list" class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
                    :class="{ 'active-link': route.path === '/specialty/list' }">
          <i class="bi bi-list-check text-success me-2"></i> Speciality
        </RouterLink>
      </li>

      <!-- Profile -->
      <li class="nav-item mb-2">
        <RouterLink to="/profile" class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
                    :class="{ 'active-link': route.path === '/profile' }">
          <i class="bi bi-person-circle text-success me-2"></i> Profile
        </RouterLink>
      </li>

      <li class="nav-item mb-2">
        <RouterLink
            to="/activity"
            class="nav-link d-flex align-items-center text-dark px-3 py-2 rounded"
            :class="{ 'active-link': route.path === '/activity' }"
        >
          <i class="bi bi-bell-fill text-success me-2"></i> Activity Log
        </RouterLink>
      </li>
      <!-- Speciality -->

    </ul>
  </div>
</template>

<style scoped>
.active-link {
  background-color: #f0fff0;
  box-shadow: 0 0 10px rgba(0, 128, 0, 0.3);
  font-weight: 600;
}
</style>
