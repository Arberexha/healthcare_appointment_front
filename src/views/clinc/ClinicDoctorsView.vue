<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DoctorService from '@/services/doctorService.js'
import AppButton from "@/components/ui/AppButton.vue";

const route = useRoute()
const router = useRouter()

const doctors = ref([])
const clinicName = ref('')  // store clinic name here
const isLoading = ref(false)
const error = ref('')

const fetchDoctors = async () => {
  isLoading.value = true
  error.value = ''
  try {
    doctors.value = await DoctorService.getDoctorsByClinicId(route.params.id)
    if (doctors.value.length > 0 && doctors.value[0].clinic) {
      clinicName.value = doctors.value[0].clinic.name
    } else {
      clinicName.value = 'Unknown Clinic'
    }
  } catch (e) {
    error.value = 'Failed to load doctors for this clinic.'
    console.error(e)
  } finally {
    isLoading.value = false
  }
}

const goBack = () => {
  router.back()
}

// Pass both doctorId and clinicId to the booking route
const bookAppointment = (doctorId) => {
  router.push(`/appointment/book/${doctorId}/${route.params.id}`)
}

onMounted(fetchDoctors)
</script>

<template>
  <div class="view-container">
    <AppButton class="btn btn-outline-success mb-4" @click="goBack">
      ← Back
    </AppButton>

    <h2 class="view-title">Doctors for Clinic: {{ clinicName }}</h2>

    <div v-if="error" class="alert alert-danger">{{ error }}</div>
    <div v-if="isLoading" class="text-center my-5">
      <div class="spinner-border text-success" role="status"></div>
      <p>Loading doctors...</p>
    </div>
    <div v-if="!isLoading && doctors.length === 0" class="text-muted text-center my-5">
      No doctors found for this clinic.
    </div>

    <div class="doctor-grid" v-if="doctors.length">
      <div
          v-for="doctor in doctors"
          :key="doctor.id"
          class="doctor-card"
      >
        <div class="doctor-header">
          <h3>{{ doctor.fullName || 'Unknown Name' }}</h3>
          <span class="status" :class="{ available: doctor.available, unavailable: !doctor.available }">
            {{ doctor.available ? 'Available' : 'Unavailable' }}
          </span>
        </div>
        <div class="doctor-details">
          <p><i class="bi bi-envelope-fill"></i> {{ doctor.email }}</p>
          <p><i class="bi bi-telephone-fill"></i> {{ doctor.phoneNumber || 'N/A' }}</p>
          <p><i class="bi bi-heart-pulse-fill"></i> {{ doctor.specialty?.name || 'No specialty' }}</p>
        </div>
        <AppButton class="btn btn-success mt-3" @click="bookAppointment(doctor.id)">
          Book Appointment
        </AppButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css';
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.view-container {
  max-width: 960px;
  margin: 2.5rem auto;
  padding: 2rem;
  background: #ffffff;
  border-radius: 1.25rem;
  box-shadow: 0 6px 15px rgba(33, 97, 58, 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.view-title {
  color: #2c6f47;
  font-weight: 700;
  font-size: 2.25rem;
  margin-bottom: 2rem;
  text-align: center;
  letter-spacing: 0.02em;
}

.doctor-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}

.doctor-card {
  background: #f9fcf9;
  border-radius: 1.5rem;
  padding: 2rem 1.8rem;
  box-shadow: 0 8px 24px rgba(27, 77, 62, 0.06);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  cursor: default;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.doctor-card:hover {
  box-shadow: 0 14px 35px rgba(27, 77, 62, 0.15);
  transform: translateY(-6px);
}

.doctor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.doctor-header h3 {
  color: #2c6f47;
  font-weight: 700;
  font-size: 1.4rem;
  margin: 0;
}

.status {
  padding: 0.25rem 0.8rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
  color: white;
  user-select: none;
}

.status.available {
  background-color: #38a169; /* green */
}

.status.unavailable {
  background-color: #e53e3e; /* red */
}

.doctor-details p {
  color: #3f5d45;
  font-size: 1rem;
  margin: 0.3rem 0;
  display: flex;
  align-items: center;
}

.doctor-details i {
  color: #2c6f47;
  margin-right: 8px;
  font-size: 1.2rem;
}

button.btn {
  border-radius: 0.8rem;
  font-weight: 600;
}
</style>
