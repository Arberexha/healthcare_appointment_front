<script setup>
defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'button',
  },
})
</script>

<template>
  <button
      :type="type"
      :disabled="isLoading || $attrs.disabled"
      v-bind="$attrs"
  >
    <span
        v-if="isLoading"
        class="spinner-border spinner-border-sm me-2"
        role="status"
        aria-hidden="true"
    ></span>

    <slot />
  </button>
</template>

<style scoped></style>
