<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import DoctorService from '@/services/doctorService.js'
import ClinicService from '@/services/clinicService.js'
import SpecialtyService from '@/services/specialityService.js'
import { useAppToast } from '@/composables/useAppToast'
import { useAuthStore } from '@/stores/auth'

import AppButton from "@/components/ui/AppButton.vue"
import AppInput from "@/components/ui/AppInput.vue"
import AppSelect from "@/components/ui/AppSelect.vue"

const router = useRouter()
const route = useRoute()
const { showSuccess, showError } = useAppToast()
const auth = useAuthStore()

const isReceptionist = computed(() => auth.loggedInUser?.role === 'RECEPTIONIST')

const isLoading = ref(false)
const clinics = ref([])
const specialties = ref([])

const formData = reactive({
  fullName: '',
  email: '',
  phoneNumber: '',
  clinicId: '',
  specialtyId: ''
})

const fetchData = async () => {
  try {
    const [clinicRes, specialtyRes] = await Promise.all([
      ClinicService.getAllClinics(),
      SpecialtyService.getAllSpecialties()
    ])
    clinics.value = clinicRes
    specialties.value = specialtyRes
    showSuccess('Clinics and specialties loaded ✅')
  } catch (err) {
    showError('Failed to load clinics or specialties ❌')
    console.error(err)
  }
}

const fetchDoctor = async (id) => {
  isLoading.value = true
  try {
    const doctor = await DoctorService.getDoctorById(id)
    formData.fullName = doctor.fullName || ''
    formData.email = doctor.email || ''
    formData.phoneNumber = doctor.phoneNumber || ''
    formData.clinicId = doctor.clinic?.id || ''
    formData.specialtyId = doctor.specialty?.id || ''
    showSuccess('Doctor data loaded ✅')
  } catch (err) {
    showError('Failed to load doctor data ❌')
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchData()
  const id = route.params.id
  if (id) {
    fetchDoctor(id)
  }
})

const handleSubmit = async () => {
  if (!formData.fullName || !formData.email || (!isReceptionist.value && !formData.clinicId) || !formData.specialtyId) {
    showError('Please fill out all required fields ❗')
    return
  }

  try {
    isLoading.value = true
    const doctorDto = {
      fullName: formData.fullName.trim(),
      phoneNumber: formData.phoneNumber.trim() || null,
      specialtyId: formData.specialtyId
    }

    if (!isReceptionist.value) {
      doctorDto.clinicId = formData.clinicId
    }

    await DoctorService.updateDoctor(route.params.id, doctorDto)
    showSuccess('Doctor updated successfully 🩺✨')
    setTimeout(() => {
      router.push({ name: 'admin-dashboard' })
    }, 1200)
  } catch (error) {
    console.error(error)
    const message = error.response?.data?.message || 'Something went wrong while updating the doctor ❌'
    showError(message)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="container py-5 animate__animated animate__fadeInUp" style="max-width: 700px;">
    <h2 class="text-success mb-4 text-center">🩺 Update Doctor</h2>
    <form @submit.prevent="handleSubmit" class="card p-4 shadow border-0 rounded-4" novalidate>

      <div class="mb-3">
        <AppInput
            id="fullName"
            label="Full Name *"
            type="text"
            placeholder="Enter full name"
            autocomplete="name"
            v-model.trim="formData.fullName"
        />
      </div>

      <div class="mb-3">
        <AppInput
            id="email"
            label="Email (readonly)"
            type="email"
            readonly
            v-model.trim="formData.email"
        />
      </div>

      <div class="mb-3">
        <AppInput
            id="phoneNumber"
            label="Phone Number"
            type="tel"
            placeholder="+383 44 123 456"
            autocomplete="tel"
            v-model.trim="formData.phoneNumber"
        />
      </div>

      <div class="mb-3" v-if="!isReceptionist">
        <AppSelect
            id="clinic"
            label="Clinic *"
            v-model="formData.clinicId"
            :options="clinics.map(c => ({ value: c.id, label: c.name }))"
            :default-option="{ value: '', label: 'Select a clinic' }"
        />
      </div>

      <div class="mb-3">
        <AppSelect
            id="specialty"
            label="Specialty *"
            v-model="formData.specialtyId"
            :options="specialties.map(s => ({ value: s.id, label: s.name }))"
            :default-option="{ value: '', label: 'Select a specialty' }"
        />
      </div>

      <div class="text-end mt-4">
        <AppButton type="submit" class="btn btn-success" :isLoading="isLoading">
          Update Doctor
        </AppButton>
        <router-link to="/doctor/list" class="btn btn-outline-secondary ms-2">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

input.form-control,
select.form-select {
  border-radius: 0.5rem;
}

button.btn {
  min-width: 150px;
}
</style>
