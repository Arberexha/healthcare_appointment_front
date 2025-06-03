<script setup>
import { ref, watch } from 'vue'

const emit = defineEmits(['filter-changed'])

const patientText = ref('')
const startDate = ref('')

watch([patientText, startDate], () => {
  emit('filter-changed', {
    patientText: patientText.value.trim(),
    startDate: startDate.value
  })
})
</script>

<template>
  <div class="filter-card p-3 mb-4 bg-white rounded shadow-sm">
    <div class="row gx-3 gy-3">

      <!-- Patient Name / Email -->
      <div class="col-md-6">
        <label class="form-label fw-semibold text-muted">Patient</label>
        <div class="input-group">
          <span class="input-group-text bg-white">
            <i class="bi bi-search text-secondary"></i>
          </span>
          <input
              type="text"
              class="form-control"
              v-model="patientText"
              placeholder="Enter patient name or email"
          />
        </div>
      </div>

      <!-- Start Date -->
      <div class="col-md-6">
        <label class="form-label fw-semibold text-muted">From Date</label>
        <div class="input-group">
          <span class="input-group-text bg-white">
            <i class="bi bi-calendar-event text-secondary"></i>
          </span>
          <input
              type="date"
              class="form-control"
              v-model="startDate"
          />
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css';

.filter-card {
  border: 1px solid #e0e0e0;
}

.input-group-text {
  font-size: 0.95rem;
  background-color: #f8f9fa;
  border-right: 1px solid #ced4da;
}

.form-control:focus {
  box-shadow: none;
  border-color: #198754;
}
</style>
