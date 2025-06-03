<script setup>
const props = defineProps({
  appointment: {
    type: Object,
    required: true
  },
  showActions: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update-status'])

const updateStatus = (newStatus) => {
  emit('update-status', props.appointment.id, newStatus)
}

const formatLocalDateTime = (dateTimeStr) => {
  const [datePart, timePart] = dateTimeStr.split('T')
  const [year, month, day] = datePart.split('-')
  const [hour, minute] = timePart.split(':')
  const localDate = new Date(year, month - 1, day, hour, minute)
  return localDate.toLocaleString()
}
</script>

<template>
  <div class="appointment-card p-4 rounded-4 d-flex flex-column">
    <div class="header d-flex justify-content-between align-items-center mb-3">
      <h5 class="patient-name mb-0">
        {{ appointment.patient.fullName || appointment.patient.user?.fullName }}
      </h5>
      <span
          :class="{
          'badge bg-success': appointment.status === 'confirmed',
          'badge bg-warning text-dark': appointment.status === 'pending',
          'badge bg-danger': appointment.status === 'cancelled',
          'badge bg-primary': appointment.status === 'done'
        }"
          class="status-badge"
      >
        {{ appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1) }}
      </span>
    </div>

    <div class="details mb-3">
      <p class="mb-2"><strong>Date:</strong> {{ formatLocalDateTime(appointment.appointmentDate) }}</p>
      <p class="mb-2"><strong>Clinic:</strong> {{ appointment.clinic.name }}</p>
      <p class="mb-0"><strong>Email:</strong> {{ appointment.patient.email }}</p>
    </div>

    <div class="button-group mt-auto" v-if="showActions">
      <!-- Pending: show Confirm & Cancel -->
      <button
          v-if="appointment.status === 'pending'"
          class="btn btn-confirm"
          @click="updateStatus('confirmed')"
      >
        Confirm
      </button>
      <button
          v-if="appointment.status === 'pending'"
          class="btn btn-cancel"
          @click="updateStatus('cancelled')"
      >
        Cancel
      </button>

      <!-- Confirmed: show Mark Done -->
      <button
          v-if="appointment.status === 'confirmed'"
          class="btn btn-done"
          @click="updateStatus('done')"
      >
        Done
      </button>
    </div>
  </div>
</template>

<style scoped>
.appointment-card {
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  display: flex;
  flex-direction: column;
  min-height: 260px;
}

.appointment-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  transform: translateY(-3px);
}

.header .patient-name {
  color: #198754;
  font-size: 1.25rem;
  font-weight: 600;
}

.status-badge {
  font-size: 0.95rem;
  padding: 0.4em 0.8em;
  border-radius: 0.5rem;
  user-select: none;
}

.details p {
  font-size: 0.95rem;
  margin-bottom: 0.7rem;
  color: #333;
}

.details p strong {
  color: #555;
}

.button-group {
  display: flex;
  gap: 0.5rem;
}

.button-group .btn {
  flex: 1;
  padding: 0.6rem 0;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: 0.5rem;
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}

.btn-confirm {
  background-color: #198754;
  border: none;
  color: #ffffff;
}

.btn-confirm:hover {
  background-color: #157347;
  box-shadow: 0 4px 12px rgba(25, 135, 84, 0.2);
}

.btn-cancel {
  background-color: #e63946;
  border: none;
  color: #ffffff;
}

.btn-cancel:hover {
  background-color: #c5303d;
  box-shadow: 0 4px 12px rgba(230, 57, 70, 0.2);
}

.btn-done {
  background-color: #0d6efd;
  border: none;
  color: #ffffff;
}

.btn-done:hover {
  background-color: #0b5ed7;
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.2);
}
</style>
