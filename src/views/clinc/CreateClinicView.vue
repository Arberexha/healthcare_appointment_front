<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import ClinicService from '@/services/clinicService.js'
import { useLoading } from '@/composables/useLoading.js'
import { useAppToast } from '@/composables/useAppToast.js'

const router = useRouter()
const { isLoading, withLoading } = useLoading()
const { showSuccess, showError } = useAppToast()

const formData = reactive({
  name: { val: '', isValid: true },
  address: { val: '', isValid: true },
  phoneNumber: { val: '', isValid: true },
})

const formIsValid = ref(true)

const validateForm = () => {
  formIsValid.value = true

  for (const key in formData) {
    if (!formData[key].val) {
      formData[key].isValid = false
      formIsValid.value = false
    }
  }
}

const clearValidity = (key) => {
  formData[key].isValid = true
}

const handleSubmit = async () => {
  validateForm()
  if (!formIsValid.value) return

  const clinic = {
    name: formData.name.val,
    address: formData.address.val,
    phoneNumber: formData.phoneNumber.val,
  }

  await withLoading(async () => {
    try {
      const response = await ClinicService.createClinic(clinic)
      if (response) {
        showSuccess('Clinic created successfully 🏥✨')
        await router.push({ name: 'admin' })  // Redirect to admin dashboard
      }
    } catch (err) {
      console.error(err)
      showError('Something went wrong while creating the clinic ❌')
    }
  })
}

const handleCancel = () => {
  router.push({ name: 'admin' })  // Redirect to admin dashboard on cancel
}
</script>

<template>
  <div class="container py-5" style="max-width: 600px;">
    <div class="card p-4 shadow border-0 rounded-4 animate__animated animate__fadeInUp">
      <h4 class="mb-4 text-success text-center">🏥 Add New Clinic</h4>
      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label for="name" class="form-label">Clinic Name</label>
          <input
              type="text"
              id="name"
              class="form-control"
              :class="{ 'is-invalid': !formData.name.isValid }"
              v-model.trim="formData.name.val"
              @blur="clearValidity('name')"
              placeholder="Ex: GreenCare Clinic"
          />
          <div class="invalid-feedback">Name is required</div>
        </div>

        <div class="mb-3">
          <label for="address" class="form-label">Address</label>
          <input
              type="text"
              id="address"
              class="form-control"
              :class="{ 'is-invalid': !formData.address.isValid }"
              v-model.trim="formData.address.val"
              @blur="clearValidity('address')"
              placeholder="Ex: 123 Main St, Prishtina"
          />
          <div class="invalid-feedback">Address is required</div>
        </div>

        <div class="mb-3">
          <label for="phone" class="form-label">Phone</label>
          <input
              type="tel"
              id="phone"
              class="form-control"
              :class="{ 'is-invalid': !formData.phoneNumber.isValid }"
              v-model.trim="formData.phoneNumber.val"
              @blur="clearValidity('phoneNumber')"
              placeholder="Ex: +383 44 123 456"
          />
          <div class="invalid-feedback">Phone number is required</div>
        </div>

        <div class="text-end mt-4">
          <button type="submit" class="btn btn-success" :disabled="isLoading">
            {{ isLoading ? 'Creating...' : 'Create Clinic' }}
          </button>
          <button type="button" class="btn btn-outline-secondary ms-2" @click="handleCancel">
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

input.form-control {
  border-radius: 0.5rem;
}

button.btn {
  min-width: 120px;
}
</style>
