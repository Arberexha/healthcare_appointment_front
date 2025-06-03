<script setup>
import { ref, provide } from 'vue'
import TheSidebar from '@/components/ui/Sidebar.vue'
import TheNavBar from '@/components/ui/Navbar.vue'

const showSidebar = ref(true)
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}
provide('toggleSidebar', toggleSidebar)
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <TheNavBar />
    <div class="d-flex flex-grow-1">
      <TheSidebar v-if="showSidebar" />
      <div class="flex-grow-1 p-4">
        <router-view />
      </div>
    </div>
  </div>
</template>
