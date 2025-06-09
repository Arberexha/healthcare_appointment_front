<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, provide, onMounted } from 'vue'
import AppointmentService from '@/services/appointmentService.js'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAppToast } from '@/composables/useAppToast.js'
import AppButton from '@/components/ui/AppButton.vue'
import ReviewModal from '@/components/ui/ReviewModal.vue'

const showSidebar = ref(true)
const toggleSidebar = () => showSidebar.value = !showSidebar.value
provide('toggleSidebar', toggleSidebar)

const router = useRouter()
const authStore = useAuthStore()
const { showError, showSuccess } = useAppToast()

const appointments = ref([])
const isLoading = ref(false)
const error = ref('')

const showCancelModal = ref(false)
const selectedAppointment = ref(null)

const showReviewModal = ref(false)
const reviewAppointmentId = ref(null)

const openReviewModal = (id) => {
  reviewAppointmentId.value = id
  showReviewModal.value = true
}

const fetchAppointments = async () => {
  if (!authStore.loggedInUser?.id) {
    error.value = 'User not logged in.'
    return
  }

  isLoading.value = true
  error.value = ''
  try {
    const fetched = await AppointmentService.getAppointmentsByPatient(authStore.loggedInUser.id)
    appointments.value = fetched.map(a => ({ ...a, showNote: false }))
  } catch (err) {
    error.value = 'Failed to load appointments.'
    showError(error.value)
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

const promptCancel = (appointment) => {
  selectedAppointment.value = appointment
  showCancelModal.value = true
}

const confirmCancel = async () => {
  try {
    const success = await AppointmentService.cancelAppointment(selectedAppointment.value.id)
    if (success) {
      showSuccess('Appointment cancelled successfully.')
      await fetchAppointments()
    } else {
      throw new Error('Cancel request failed.')
    }
  } catch (err) {
    showError('Failed to cancel appointment.')
    console.error(err)
  } finally {
    showCancelModal.value = false
    selectedAppointment.value = null
  }
}

const formatDate = (isoString) => {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC'
  }
  return new Date(isoString).toLocaleString(undefined, options)
}

const goToBooking = () => router.push('/appointment/book')

onMounted(() => fetchAppointments())
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 p-4">
        <div class="container">
          <h1 class="text-success mb-5 text-center">📅 My Appointments</h1>

          <div class="text-center mb-4">
            <AppButton class="btn btn-success" @click="goToBooking">
              <i class="bi bi-calendar-plus"></i> Book New Appointment
            </AppButton>
          </div>

          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <div v-if="isLoading" class="text-center my-5">
            <div class="spinner-border text-success" role="status"></div>
            <p class="mt-3">Loading appointments...</p>
          </div>

          <div v-if="!isLoading && appointments.length === 0" class="text-center text-muted my-5">
            No appointments booked yet.
          </div>

          <div class="appointments-grid" v-if="appointments.length">
            <div
                v-for="appointment in appointments"
                :key="appointment.id"
                class="appointment-card animate__animated animate__fadeInUp"
            >
              <h4 class="doctor-name">
                Dr. {{ appointment.doctor.fullName || appointment.doctor.user?.fullName }}
              </h4>
              <p class="clinic-name">
                <i class="bi bi-hospital-fill icon"></i> {{ appointment.clinic.name }}
              </p>
              <p class="appointment-date">
                <i class="bi bi-calendar-event icon"></i> {{ formatDate(appointment.appointmentDate) }}
              </p>

              <div class="d-flex justify-content-between align-items-center mt-2">
                <p
                    class="status mb-0"
                    :class="{
                    'text-success': appointment.status === 'confirmed',
                    'text-warning': appointment.status === 'pending',
                    'text-danger': appointment.status === 'cancelled'
                  }"
                >
                  Status: {{ appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1) }}
                </p>

                <AppButton
                    v-if="appointment.status !== 'cancelled' && appointment.status !== 'done'"
                    class="btn btn-outline-danger btn-sm"
                    @click="promptCancel(appointment)"
                >
                  Cancel
                </AppButton>

                <AppButton
                    v-if="appointment.status === 'done' && appointment.notes"
                    class="btn btn-outline-success btn-sm"
                    @click="appointment.showNote = !appointment.showNote"
                >
                  <i class="bi bi-chat-left-text"></i> Doctor's Note
                </AppButton>
              </div>

              <AppButton
                  v-if="appointment.status === 'done' && !appointment.hasReview"
                  class="btn btn-outline-primary btn-sm mt-2"
                  @click="openReviewModal(appointment.id)"
              >
                Leave a Review
              </AppButton>

              <div
                  v-if="appointment.status === 'done' && appointment.notes && appointment.showNote"
                  class="doctor-note-box mt-3 p-3 rounded"
              >
                <div class="d-flex align-items-center mb-2">
                  <i class="bi bi-chat-left-text-fill me-2 text-success"></i>
                  <span class="fw-bold">Doctor's Note:</span>
                </div>
                <p class="mb-0 text-dark">{{ appointment.notes }}</p>
              </div>
            </div>
          </div>

          <!-- Cancel Confirmation Modal -->
          <transition name="fade">
            <div v-if="showCancelModal" class="modal-overlay">
              <div class="modal-content animate__animated animate__zoomIn">
                <h5 class="mb-3 text-danger">Cancel Appointment</h5>
                <p>
                  Are you sure you want to cancel your appointment with
                  <strong>Dr. {{ selectedAppointment?.doctor?.fullName || selectedAppointment?.doctor?.user?.fullName }}</strong>
                  at <strong>{{ selectedAppointment?.clinic?.name }}</strong>?
                </p>
                <div class="d-flex justify-content-end gap-2 mt-4">
                  <AppButton class="btn btn-sm cancel-btn" @click="showCancelModal = false">
                    Keep
                  </AppButton>
                  <AppButton class="btn btn-sm confirm-btn" @click="confirmCancel">
                    Yes, Cancel
                  </AppButton>
                </div>
              </div>
            </div>
          </transition>

          <!-- Review Modal -->
          <ReviewModal
              v-if="showReviewModal"
              :appointment-id="reviewAppointmentId"
              @close="showReviewModal = false"
              @submitted="() => {
              showReviewModal = false
              fetchAppointments()
            }"
          />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css';
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.container {
  max-width: 900px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.appointments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.8rem;
}

