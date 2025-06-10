<!-- ReviewModal.vue -->
<script setup>
import { ref, computed } from 'vue'
import ReviewService from '@/services/reviewService.js'
import { useAppToast } from '@/composables/useAppToast.js'

const { showSuccess, showError } = useAppToast()

const props = defineProps({
  appointmentId: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['close', 'submitted'])

const rating = ref(0)
const hoverRating = ref(0)
const comment = ref('')

const ratingText = computed(() => {
  const texts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent']
  return texts[hoverRating.value || rating.value]
})

const setRating = (value) => {
  rating.value = value
}

const setHoverRating = (value) => {
  hoverRating.value = value
}

const submitReview = async () => {
  if (rating.value === 0) {
    showError('Please select a rating')
    return
  }

  try {
    await ReviewService.submit({
      appointmentId: props.appointmentId,
      rating: rating.value,
      comment: comment.value
    })
    showSuccess('Review submitted successfully!')
    emit('submitted')
  } catch (error) {
    showError('Failed to submit review')
    console.error(error)
  }
}
</script>

<template>
  <div class="modal-overlay">
    <div class="modal-content animate__animated animate__zoomIn">
      <h3 class="mb-4">Leave a Review</h3>

      <!-- Star Rating -->
      <div class="rating-container mb-4">
        <div class="stars">
          <span
              v-for="star in 5"
              :key="star"
              class="star"
              :class="{
              'filled': star <= (hoverRating || rating),
              'hovered': star <= hoverRating && hoverRating !== rating
            }"
              @click="setRating(star)"
              @mouseover="setHoverRating(star)"
              @mouseleave="setHoverRating(0)"
          >
            ★
          </span>
        </div>
        <div class="rating-text text-muted mt-2">
          {{ ratingText }}
        </div>
      </div>

      <div class="form-group mb-4">
        <label for="comment" class="form-label">Comment</label>
        <textarea
            id="comment"
            v-model="comment"
            class="form-control"
            placeholder="Write your feedback..."
            rows="4"
        ></textarea>
      </div>

      <div class="modal-actions d-flex justify-content-end gap-2">
        <button class="btn btn-outline-secondary" @click="$emit('close')">Close</button>
        <button class="btn btn-primary" @click="submitReview">Submit</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 12px;
  padding: 24px;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.stars {
  display: flex;
  gap: 8px;
}

.star {
  font-size: 32px;
  color: #e0e0e0;
  cursor: pointer;
  transition: color 0.2s, transform 0.2s;
}

.star.filled {
  color: #ffc107;
}

.star.hovered {
  transform: scale(1.1);
}

.rating-text {
  font-size: 14px;
  text-align: center;
  min-height: 20px;
}

.form-control {
  border-radius: 8px;
  border: 1px solid #ced4da;
  padding: 10px;
}

.form-control:focus {
  border-color: #86b7fe;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
}

.modal-actions .btn {
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 500;
}

.btn-primary {
  background-color: #198754;
  border-color: #198754;
}

.btn-primary:hover {
  background-color: #157347;
  border-color: #146c43;
}
</style>