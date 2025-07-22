<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, onMounted, provide, computed } from 'vue'
import DoctorService from '@/services/doctorService'
import ClinicService from "@/services/clinicService.js"
import { useRouter } from "vue-router"
import AppointmentService from "@/services/appointmentService.js";
import { useAuthStore } from '@/stores/auth'
import ChatBotView from "@/views/chatbot/ChatBotView.vue";  // <-- import chatbot

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)

const router = useRouter()

const doctorCount = ref(0)
const clinicCount = ref(0)
const patientAppointmentCount = ref(0)
const authStore = useAuthStore()

const fetchDoctorCount = async () => {
  try {
    const doctors = await DoctorService.getAllDoctors()
    console.log('Doctors:', doctors)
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

const fetchPatientAppointments = async () => {
  try {
    const patientId = authStore.loggedInUser?.id
    if (!patientId) return

    const appointments = await AppointmentService.getAppointmentsByPatient(patientId)
    patientAppointmentCount.value = appointments.length
  } catch (err) {
    console.error('Error fetching patient appointments:', err)
  }
}

const stats = computed(() => [
  {
    title: 'Appointments This Week',
    count: patientAppointmentCount.value,
    textClass: 'text-success',
    clickable: true,
    route: '/appointment'
  },
  {
    title: 'Doctors Available',
    count: doctorCount.value,
    textClass: 'text-primary',
    clickable: false,
  },
  {
    title: 'Clinics Registered',
    count: clinicCount.value,
    textClass: 'text-warning',
    clickable: true,
    route: '/clinic'
  },
  {
    title: 'Messages',
    count: 3,
    textClass: 'text-danger',
    clickable: false,
  }
])

onMounted(() => {
  fetchDoctorCount()
  fetchClinicCount()
  fetchPatientAppointments()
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
          <div class="text-center mb-5 animate__animated animate__fadeInDown animate__slow">
            <h1 class="text-success fw-bold display-5">Welcome to CareConnect 🩺</h1>
            <p class="text-muted fs-5">
              Manage appointments, monitor your health, and stay connected with your care team.
            </p>
          </div>

          <!-- Functional Cards -->
          <div class="row text-center mb-5">
            <div class="col-md-4 mb-4">
              <div
                  class="card shadow-sm border-0 p-4 h-100 animate__animated animate__fadeInUp animate__delay-1s clickable"
                  @click="router.push('/appointment/book')"
              >
                <i class="bi bi-calendar2-check-fill fs-1 text-success mb-3"></i>
                <h5 class="fw-bold">Book Appointment</h5>
                <p class="text-muted">Quickly schedule your next visit with our specialists.</p>
              </div>
            </div>

            <div class="col-md-4 mb-4">
              <div class="card shadow-sm border-0 p-4 h-100 animate__animated animate__fadeInUp animate__delay-2s">
                <i class="bi bi-clock-history fs-1 text-info mb-3"></i>
                <h5 class="fw-bold">My Schedule</h5>
                <p class="text-muted">View all your upcoming appointments and availability.</p>
              </div>
            </div>
            <div class="col-md-4 mb-4">
              <div class="card shadow-sm border-0 p-4 h-100 animate__animated animate__fadeInUp animate__delay-3s">
                <i class="bi bi-file-earmark-medical-fill fs-1 text-danger mb-3"></i>
                <h5 class="fw-bold">Health Records</h5>
                <p class="text-muted">Access lab results, prescriptions, and health history.</p>
              </div>
            </div>
          </div>

          <!-- Quick Stats -->
          <div class="row text-center">
            <div
                class="col-md-3 mb-3"
                v-for="(stat, index) in stats"
                :key="index"
                :class="['animate__animated', 'animate__fadeInUp']"
                :style="{ 'animationDelay': `${(index + 1) * 0.3}s` }"
            >
              <div
                  class="card bg-white shadow-sm border-0 p-3"
                  :class="{ clickable: stat.clickable }"
                  @click="stat.clickable ? router.push(stat.route) : null"
              >
                <h6 class="text-muted">{{ stat.title }}</h6>
                <h3 :class="stat.textClass">{{ stat.count }}</h3>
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

    <!-- Add chatbot here -->
    <ChatBotView/>
  </div>
</template>

<style scoped>
.card {
  border-radius: 1rem;
  transition: all 0.3s ease;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 128, 0, 0.12);
}
.clickable {
  cursor: pointer;
}
</style>
