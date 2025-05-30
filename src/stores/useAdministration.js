import {computed} from "vue";
import {useAuthStore} from "@/stores/auth.js";

export const ROLES = {
ADMIN : "ADMIN",
    DOCTOR : "DOCTOR",
    PATIENT : "PATIENT",
    RECEPTIONIST : "RECEPTIONIST"
}

export function useAdministration() {
const authStore = useAuthStore()

const isAdmin = computed(() => authStore.loggedInUser.role === ROLES.ADMIN)
const isDoctor = computed(() => authStore.loggedInUser.role === ROLES.DOCTOR)
const isPatient = computed(() => authStore.loggedInUser.role === ROLES.PATIENT)
const isReceptionist = computed(() => authStore.loggedInUser.role === ROLES.RECEPTIONIST)

return {isAdmin, isDoctor, isPatient, isReceptionist}
}
