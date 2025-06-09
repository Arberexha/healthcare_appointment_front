<script setup>
import Navbar from '@/components/ui/Navbar.vue'
import Sidebar from '@/components/ui/Sidebar.vue'
import { ref, provide, onMounted } from 'vue'
import ClinicService from '@/services/clinicService.js'
import { useRouter } from 'vue-router'
import AppButton from "@/components/ui/AppButton.vue";

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)

const clinics = ref([])
const isLoading = ref(false)
const error = ref('')

const router = useRouter()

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

// Navigate to ClinicDoctorsView with clinic id
const viewDoctors = (clinicId) => {
  router.push({ name: 'clinic-doctors', params: { id: clinicId } })
}

onMounted(fetchClinics)
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <div class="d-flex flex-grow-1">
      <Sidebar v-if="showSidebar" />
      <main class="flex-grow-1 p-4">
        <h1 class="text-success mb-5 text-center">🏥 Registered Clinics</h1>

        <div v-if="error" class="alert alert-danger">{{ error }}</div>

        <div v-if="isLoading" class="text-center my-5">
          <div class="spinner-border text-success" role="status"></div>
          <p class="mt-3">Loading clinics...</p>
        </div>

        <div v-if="!isLoading && clinics.length === 0" class="text-center text-muted my-5">
          No clinics found.
        </div>

        <div class="clinic-grid">
          <div
              v-for="clinic in clinics"
              :key="clinic.id"
              class="clinic-card animate__animated animate__fadeInUp"
          >
            <h3 class="clinic-name">{{ clinic.name }}</h3>
            <p>
              <i class="bi bi-geo-alt-fill icon"></i>
              {{ clinic.address || 'No address provided' }}
            </p>
            <p>
              <i class="bi bi-telephone-fill icon"></i>
              {{ clinic.phoneNumber || 'No phone number' }}
            </p>
            <AppButton class="btn btn-outline-success mt-3" @click="viewDoctors(clinic.id)">
              View Doctors
            </AppButton>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css';
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.clinic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.8rem;
}

.clinic-card {
  background: white;
  padding: 1.8rem 2rem;
  border-radius: 1.2rem;
  box-shadow: 0 6px 18px rgba(25, 135, 84, 0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
  user-select: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.clinic-card:hover {
  box-shadow: 0 14px 40px rgba(25, 135, 84, 0.3);
  transform: translateY(-8px) scale(1.03);
}

.clinic-name {
  font-size: 1.4rem;
  color: #198754;
  margin-bottom: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

p {
  font-size: 1rem;
  color: #4a4a4a;
  margin: 0.3rem 0;
  display: flex;
  align-items: center;
}

.icon {
  margin-right: 0.7rem;
  color: #198754;
  font-size: 1.2rem;
}

.btn {
  align-self: center;
  width: 130px;
}
</style>
