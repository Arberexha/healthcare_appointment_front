<script setup>
import { ref, onMounted, computed } from 'vue'
import DoctorService from '@/services/doctorService.js'
import { useRouter } from 'vue-router'
import AppButton from "@/components/ui/AppButton.vue"
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const doctors = ref([])
const showModal = ref(false)
const selectedDoctor = ref(null)
const error = ref('')
const isLoading = ref(false)

const fetchDoctors = async () => {
  isLoading.value = true
  error.value = ''
  try {
    doctors.value = await DoctorService.getAllDoctors()
  } catch (e) {
    error.value = 'Failed to load doctors. Please try again later.'
    console.error(e)
  } finally {
    isLoading.value = false
  }
}

const openDeleteModal = (doctor) => {
  selectedDoctor.value = doctor
  showModal.value = true
}

const confirmDelete = async () => {
  try {
    await DoctorService.deleteDoctor(selectedDoctor.value.id)
    doctors.value = doctors.value.filter(d => d.id !== selectedDoctor.value.id)
  } catch (e) {
    alert('Failed to delete doctor. Please try again.')
    console.error(e)
  } finally {
    showModal.value = false
  }
}

const handleUpdate = (id) => {
  router.push({ name: 'update-doctor', params: { id } })
}

const goBack = () => {
  const role = auth.loggedInUser?.role
  if (role === 'RECEPTIONIST') {
    router.push({ name: 'receptionist-dashboard' })
  } else {
    router.push({ name: 'admin' })
  }
}

onMounted(fetchDoctors)
</script>


<template>
  <div class="view-container">
    <!-- Go Back -->
    <div class="top-bar">
      <AppButton class="go-back" @click="goBack">
        <i class="bi bi-arrow-left"></i> Back
      </AppButton>
    </div>

    <!-- Title -->
    <h2 class="view-title animate__animated animate__fadeInDown">👩‍⚕️ Registered Doctors</h2>

    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-if="isLoading" class="text-center my-5">
      <div class="spinner-border text-success" role="status"></div>
      <p class="mt-2">Loading doctors...</p>
    </div>

    <div v-if="!isLoading && doctors.length === 0" class="text-center text-muted my-5">
      No doctors found.
    </div>

    <!-- Doctors Grid -->
    <div class="doctor-grid">
      <div
          class="doctor-card animate__animated animate__fadeInUp"
          v-for="doctor in doctors"
          :key="doctor.id"
      >
        <div class="card-header">
          <h3 class="doctor-name">{{ doctor.fullName || 'Unknown Name' }}</h3>
        </div>
        <div class="card-body">
          <p><i class="bi bi-envelope-fill"></i> {{ doctor.email || 'No email' }}</p>
          <p><i class="bi bi-telephone-fill"></i> {{ doctor.phoneNumber || 'No phone' }}</p>
          <p><i class="bi bi-building"></i> {{ doctor.clinic?.name || 'No clinic assigned' }}</p>
          <p><i class="bi bi-heart-pulse-fill"></i> {{ doctor.specialty?.name || 'No specialty assigned' }}</p>
        </div>
        <div class="card-actions">
          <AppButton class="action-btn update" @click="handleUpdate(doctor.id)">
            <i class="bi bi-pencil-square"></i>
          </AppButton>
          <AppButton class="action-btn delete" @click="openDeleteModal(doctor)">
            <i class="bi bi-trash-fill"></i>
          </AppButton>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <transition name="fade">
      <div v-if="showModal" class="modal-overlay">
        <div class="modal-content animate__animated animate__zoomIn">
          <h5 class="mb-3 text-danger">Delete Doctor</h5>
          <p>
            Are you sure you want to delete
            <strong>{{ selectedDoctor?.fullName || 'Unknown Doctor' }}</strong>?
          </p>
          <div class="d-flex justify-content-end gap-2 mt-4">
            <AppButton class="btn btn-sm cancel-btn" @click="showModal = false">Cancel</AppButton>
            <AppButton class="btn btn-sm confirm-btn" @click="confirmDelete">Yes, Delete</AppButton>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css';
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.view-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  background: #f8f9fa;
  min-height: 100vh;
}

.top-bar {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 2rem;
}
.go-back {
  background: transparent;
  border: none;
  color: #198754;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
}
.go-back:hover {
  color: #145c32;
}

.view-title {
  font-size: 2rem;
  font-weight: 700;
  color: #198754;
  text-align: center;
  margin-bottom: 3rem;
}

.doctor-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.75rem;
}

.doctor-card {
  background: #fff;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 8px 16px rgba(0, 128, 0, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: box-shadow 0.3s ease, transform 0.2s ease;
  cursor: default;
}
.doctor-card:hover {
  box-shadow: 0 16px 30px rgba(0, 128, 0, 0.12);
  transform: translateY(-4px);
}

.card-header {
  margin-bottom: 1rem;
}
.doctor-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #198754;
}

.card-body {
  font-size: 0.95rem;
  color: #444;
  line-height: 1.6;
}
.card-body i {
  color: #198754;
  margin-right: 6px;
}

.card-actions {
  margin-top: 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
.action-btn {
  background: transparent;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  transition: transform 0.2s;
}
.action-btn:hover {
  transform: scale(1.2);
}
.action-btn.update {
  color: #198754;
}
.action-btn.delete {
  color: #dc3545;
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

/* Fade transition */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
