<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, provide, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ClinicService from '@/services/clinicService.js'
import { useAppToast } from '@/composables/useAppToast'
import {useAuthStore} from "@/stores/auth.js";

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)

const clinics = ref([])
const isLoading = ref(false)
const error = ref('')
const auth = useAuthStore()
const isAdmin = auth.loggedInUser?.role === 'ADMIN'

const router = useRouter()
const { showDialog, showSuccess, showError } = useAppToast()

const fetchClinics = async () => {
  isLoading.value = true
  error.value = ''
  try {
    clinics.value = await ClinicService.getAllClinics()
    showSuccess('Clinics loaded successfully ✅') // 🟢 Sukses pas ngarkimit
  } catch (e) {
    error.value = 'Failed to load clinics. Please try again later.'
    showError('Failed to load clinics ❌') // 🔴 Error gjatë ngarkimit
    console.error(e)
  } finally {
    isLoading.value = false
  }
}

const viewDoctors = (clinicId) => {
  router.push({ name: 'clinic-doctors', params: { id: clinicId } })
}

const confirmDelete = async (clinicId) => {
  const result = await showDialog()
  if (result.isConfirmed) {
    try {
      await ClinicService.deleteClinic(clinicId)
      showSuccess('Clinic deleted successfully 🗑️')
      fetchClinics()
    } catch (err) {
      console.error(err)
      showError('Failed to delete clinic ❌')
    }
  }
}

onMounted(fetchClinics)
</script>


<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 p-5">
        <h1 class="title">🌿 Registered Clinics</h1>

        <div v-if="error" class="alert alert-danger">{{ error }}</div>

        <div v-if="isLoading" class="loading-state">
          <div class="spinner-border text-success" role="status"></div>
          <p>Loading clinics...</p>
        </div>

        <div v-if="!isLoading && clinics.length === 0" class="empty-state">
          No clinics found.
        </div>

        <div class="clinic-grid">
          <div
              v-for="clinic in clinics"
              :key="clinic.id"
              class="clinic-card animate__animated animate__fadeInUp"
          >
            <div class="icon-wrapper">
              <i class="bi bi-hospital"></i>
            </div>
            <h3 class="clinic-name">{{ clinic.name }}</h3>
            <p class="clinic-info">
              <i class="bi bi-geo-alt-fill"></i> {{ clinic.address || 'No address' }}
            </p>
            <p class="clinic-info">
              <i class="bi bi-telephone-fill"></i> {{ clinic.phoneNumber || 'No phone number' }}
            </p>

            <button
                @click="viewDoctors(clinic.id)"
                class="btn btn-outline-success mt-3"
            >
              View Doctors
            </button>

            <!-- Edit & Delete icons -->
            <div v-if="isAdmin" class="clinic-actions">
              <router-link
                  :to="{ name: 'update-clinic', params: { id: clinic.id } }"
                  class="text-success"
                  title="Edit"
              >
                <i class="bi bi-pencil-square fs-5"></i>
              </router-link>

              <button
                  @click="confirmDelete(clinic.id)"
                  class="btn p-0 border-0 bg-transparent text-danger"
                  title="Delete"
              >
                <i class="bi bi-trash-fill fs-5"></i>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css';
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.title {
  text-align: center;
  color: #1b4d3e;
  font-weight: 700;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  letter-spacing: 0.04em;
}

.loading-state, .empty-state {
  text-align: center;
  color: #5a6d58;
  font-size: 1.1rem;
  margin-top: 3rem;
}

.clinic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  padding: 0 2rem;
}

.clinic-card {
  background: #f4fdf6;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 8px 18px rgba(27, 77, 62, 0.08);
  border: 1px solid #d4f1df;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.3s ease;
}

.clinic-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 30px rgba(34, 139, 84, 0.18);
  border-color: #a3e0be;
}

.icon-wrapper {
  background-color: #d9f7e2;
  border-radius: 50%;
  padding: 1rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 6px 14px rgba(27, 77, 62, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
}

.icon-wrapper i {
  color: #226f4c;
  font-size: 2.4rem;
}

.clinic-name {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2f6e4d;
  margin-bottom: 0.75rem;
}

.clinic-info {
  font-size: 1rem;
  color: #486a54;
  margin: 0.4rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.clinic-info i {
  margin-right: 0.5rem;
  color: #317b5a;
  font-size: 1.2rem;
}

.clinic-actions {
  margin-top: 1rem;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.clinic-actions i {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.clinic-actions i:hover {
  transform: scale(1.2);
}
</style>
