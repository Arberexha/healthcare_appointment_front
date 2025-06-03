<script setup>
import { onMounted, ref, provide } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import ClinicService from '@/services/clinicService.js'
import UserService from '@/services/userService.js'
import DoctorService from '@/services/doctorService.js'
import SpecialityService  from "@/services/specialityService.js";

const router = useRouter()

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)

const animatedClass = ref('opacity-0')
const clinicCount = ref(0)
const userCount = ref(0)
const doctorCount = ref(0)
const specialtyCount = ref(0)

const fetchClinicCount = async () => {
  try {
    const clinics = await ClinicService.getAllClinics()
    clinicCount.value = clinics.length
  } catch (error) {
    console.error('Failed to fetch clinics:', error)
  }
}

const fetchUserCount = async () => {
  try {
    const users = await UserService.getAllUsers()
    userCount.value = users.length
  } catch (error) {
    console.error('Failed to fetch users:', error)
  }
}

const fetchDoctorCount = async () => {
  try {
    const doctors = await DoctorService.getAllDoctors()
    doctorCount.value = doctors.length
  } catch (error) {
    console.error('Failed to fetch doctors:', error)
  }
}

const fetchSpecialtyCount = async () => {
  try {
    const specialties = await SpecialityService.getAllSpecialties()
    specialtyCount.value = specialties.length
  } catch (error) {
    console.error('Failed to fetch specialties:', error)
  }
}

onMounted(async () => {
  await Promise.all([
    fetchClinicCount(),
    fetchUserCount(),
    fetchDoctorCount(),
    fetchSpecialtyCount()
  ])
  setTimeout(() => {
    animatedClass.value = 'animate__animated animate__fadeInUp'
  }, 100)
})

const stats = ref([
  {
    title: 'Total Users',
    get value() {
      return userCount.value
    },
    icon: 'bi bi-people-fill',
    color: 'primary'
  },
  {
    title: 'Appointments Today',
    value: 32,
    icon: 'bi bi-calendar-heart',
    color: 'purple'
  },
  {
    title: 'Registered Clinics',
    get value() {
      return clinicCount.value
    },
    icon: 'bi bi-building',
    color: 'warning'
  },
  {
    title: 'Doctors',
    get value() {
      return doctorCount.value
    },
    icon: 'bi bi-person-hearts',
    color: 'danger'
  },
  {
    title: 'Specialties',
    get value() {
      return specialtyCount.value
    },
    icon: 'bi bi-layers',
    color: 'info'
  }
])

const handleCardClick = (stat) => {
  if (stat.title === 'Registered Clinics') {
    router.push({ name: 'clinic-list-admin' })
  } else if (stat.title === 'Doctors') {
    router.push({ name: 'doctor-list-admin' })
  } else if (stat.title === 'Specialties') {
    router.push({ name: 'specialty-list-admin' }) // Emri i routes për specialties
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
          <!-- Small top cards -->
          <div :class="`row g-4 justify-content-center ${animatedClass}`">
            <div
                class="col-md-6 col-lg-3"
                v-for="(stat, index) in stats"
                :key="index"
            >
              <div
                  class="card dashboard-card h-100 shadow border-0 clickable"
                  @click="handleCardClick(stat)"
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
          </div>

          <!-- Larger create cards below -->
          <div class="row g-4 justify-content-center mt-4">
            <!-- Create Clinic Card -->
            <div class="col-md-6 col-lg-3">
              <div
                  class="card dashboard-card create-card h-100 text-center shadow border-0 clickable"
                  @click="$router.push({ name: 'create-clinic' })"
              >
                <div
                    class="card-body d-flex flex-column align-items-center justify-content-center"
                >
                  <i class="bi bi-hospital text-success fs-1 mb-2"></i>
                  <h5 class="card-title fw-bold mb-2">Create New Clinic</h5>
                  <p class="card-text text-muted">Register a new clinic to the system</p>
                </div>
              </div>
            </div>

            <!-- Create Specialty Card -->
            <div class="col-md-6 col-lg-3">
              <div
                  class="card dashboard-card create-card h-100 text-center shadow border-0 clickable"
                  @click="$router.push({ name: 'create-specialty' })"
              >
                <div
                    class="card-body d-flex flex-column align-items-center justify-content-center"
                >
                  <i class="bi bi-layers text-teal fs-1 mb-2"></i>
                  <h5 class="card-title fw-bold mb-2">Add Specialty</h5>
                  <p class="card-text text-muted">Define a new medical specialty</p>
                </div>
              </div>
            </div>

            <!-- Create Doctor Card -->
            <div class="col-md-6 col-lg-3">
              <div
                  class="card dashboard-card create-card h-100 text-center shadow border-0 clickable"
                  @click="$router.push({ name: 'create-doctor' })"
              >
                <div
                    class="card-body d-flex flex-column align-items-center justify-content-center"
                >
                  <i class="bi bi-person-plus-fill text-primary fs-1 mb-2"></i>
                  <h5 class="card-title fw-bold mb-2">Add New Doctor</h5>
                  <p class="card-text text-muted">Register a doctor into the system</p>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div
                  class="card dashboard-card create-card h-100 text-center shadow border-0 clickable"
                  @click="$router.push({ name: 'create-receptionist' })"
              >
                <div
                    class="card-body d-flex flex-column align-items-center justify-content-center"
                >
                  <i class="bi bi-person-lines-fill text-info fs-1 mb-2"></i>
                  <h5 class="card-title fw-bold mb-2">Add Receptionist</h5>
                  <p class="card-text text-muted">Assign a receptionist to a clinic</p>
                </div>
              </div>
            </div>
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
