<script setup>
import Sidebar from '@/components/ui/Sidebar.vue'
import Navbar from '@/components/ui/Navbar.vue'
import { onMounted, ref, provide, computed } from 'vue'
import { useRouter } from 'vue-router'
import DoctorService from '@/services/doctorService'
import AppointmentService from '@/services/appointmentService.js'
import { useAuthStore } from '@/stores/auth'
import AppointmentCard from '@/components/ui/AppointmentCard.vue'

const showSidebar = ref(true)
const toggleSidebar = () => (showSidebar.value = !showSidebar.value)
provide('toggleSidebar', toggleSidebar)

const router = useRouter()
const auth = useAuthStore()

const appointments = ref([])
const isLoading = ref(false)
const error = ref('')

const fetchAppointments = async (doctorId) => {
  isLoading.value = true
  error.value = ''
  try {
    appointments.value = await AppointmentService.getAppointmentsByDoctor(doctorId)
  } catch (err) {
    error.value = 'Failed to load appointments.'
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

// existing counts
const upcomingCount = computed(() =>
    appointments.value.filter(a => a.status === 'confirmed').length
)
const cancelledCount = computed(() =>
    appointments.value.filter(a => a.status === 'cancelled').length
)
const pendingAppointments = computed(() =>
    appointments.value.filter(a => a.status === 'pending')
)

// new “done” count (adjust the status string if your API uses 'completed' instead of 'done')
const doneCount = computed(() =>
    appointments.value.filter(a => a.status === 'done').length
)

const updateStatus = async (appointmentId, newStatus) => {
  try {
    const updatedAppointment = await AppointmentService.updateAppointment(appointmentId, { status: newStatus })
    const idx = appointments.value.findIndex(a => a.id === appointmentId)
    if (idx !== -1) {
      appointments.value[idx].status = updatedAppointment.status
    }
  } catch (err) {
    error.value = 'Failed to update appointment status.'
    console.error(err)
  }
}

// Navigation for cards
const goToUpcoming = () => router.push('/doctor/upcoming-appointments')
const goToCancelled = () => router.push('/doctor/cancelled-appointments')
// new navigation for completed appointments
const goToDone = () => router.push('/doctor/completed-appointments')

function beforeEnter(el) {
  el.style.opacity = 0
  el.style.transform = 'translateY(30px)'
}

function enter(el, done) {
  const delay = el.dataset.index * 150
  setTimeout(() => {
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
    el.style.opacity = 1
    el.style.transform = 'translateY(0)'
    el.addEventListener('transitionend', done)
  }, delay)
}

function leave(el, done) {
  el.style.transition = 'opacity 0.3s ease'
  el.style.opacity = 0
  setTimeout(done, 300)
}

onMounted(async () => {
  try {
    const doctor = await DoctorService.getDoctorByUserId(auth.loggedInUser.id)
    if (!doctor?.id) {
      error.value = 'Doctor profile not found.'
      return
    }
    await fetchAppointments(doctor.id)
  } catch (err) {
    error.value = 'Failed to load doctor data.'
  }
})
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 p-5">
        <div class="container">
          <h2 class="mb-5 text-success fw-bold">Doctor Dashboard 🩺</h2>

          <div v-if="error" class="alert alert-danger fs-5">{{ error }}</div>

          <div v-if="isLoading" class="text-center my-5">
            <div class="spinner-border text-success" style="width:3rem; height:3rem;" role="status"></div>
            <p class="mt-3 fs-5">Loading appointments...</p>
          </div>

          <!-- Cards row with JS animation -->
          <transition-group
              name="card-fade"
              tag="div"
              class="row mb-5 g-4"
              appear
              v-on:before-enter="beforeEnter"
              v-on:enter="enter"
              v-on:leave="leave"
          >
            <div
                v-for="(card, index) in [
                { title: 'Upcoming Appointments', count: upcomingCount, color: 'success', onClick: goToUpcoming },
                { title: 'Cancelled Appointments', count: cancelledCount, color: 'danger', onClick: goToCancelled },
                { title: 'Completed Appointments', count: doneCount, color: 'primary', onClick: goToDone }
              ]"
                :key="card.title"
                class="col-md-4 clickable-card"
                :data-index="index"
                @click="card.onClick"
                role="button"
                tabindex="0"
            >
              <div class="card shadow-sm text-center p-4">
                <h4 class="text-muted">{{ card.title }}</h4>
                <p :class="'display-4 text-' + card.color + ' mb-0'">{{ card.count }}</p>
              </div>
            </div>
          </transition-group>

          <!-- Pending appointments list -->
          <h4 class="mb-4 text-success">Pending Appointments</h4>
          <div v-if="pendingAppointments.length === 0 && !isLoading" class="text-muted fs-5 text-center my-5">
            No pending appointments.
          </div>
          <div v-if="pendingAppointments.length" class="appointments-grid">
            <AppointmentCard
                v-for="appt in pendingAppointments"
                :key="appt.id"
                :appointment="appt"
                @update-status="updateStatus"
            />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.appointments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}

.card {
  border-radius: 1rem;
  cursor: pointer;
  transition: box-shadow 0.3s ease;
}

.card:hover {
  box-shadow: 0 15px 30px rgba(25, 135, 84, 0.35);
}

.clickable-card:focus {
  outline: 3px solid #198754;
  outline-offset: 3px;
}

.card h4 {
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.card p {
  font-weight: 700;
}
</style>
