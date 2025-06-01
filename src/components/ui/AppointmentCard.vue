<script setup>
const props = defineProps({
  appointment: Object,
  showActions: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update-status'])

const updateStatus = (newStatus) => {
  emit('update-status', props.appointment.id, newStatus)
}
</script>

<template>
  <div class="appointment-card p-4 rounded-4 d-flex flex-column shadow-sm">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h5 class="patient-name mb-0">
        Patient: <span class="fw-normal">{{ appointment.patient.fullName || appointment.patient.user?.fullName }}</span>
      </h5>
      <span
          :class="{
          'badge bg-success': appointment.status === 'confirmed',
          'badge bg-warning text-dark': appointment.status === 'pending',
          'badge bg-danger': appointment.status === 'cancelled'
        }"
          class="status-badge"
      >
        {{ appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1) }}
      </span>
    </div>

    <p class="mb-1 fs-6"><strong>Date:</strong> {{ new Date(appointment.appointmentDate).toLocaleString() }}</p>
    <p class="mb-1 fs-6"><strong>Clinic:</strong> {{ appointment.clinic.name }}</p>
    <p class="mb-3 fs-6"><strong>Patient Email:</strong> {{ appointment.patient.email }}</p>

    <div class="mt-auto d-flex gap-3" v-if="showActions && appointment.status === 'pending'">
      <button
          class="btn btn-success flex-grow-1 fw-semibold"
          @click="updateStatus('confirmed')"
      >
        Confirm
      </button>
      <button
          class="btn btn-outline-danger flex-grow-1 fw-semibold"
          @click="updateStatus('cancelled')"
      >
        Cancel
      </button>
    </div>
  </div>
</template>




<style scoped>
.appointment-card {
  background: white;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  display: flex;
  flex-direction: column;
  min-height: 230px;
}

.appointment-card:hover {
  box-shadow: 0 15px 30px rgba(25, 135, 84, 0.25);
  transform: translateY(-6px);
  cursor: pointer;
}

.patient-name {
  color: #198754;
  font-size: 1.2rem;
}

.status-badge {
  font-size: 1rem;
  padding: 0.5em 0.9em;
  user-select: none;
}

button {
  padding: 0.55em 0;
  font-size: 1rem;
  border-radius: 0.5rem;
  text-transform: uppercase;
  transition: background-color 0.25s ease;
}

button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  pointer-events: all;
}
</style>