.appointment-card {
  background: white;
  padding: 1.8rem 2rem;
  border-radius: 1.2rem;
  box-shadow: 0 6px 18px rgba(25, 135, 84, 0.15);
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.appointment-card:hover {
  box-shadow: 0 14px 40px rgba(25, 135, 84, 0.3);
  transform: translateY(-8px) scale(1.03);
  cursor: pointer;
}

.doctor-name {
  font-weight: 700;
  font-size: 1.4rem;
  color: #198754;
  margin-bottom: 0.4rem;
}

.doctor-note-box {
  background-color: #f0fdf4;
  border-left: 5px solid #198754;
  font-size: 0.95rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  word-wrap: break-word;
  white-space: pre-wrap;
}

.clinic-name, .appointment-date, .status {
  font-size: 1rem;
  color: #4a4a4a;
  margin: 0.2rem 0;
  display: flex;
  align-items: center;
}

.status.text-success {
  font-weight: 600;
  color: #28a745;
}
.status.text-warning {
  font-weight: 600;
  color: #ffc107;
}
.status.text-danger {
  font-weight: 600;
  color: #dc3545;
}

.icon {
  margin-right: 0.6rem;
  font-size: 1.2rem;
  color: #198754;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}
.modal-content {
  background: #fff;
  border-radius: 1rem;
  padding: 2rem;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}
.cancel-btn {
  background: #f1f1f1;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
}
.confirm-btn {
  background: #dc3545;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
}
.confirm-btn:hover {
  background: #c82333;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
