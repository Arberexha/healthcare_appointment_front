<template>
  <div class="modal-overlay">
    <div class="modal-content animate__animated animate__fadeIn">
      <h5 class="mb-3 text-success">Leave a Review</h5>

      <label class="form-label">Rating (1–5)</label>
      <input type="number" v-model="rating" min="1" max="5" class="form-control mb-3" />

      <label class="form-label">Comment</label>
      <textarea v-model="comment" rows="3" class="form-control mb-3" placeholder="Write your feedback..."></textarea>

      <div class="d-flex justify-content-end gap-2">
        <AppButton class="btn btn-secondary" @click="$emit('close')">Close</AppButton>
        <AppButton class="btn btn-success" @click="submitReview">Submit</AppButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import ReviewService from '@/services/reviewService.js'
import { useAppToast } from '@/composables/useAppToast.js'

const props = defineProps({ appointmentId: Number })
const emit = defineEmits(['close', 'submitted'])

const rating = ref(5)
const comment = ref('')
const { showSuccess, showError } = useAppToast()

const submitReview = async () => {
  try {
    await ReviewService.submit({
      appointmentId: props.appointmentId,
      rating: rating.value,
      comment: comment.value
    })
    showSuccess('Review submitted successfully.')
    emit('submitted')
  } catch (err) {
    showError('Failed to submit review.')
    console.error(err)
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}
.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  width: 100%;
  max-width: 450px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}
</style>
