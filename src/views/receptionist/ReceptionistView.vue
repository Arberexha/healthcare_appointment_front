<script setup>
import { onMounted, ref } from 'vue'
import Navbar from '@/components/ui/Navbar.vue'
import ClinicService from '@/services/clinicService.js'
import UserService from '@/services/userService.js'

const clinic = ref(null)
const doctors = ref([])
const patients = ref([])

const clinicId = ref(null)

onMounted(async () => {
  const token = localStorage.getItem('token')
  const payload = JSON.parse(atob(token.split('.')[1]))
  clinicId.value = payload.clinicId

  try {
    const [clinicRes, doctorsRes, patientsRes] = await Promise.all([
      ClinicService.getClinicById(clinicId.value),
      UserService.getUsersByRoleAndClinic('DOCTOR', clinicId.value),
      UserService.getUsersByRoleAndClinic('PATIENT', clinicId.value)
    ])

    clinic.value = clinicRes
    doctors.value = doctorsRes
    patients.value = patientsRes
  } catch (error) {
    console.error('Failed to fetch data:', error)
  }
})
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <main class="flex-grow-1 p-4">
      <div class="container">
        <h2 class="mb-4 text-success fw-bold">Receptionist Dashboard</h2>

        <div class="card mb-4 shadow-sm">
          <div class="card-body">
            <h5 class="card-title text-primary fw-bold">Clinic Info</h5>
            <p class="mb-1"><strong>Name:</strong> {{ clinic?.name }}</p>
            <p class="mb-1"><strong>Address:</strong> {{ clinic?.address }}</p>
            <p><strong>Phone:</strong> {{ clinic?.phoneNumber }}</p>
          </div>
        </div>

        <div class="row">
          <div class="col-md-6">
            <div class="card shadow-sm mb-4">
              <div class="card-body">
                <h5 class="card-title fw-bold text-danger">Doctors</h5>
                <ul class="list-group list-group-flush">
                  <li class="list-group-item" v-for="doc in doctors" :key="doc.id">
                    {{ doc.fullName }} – {{ doc.email }}
                  </li>
                  <li v-if="doctors.length === 0" class="list-group-item text-muted">No doctors found.</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="card shadow-sm mb-4">
              <div class="card-body">
                <h5 class="card-title fw-bold text-purple">Patients</h5>
                <ul class="list-group list-group-flush">
                  <li class="list-group-item" v-for="pat in patients" :key="pat.id">
                    {{ pat.fullName }} – Age {{ pat.age }} – {{ pat.gender }}
                  </li>
                  <li v-if="patients.length === 0" class="list-group-item text-muted">No patients found.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  </div>
</template>

<style scoped>
.text-purple {
  color: #6f42c1;
}
</style>
