<script setup>
import Sidebar from '@/components/ui/Sidebar.vue'
import Navbar from '@/components/ui/Navbar.vue'
import { onMounted, ref, provide } from 'vue'
import { useRouter } from 'vue-router'
import DoctorService from '@/services/doctorService'
import UserService from '@/services/userService'
import AppointmentService from '@/services/appointmentService'
import { useAuthStore } from '@/stores/auth'

const showSidebar = ref(true)
const toggleSidebar = () => showSidebar.value = !showSidebar.value
provide('toggleSidebar', toggleSidebar)

const router = useRouter()
const auth = useAuthStore()
const clinicId = auth.loggedInUser?.clinic?.id
const clinicName = ref('')
const doctorCount = ref(0)
const patientCount = ref(0)
const appointmentCount = ref(0)

const animatedClass = ref('opacity-0')

const fetchStats = async () => {
  try {
    const [doctors, patients, appointments] = await Promise.all([
      DoctorService.getDoctorsByClinic(clinicId),
      UserService.getUsersByRoleAndClinic('PATIENT', clinicId),
      AppointmentService.getAppointmentsByClinic(clinicId)
    ])

    doctorCount.value = doctors.length
    patientCount.value = patients.length
    appointmentCount.value = appointments.length
    clinicName.value = doctors[0]?.clinic?.name || 'My Clinic'

  } catch (err) {
    console.error('Error loading receptionist dashboard stats:', err)
  }
}

onMounted(async () => {
  await fetchStats()
  setTimeout(() => {
    animatedClass.value = 'animate__animated animate__fadeInUp'
  }, 100)
})

const stats = ref([
  {
    title: 'Clinic Name',
    get value() {
      return clinicName.value
    },
    icon: 'bi bi-hospital',
    color: 'primary'
  },
  {
    title: 'Doctors',
    get value() {
      return doctorCount.value
    },
    icon: 'bi bi-person-badge',
    color: 'info'
  },
  {
    title: 'Patients',
    get value() {
      return patientCount.value
    },
    icon: 'bi bi-people',
    color: 'success'
  },
  {
    title: 'Appointments',
    get value() {
      return appointmentCount.value
    },
    icon: 'bi bi-calendar-event',
    color: 'warning'
  }
])

const handleCardClick = (stat) => {
  if (stat.title === 'Doctors') {
    router.push({ name: 'doctor-list-admin' }) // or a receptionist-friendly version
  } else if (stat.title === 'Patients') {
    router.push({ name: 'patients' }) // if you have one
  }
}
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 p-4">
        <div class="container">
          <div :class="`row g-4 justify-content-center ${animatedClass}`">
            <!-- Stat Cards -->
            <div
                class="col-md-6 col-lg-3"
                v-for="(stat, index) in stats"
                :key="index"
            >
              <div
                  class="card dashboard-card h-100 shadow border-0"
                  @click="handleCardClick(stat)"
                  :class="stat.title === 'Doctors' || stat.title === 'Patients' ? 'clickable' : ''"
              >
                <div class="card-body d-flex align-items-center">
                  <i :class="`${stat.icon} text-${stat.color} fs-1 me-3`"></i>
                  <div>
                    <h5 class="card-title fw-bold mb-1">{{ stat.title }}</h5>
                    <p class="card-text fs-4 mb-0">{{ stat.value }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Add Doctor Card -->
            <div class="col-md-6 col-lg-3">
              <div
                  class="card dashboard-card create-card h-100 text-center shadow border-0 clickable"
                  @click="$router.push({ name: 'create-doctor-receptionist' })"
              >
                <div class="card-body d-flex flex-column align-items-center justify-content-center">
                  <i class="bi bi-person-plus-fill text-primary fs-1 mb-2"></i>
                  <h5 class="card-title fw-bold mb-2">Add New Doctor</h5>
                  <p class="card-text text-muted">Register a new doctor to this clinic</p>
                </div>
              </div>
            </div>

            <!-- (Optional) Add Patient or Appointment Card -->
            <!--
            <div class="col-md-6 col-lg-3">
              <div class="card dashboard-card create-card h-100 text-center shadow border-0 clickable"
                   @click="$router.push({ name: 'create-appointment' })">
                <div class="card-body d-flex flex-column align-items-center justify-content-center">
                  <i class="bi bi-calendar-plus text-success fs-1 mb-2"></i>
                  <h5 class="card-title fw-bold mb-2">Schedule Appointment</h5>
                  <p class="card-text text-muted">Book a new appointment</p>
                </div>
              </div>
            </div>
            -->
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.dashboard-card {
  border-radius: 1.25rem;
  transition: all 0.3s ease;
  background: white;
}
.dashboard-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 24px rgba(0, 128, 0, 0.12);
}
.clickable {
  cursor: pointer;
}
.create-card {
  border-left: 6px solid #198754;
}
.card-title {
  font-size: 1.1rem;
  color: #198754;
}
.card-text {
  color: #444;
}
i {
  opacity: 0.9;
}
.text-purple {
  color: #6f42c1 !important;
}
.text-teal {
  color: #20c997 !important;
}
</style>