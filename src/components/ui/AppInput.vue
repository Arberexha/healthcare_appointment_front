<script setup>
const model = defineModel({ type: [String, Number, Object, Array] })

defineProps({
  id: { type: String, required: true },
  label: { type: String, default: '' },
  type: { type: String, default: 'text' },
  isValid: { type: Boolean, default: true },
  invalidFeedback: { type: String, default: 'This field is required' },
})
</script>

<template>
  <label v-if="label" class="form-label" :for="id">{{ label }}</label>
  <input
      :type="type"
      :id="id"
      v-model="model"
      v-bind="$attrs"
      :class="[
      'form-control',
      { 'is-invalid': !isValid },
      $attrs.class,
      !label ? 'mb-3' : ''
    ]"
  />
  <div class="invalid-feedback">{{ invalidFeedback }}</div>
</template>

