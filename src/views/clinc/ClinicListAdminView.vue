<script setup>
import { onMounted, ref } from 'vue'
import ClinicService from '@/services/clinicService.js'
import { useRouter } from 'vue-router'
import AppButton from "@/components/ui/AppButton.vue";
import App from "@/App.vue";

const clinics = ref([])
const router = useRouter()
const showModal = ref(false)
const selectedClinic = ref(null)

const fetchClinics = async () => {
  try {
    const response = await ClinicService.getAllClinics()
    clinics.value = response
  } catch (error) {
    console.error('Failed to load clinics:', error)
  }
}

const openDeleteModal = (clinic) => {
  selectedClinic.value = clinic
  showModal.value = true
}

const confirmDelete = async () => {
  try {
    await ClinicService.deleteClinic(selectedClinic.value.id)
    clinics.value = clinics.value.filter(c => c.id !== selectedClinic.value.id)
  } catch (error) {
    console.error('Failed to delete clinic:', error)
  } finally {
    showModal.value = false
  }
}

const handleUpdate = (id) => {
  router.push({ name: 'update-clinic', params: { id } })
}

onMounted(fetchClinics)
</script>

<template>
  <div class="view-container">
    <!-- Go Back -->
    <div class="top-bar">
      <AppButton class="go-back" @click="$router.push({ name: 'admin' })">
        <i class="bi bi-arrow-left"></i> Back
      </AppButton>
    </div>

    <!-- Title -->
    <h2 class="view-title">🏥 Registered Clinics</h2>

    <!-- Clinics Grid -->
    <div class="clinic-grid">
      <div
          class="clinic-card animate__animated animate__fadeInUp"
          v-for="clinic in clinics"
          :key="clinic.id"
      >
        <div class="card-header">
          <h3 class="clinic-name">{{ clinic.name }}</h3>
        </div>
        <div class="card-body">
          <p><i class="bi bi-geo-alt-fill"></i> {{ clinic.address || 'No address' }}</p>
          <p><i class="bi bi-telephone-fill"></i> {{ clinic.phoneNumber || 'No phone' }}</p>
        </div>
        <div class="card-actions">
          <AppButton class="action-btn update" @click="handleUpdate(clinic.id)">
            <i class="bi bi-pencil-square"></i>
          </AppButton>
          <AppButton class="action-btn delete" @click="openDeleteModal(clinic)">
            <i class="bi bi-trash-fill"></i>
          </AppButton>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <transition name="fade">
      <div v-if="showModal" class="modal-overlay">
        <div class="modal-content animate__animated animate__zoomIn">
          <h5 class="mb-3 text-danger">Delete Clinic</h5>
          <p>Are you sure you want to delete <strong>{{ selectedClinic?.name }}</strong>?</p>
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

.clinic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.75rem;
}

.clinic-card {
  background: #fff;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 8px 16px rgba(0, 128, 0, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: box-shadow 0.3s ease, transform 0.2s ease;
}
.clinic-card:hover {
  box-shadow: 0 16px 30px rgba(0, 128, 0, 0.12);
  transform: translateY(-4px);
}

.card-header {
  margin-bottom: 1rem;
}
.clinic-name {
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
