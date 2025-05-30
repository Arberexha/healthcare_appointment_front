<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, onMounted, provide } from 'vue'
import DoctorService from '@/services/doctorService'
import ClinicService from "@/services/clinicService.js"
import { useRouter } from "vue-router"

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)

const router = useRouter()

const doctorCount = ref(0)
const clinicCount = ref(0)

const fetchDoctorCount = async () => {
  try {
    const doctors = await DoctorService.getAllDoctors()
    doctorCount.value = doctors.length
  } catch (err) {
    console.error('Error loading doctors:', err)
  }
}

const fetchClinicCount = async () => {
  try {
    const clinics = await ClinicService.getAllClinics()
    clinicCount.value = clinics.length
  } catch (err) {
    console.error('Error loading clinics:', err)
  }
}

onMounted(() => {
  fetchDoctorCount()
  fetchClinicCount()
})
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />

      <main class="flex-grow-1 p-4">
        <div class="container">
          <!-- Hero Section -->
          <div class="text-center mb-5">
            <h1 class="text-success fw-bold display-5">Welcome to CareConnect 🩺</h1>
            <p class="text-muted fs-5">
              Manage appointments, monitor your health, and stay connected with your care team.
            </p>

          </div>

          <!-- Functional Cards -->
          <div class="row text-center mb-5">
            <div class="col-md-4 mb-4">
              <div class="card shadow-sm border-0 p-4 h-100">
                <i class="bi bi-calendar2-check-fill fs-1 text-success mb-3"></i>
                <h5 class="fw-bold">Book Appointment</h5>
                <p class="text-muted">Quickly schedule your next visit with our specialists.</p>
              </div>
            </div>
            <div class="col-md-4 mb-4">
              <div class="card shadow-sm border-0 p-4 h-100">
                <i class="bi bi-clock-history fs-1 text-info mb-3"></i>
                <h5 class="fw-bold">My Schedule</h5>
                <p class="text-muted">View all your upcoming appointments and availability.</p>
              </div>
            </div>
            <div class="col-md-4 mb-4">
              <div class="card shadow-sm border-0 p-4 h-100">
                <i class="bi bi-file-earmark-medical-fill fs-1 text-danger mb-3"></i>
                <h5 class="fw-bold">Health Records</h5>
                <p class="text-muted">Access lab results, prescriptions, and health history.</p>
              </div>
            </div>
          </div>

          <!-- Quick Stats -->
          <div class="row text-center">
            <div class="col-md-3 mb-3">
              <div class="card bg-white shadow-sm border-0 p-3">
                <h6 class="text-muted">Appointments This Week</h6>
                <h3 class="text-success fw-bold">5</h3>
              </div>
            </div>
            <div class="col-md-3 mb-3">
              <div class="card bg-white shadow-sm border-0 p-3">
                <h6 class="text-muted">Doctors Available</h6>
                <h3 class="text-primary fw-bold">{{ doctorCount }}</h3>
              </div>
            </div>
            <div class="col-md-3 mb-3">
              <div
                  class="card bg-white shadow-sm border-0 p-3 clickable"
                  @click="router.push('/clinic')"
              >
                <h6 class="text-muted">Clinics Registered</h6>
                <h3 class="text-warning fw-bold">{{ clinicCount }}</h3>
              </div>
            </div>
            <div class="col-md-3 mb-3">
              <div class="card bg-white shadow-sm border-0 p-3">
                <h6 class="text-muted">Messages</h6>
                <h3 class="text-danger fw-bold">3</h3>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>

    <!-- Footer -->
    <footer class="text-center py-3 mt-auto bg-white border-top text-muted small">
      &copy; 2025 CareConnect. All rights reserved.
    </footer>
  </div>
</template>

<style scoped>
.card {
  border-radius: 1rem;
  transition: all 0.2s ease;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 128, 0, 0.1);
}
.clickable {
  cursor: pointer;
}
</style>
