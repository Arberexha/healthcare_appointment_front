import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useLayoutStore = defineStore('layout', () => {
    const showSidebar = ref(true)

    function toggleSidebar() {
        showSidebar.value = !showSidebar.value
    }

    return { showSidebar, toggleSidebar }
})
