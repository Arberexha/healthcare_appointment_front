<script setup>
import Navbar from '@/components/ui/Navbar.vue'
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />

    <main class="flex-grow-1 d-flex justify-content-center align-items-center">
      <div class="card shadow-lg p-4 border-0" style="max-width: 600px; width: 100%;">
        <div class="card-body text-center">
          <h1 class="card-title text-success mb-3">
            Welcome to the Healthcare Appointment System 🩺
          </h1>
          <p class="card-text text-muted">
            Manage your appointments, view schedules, and take charge of your health 💚
          </p>
        </div>
      </div>
    </main>
  </div>
</template>
