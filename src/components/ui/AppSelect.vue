<script setup>
const model = defineModel({ type: [String, Number, Object, Array] })

defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  isValid: { type: Boolean, default: true },
  options: { type: Array, required: true }, // [{ value: String, label: String }]
  invalidFeedback: { type: String, default: 'This field is required' },
  defaultOption: { type: Object, default: () => ({ value: '', label: 'Select an option' }) },
})
</script>

<template>
  <label v-if="label" class="form-label" :for="id">{{ label }}</label>
  <select
      :id="id"
      v-model="model"
      v-bind="$attrs"
      :class="[
      'form-select',
      { 'is-invalid': !isValid },
      $attrs.class,
      !label ? 'mb-3' : ''
    ]"
  >
    <option :value="defaultOption.value" disabled selected>
      {{ defaultOption.label }}
    </option>
    <slot />
    <option
        v-for="(opt, index) in options"
        :key="index"
        :value="opt.value"
        :disabled="opt.disabled"
    >
      {{ opt.label }}
    </option>
  </select>
  <div class="invalid-feedback">{{ invalidFeedback }}</div>
</template>


<style scoped></style>
