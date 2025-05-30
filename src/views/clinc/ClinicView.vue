<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, provide, onMounted } from 'vue'
import ClinicService from '@/services/clinicService.js'

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)

const clinics = ref([])
const isLoading = ref(false)
const error = ref('')

const fetchClinics = async () => {
  isLoading.value = true
  error.value = ''
  try {
    clinics.value = await ClinicService.getAllClinics()
  } catch (e) {
    error.value = 'Failed to load clinics. Please try again later.'
    console.error(e)
  } finally {
    isLoading.value = false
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
        <h1 class="title">🏥 Registered Clinics</h1>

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
            <p class="clinic-info"><i class="bi bi-geo-alt-fill"></i> {{ clinic.address || 'No address' }}</p>
            <p class="clinic-info"><i class="bi bi-telephone-fill"></i> {{ clinic.phoneNumber || 'No phone number' }}</p>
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
  color: #196f3d;
  font-weight: 700;
  font-size: 2.6rem;
  margin-bottom: 2.5rem;
  letter-spacing: 0.05em;
}

.loading-state, .empty-state {
  text-align: center;
  color: #666;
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
  background: #fff;
  border-radius: 1.25rem;
  padding: 2rem 2.5rem;
  box-shadow: 0 8px 18px rgba(25, 111, 61, 0.1);
  border: 1.5px solid #cbe5b4;
  cursor: default;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.clinic-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 36px rgba(25, 111, 61, 0.2);
  border-color: #a4c265;
}

.icon-wrapper {
  background-color: #d7f0c7;
  border-radius: 50%;
  padding: 1.25rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 6px 14px rgba(25, 111, 61, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 68px;
}

.icon-wrapper i {
  color: #3e6b22;
  font-size: 2.5rem;
}

.clinic-name {
  font-size: 1.6rem;
  font-weight: 600;
  color: #2e6a1f;
  margin-bottom: 1rem;
  letter-spacing: 0.03em;
}

.clinic-info {
  font-size: 1rem;
  color: #4d6c31;
  margin: 0.5rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.clinic-info i {
  margin-right: 0.6rem;
  color: #3e6b22;
  font-size: 1.2rem;
}
</style>
