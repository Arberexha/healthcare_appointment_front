<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import ClinicService from '@/services/clinicService.js'
import { useLoading } from '@/composables/useLoading.js'
import { useAppToast } from '@/composables/useAppToast.js'
import AppButton from "@/components/ui/AppButton.vue";
import AppInput from "@/components/ui/AppInput.vue";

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
          <AppInput
              id="name"
              label="Clinic Name"
              placeholder="Ex: GreenCare Clinic"
              :is-valid="formData.name.isValid"
              invalid-feedback="Name is required"
              v-model.trim="formData.name.val"
              @blur="clearValidity('name')"
          />
        </div>

        <div class="mb-3">
          <AppInput
              id="address"
              label="Address"
              placeholder="Ex: 123 Main St, Prishtina"
              :is-valid="formData.address.isValid"
              invalid-feedback="Address is required"
              v-model.trim="formData.address.val"
              @blur="clearValidity('address')"
          />
        </div>

        <div class="mb-3">
          <AppInput
              id="phone"
              label="Phone"
              type="tel"
              placeholder="Ex: +383 44 123 456"
              :is-valid="formData.phoneNumber.isValid"
              invalid-feedback="Phone number is required"
              v-model.trim="formData.phoneNumber.val"
              @blur="clearValidity('phoneNumber')"
          />
        </div>

        <div class="text-end mt-4">
          <AppButton class="btn btn-success" :isLoading="isLoading" type="submit">
            Create Clinic
          </AppButton>
          <AppButton class="btn btn-outline-secondary ms-2" @click="handleCancel">
            Cancel
          </AppButton>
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
